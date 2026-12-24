// Supabase Edge Function: telegram-notify
// Secure server-side Telegram Bot API integration for AIRFAN.
// Secrets live ONLY on server via `supabase secrets set`:
//   TELEGRAM_BOT_TOKEN
//   TELEGRAM_CHAT_ID
// (SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY are auto-injected by Supabase)

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatUZS(amount: number): string {
  return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} сум`;
}

async function sendTelegramMessage(token: string, chatId: string, htmlText: string) {
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: htmlText,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });

  const data = await response.json();
  if (!response.ok || !data?.ok) {
    throw new Error(data?.description || 'Telegram API rejected message');
  }
  return data;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const botToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
  const chatId = Deno.env.get('TELEGRAM_CHAT_ID');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');

  if (!botToken || !chatId) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Server secrets TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not configured in Supabase Edge Functions.',
      }),
      { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  if (!supabaseUrl || !serviceRoleKey || !anonKey) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Supabase runtime env vars missing' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = await req.json();
    const action = body?.action as string | undefined;

    const adminClient = createClient(supabaseUrl, serviceRoleKey);

    // 1. Admin test notification — strictly requires authenticated admin JWT!
    if (action === 'test') {
      const authHeader = req.headers.get('Authorization');
      if (!authHeader) {
        return new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const userClient = createClient(supabaseUrl, anonKey, {
        global: { headers: { Authorization: authHeader } },
      });
      const { data: userData, error: userErr } = await userClient.auth.getUser();
      if (userErr || !userData?.user) {
        return new Response(JSON.stringify({ ok: false, error: 'Invalid session token' }), {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { data: profile } = await adminClient
        .from('profiles')
        .select('role')
        .eq('id', userData.user.id)
        .single();

      if (profile?.role !== 'admin') {
        return new Response(JSON.stringify({ ok: false, error: 'Forbidden: admin role required' }), {
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const text = [
        '✅ <b>AIRFAN Admin — Тестовое уведомление</b>',
        `Отправлено администратором: <code>${escapeHtml(userData.user.email ?? 'admin')}</code>`,
        `Время сервера: ${escapeHtml(new Date().toISOString())}`,
        'Серверная интеграция Telegram Bot API работает корректно.',
      ].join('\n');

      await sendTelegramMessage(botToken, chatId, text);
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check storefront notification toggle
    const { data: storeSettings } = await adminClient
      .from('settings')
      .select('telegram_enabled, notify_on_order, notify_on_inquiry')
      .eq('id', 'storefront')
      .maybeSingle();

    // 2. New order alert — reads authoritative data from DB by orderNumber
    if (action === 'new_order') {
      const orderNumber = String(body?.orderNumber ?? '').trim();
      if (!orderNumber) {
        return new Response(JSON.stringify({ ok: false, error: 'orderNumber is required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (storeSettings && (!storeSettings.telegram_enabled || !storeSettings.notify_on_order)) {
        return new Response(JSON.stringify({ ok: true, skipped: true }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { data: order, error: orderErr } = await adminClient
        .from('orders')
        .select('*')
        .eq('order_number', orderNumber)
        .maybeSingle();

      if (orderErr || !order) {
        return new Response(JSON.stringify({ ok: false, error: 'Order not found' }), {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { data: items } = await adminClient
        .from('order_items')
        .select('name, sku, quantity, line_total_uzs')
        .eq('order_id', order.id);

      const itemsLines = (items ?? []).map(
        (item: { name: string; sku: string; quantity: number; line_total_uzs: number }) =>
          `• ${escapeHtml(item.name)} (<code>${escapeHtml(item.sku)}</code>) × ${item.quantity} — ${formatUZS(Number(item.line_total_uzs))}`
      );

      const message = [
        `🛒 <b>Новый заказ AIRFAN: ${escapeHtml(order.order_number)}</b>`,
        '',
        `👤 Клиент: ${escapeHtml(order.full_name)}`,
        order.company_name ? `🏢 Компания: ${escapeHtml(order.company_name)} (ИНН: ${escapeHtml(order.inn ?? '—')})` : null,
        `📞 Телефон: <code>${escapeHtml(order.phone)}</code>`,
        `📍 Регион: ${escapeHtml(order.region)}`,
        '',
        '<b>Состав:</b>',
        ...itemsLines,
        '',
        `💰 <b>Итого: ${formatUZS(Number(order.total_uzs))}</b>`,
      ]
        .filter(Boolean)
        .join('\n');

      await sendTelegramMessage(botToken, chatId, message);
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // 3. New inquiry alert — reads authoritative data from DB by inquiryId
    if (action === 'new_inquiry') {
      const inquiryId = String(body?.inquiryId ?? '').trim();
      if (!inquiryId) {
        return new Response(JSON.stringify({ ok: false, error: 'inquiryId is required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (storeSettings && (!storeSettings.telegram_enabled || !storeSettings.notify_on_inquiry)) {
        return new Response(JSON.stringify({ ok: true, skipped: true }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { data: inquiry, error: inqErr } = await adminClient
        .from('inquiries')
        .select('*')
        .eq('id', inquiryId)
        .maybeSingle();

      if (inqErr || !inquiry) {
        return new Response(JSON.stringify({ ok: false, error: 'Inquiry not found' }), {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const message = [
        `📩 <b>Новая заявка AIRFAN (${escapeHtml(inquiry.topic)})</b>`,
        '',
        `👤 Имя: ${escapeHtml(inquiry.name)}`,
        inquiry.company ? `🏢 Компания: ${escapeHtml(inquiry.company)}` : null,
        `📞 Телефон: <code>${escapeHtml(inquiry.phone)}</code>`,
        inquiry.email ? `✉️ Email: ${escapeHtml(inquiry.email)}` : null,
        inquiry.product_name ? `⚙️ Товар: ${escapeHtml(inquiry.product_name)} (${escapeHtml(inquiry.product_sku ?? '')})` : null,
        '',
        `💬 ${escapeHtml(inquiry.message)}`,
      ]
        .filter(Boolean)
        .join('\n');

      await sendTelegramMessage(botToken, chatId, message);
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: false, error: 'Unknown action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

