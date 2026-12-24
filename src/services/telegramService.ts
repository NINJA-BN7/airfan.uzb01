import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export interface TelegramResult {
  ok: boolean;
  skipped?: boolean;
  error?: string;
}

export async function sendServerTelegramTest(): Promise<TelegramResult> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      error:
        'Supabase не подключён (.env не заполнен). Токен Telegram-бота хранится строго на сервере в Supabase Edge Functions.',
    };
  }

  try {
    const { data, error } = await supabase.functions.invoke('telegram-notify', {
      body: { action: 'test' },
    });

    if (error) {
      return { ok: false, error: error.message || 'Ошибка вызова Edge Function telegram-notify' };
    }
    if (data && data.ok === false) {
      return { ok: false, error: data.error || 'Telegram API отклонил запрос' };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Сетевая ошибка при обращении к Edge Function',
    };
  }
}

export async function triggerOrderTelegramAlert(orderNumber: string): Promise<TelegramResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, skipped: true };
  }

  try {
    const { data, error } = await supabase.functions.invoke('telegram-notify', {
      body: { action: 'new_order', orderNumber },
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: Boolean(data?.ok), skipped: Boolean(data?.skipped), error: data?.error };
  } catch {
    return { ok: false, error: 'Edge function unreachable' };
  }
}

export async function triggerInquiryTelegramAlert(inquiryId: string): Promise<TelegramResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, skipped: true };
  }

  try {
    const { data, error } = await supabase.functions.invoke('telegram-notify', {
      body: { action: 'new_inquiry', inquiryId },
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: Boolean(data?.ok), skipped: Boolean(data?.skipped), error: data?.error };
  } catch {
    return { ok: false, error: 'Edge function unreachable' };
  }
}

