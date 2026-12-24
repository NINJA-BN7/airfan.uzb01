import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { generateOrderNumber } from '@/lib/utils';
import { triggerOrderTelegramAlert } from '@/services/telegramService';
import type {
  CustomerType,
  DeliveryMethod,
  OrderItemSnapshot,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
} from '@/types/database';

const ORDERS_STORAGE_KEY = 'airfan_orders_v1';
const ORDERS_STORAGE_KEY = 'airfan_orders_v2';

export interface CreateOrderInput {
  customerType: CustomerType;
  fullName: string;
  phone: string;
  email: string;
  companyName?: string;
  inn?: string;
  legalAddress?: string;
  deliveryMethod: DeliveryMethod;
  region: string;
  address?: string;
  paymentMethod: PaymentMethod;
  comment?: string;
  promoCode?: string;
  subtotalUzs: number;
  discountUzs: number;
  deliveryUzs: number;
  totalUzs: number;
  items: OrderItemSnapshot[];
}

export function emitStoreSync(scope: 'products' | 'orders' | 'inquiries' | 'settings' = 'orders') {
  window.dispatchEvent(new CustomEvent('airfan:store-sync', { detail: { scope } }));
}

function createUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function readLocalOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalOrder(order: OrderRecord): void {
  try {
    const existing = readLocalOrders().filter((o) => o.orderNumber !== order.orderNumber);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...existing].slice(0, 100)));
  } catch {
    // Ignore storage quota errors
  }
}

export async function createOrder(input: CreateOrderInput): Promise<OrderRecord> {
  const orderNumber = generateOrderNumber();
  const nowIso = new Date().toISOString();
  const orderId = createUuid();
  const initialHistory: Array<{ status: OrderStatus; timestamp: string; changedBy: string; note?: string }> = [
    {
      status: 'new',
      timestamp: nowIso,
      changedBy: 'Система (сайт)',
      note: 'Заказ оформлен через интернет-магазин',
    },
  ];

  let syncedToSupabase = false;

  if (isSupabaseConfigured && supabase) {
    try {
      // NOTE: Do NOT chain .select('id') after insert — anon buyers are blocked from SELECT
      // on public.orders by strict RLS. Client-generated UUIDv4 avoids needing SELECT permission.
      const { error: orderError } = await supabase.from('orders').insert({
        id: orderId,
        order_number: orderNumber,
        status: 'new',
        customer_type: input.customerType,
        full_name: input.fullName,
        phone: input.phone,
        email: input.email,
        company_name: input.companyName || null,
        inn: input.inn || null,
        legal_address: input.legalAddress || null,
        delivery_method: input.deliveryMethod,
        region: input.region,
        address: input.address || null,
        payment_method: input.paymentMethod,
        comment: input.comment || null,
        promo_code: input.promoCode || null,
        subtotal_uzs: input.subtotalUzs,
        discount_uzs: input.discountUzs,
        delivery_uzs: input.deliveryUzs,
        total_uzs: input.totalUzs,
        status_history: initialHistory,
      });

      if (!orderError) {
        const itemRows = input.items.map((item) => ({
          order_id: orderId,
          product_id: item.productId,
          sku: item.sku,
          name: item.name,
          slug: item.slug,
          image_url: item.imageUrl,
          unit_price_uzs: item.unitPriceUzs,
          quantity: item.quantity,
          line_total_uzs: item.lineTotalUzs,
        }));

        const { error: itemsError } = await supabase.from('order_items').insert(itemRows);
        if (!itemsError) {
          syncedToSupabase = true;
          void triggerOrderTelegramAlert(orderNumber);
        }
      }
    } catch {
      syncedToSupabase = false;
    }
  }

  const record: OrderRecord = {
    id: orderId,
    orderNumber,
    createdAt: nowIso,
    status: 'new',
    customerType: input.customerType,
    fullName: input.fullName,
    phone: input.phone,
    email: input.email,
    companyName: input.companyName,
    inn: input.inn,
    legalAddress: input.legalAddress,
    deliveryMethod: input.deliveryMethod,
    region: input.region,
    address: input.address,
    paymentMethod: input.paymentMethod,
    comment: input.comment,
    promoCode: input.promoCode,
    subtotalUzs: input.subtotalUzs,
    discountUzs: input.discountUzs,
    deliveryUzs: input.deliveryUzs,
    totalUzs: input.totalUzs,
    items: input.items,
    statusHistory: initialHistory,
    syncedToSupabase,
  };

  saveLocalOrder(record);
  emitStoreSync('orders');
  return record;
}

export async function getOrderByNumber(orderNumber: string): Promise<OrderRecord | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.rpc('get_order_by_number', {
        p_order_number: orderNumber,
      });

      if (!error && data && typeof data === 'object' && !Array.isArray(data)) {
        const row = data as Record<string, unknown>;
        const rawItems = Array.isArray(row.items) ? (row.items as Array<Record<string, unknown>>) : [];
        return {
          id: String(row.id),
          orderNumber: String(row.order_number),
          createdAt: String(row.created_at),
          status: row.status as OrderStatus,
          customerType: row.customer_type as CustomerType,
          fullName: String(row.full_name),
          phone: String(row.phone),
          email: String(row.email),
          companyName: row.company_name ? String(row.company_name) : undefined,
          inn: row.inn ? String(row.inn) : undefined,
          legalAddress: row.legal_address ? String(row.legal_address) : undefined,
          deliveryMethod: row.delivery_method as DeliveryMethod,
          region: String(row.region),
          address: row.address ? String(row.address) : undefined,
          paymentMethod: row.payment_method as PaymentMethod,
          comment: row.comment ? String(row.comment) : undefined,
          promoCode: row.promo_code ? String(row.promo_code) : undefined,
          subtotalUzs: Number(row.subtotal_uzs),
          discountUzs: Number(row.discount_uzs),
          deliveryUzs: Number(row.delivery_uzs),
          totalUzs: Number(row.total_uzs),
          items: rawItems.map((item) => ({
            productId: String(item.product_id),
            sku: String(item.sku),
            name: String(item.name),
            slug: String(item.slug),
            imageUrl: String(item.image_url),
            unitPriceUzs: Number(item.unit_price_uzs),
            quantity: Number(item.quantity),
            lineTotalUzs: Number(item.line_total_uzs),
          })),
          statusHistory: Array.isArray(row.status_history)
            ? (row.status_history as OrderRecord['statusHistory'])
            : [],
          syncedToSupabase: true,
        };
      }
    } catch {
      // Fallback to localStorage lookup
    }
  }

  return (
    readLocalOrders().find(
      (order) => order.orderNumber.toUpperCase() === orderNumber.toUpperCase()
    ) ?? null
  );
}
