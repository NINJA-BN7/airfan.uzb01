import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { emitStoreSync } from '@/services/orderService';
import { triggerInquiryTelegramAlert } from '@/services/telegramService';
import type { InquiryRecord } from '@/types/database';

const INQUIRIES_STORAGE_KEY = 'airfan_inquiries_v1';
const INQUIRIES_STORAGE_KEY = 'airfan_inquiries_v2';

export interface CreateInquiryInput {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  topic: 'consultation' | 'quote' | 'partnership' | 'service';
  message: string;
  productSku?: string;
  productName?: string;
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

export async function submitInquiry(input: CreateInquiryInput): Promise<InquiryRecord> {
  let syncedToSupabase = false;
  const id = createUuid();

  if (isSupabaseConfigured && supabase) {
    try {
      // NOTE: Do NOT chain .select('id') after insert — anon visitors cannot SELECT
      // from public.inquiries under strict RLS. Use client-generated UUIDv4 instead.
      const { error } = await supabase.from('inquiries').insert({
        id,
        name: input.name,
        phone: input.phone,
        email: input.email || null,
        company: input.company || null,
        topic: input.topic,
        message: input.message,
        product_sku: input.productSku || null,
        product_name: input.productName || null,
        status: 'new',
      });

      if (!error) {
        syncedToSupabase = true;
        void triggerInquiryTelegramAlert(id);
      }
    } catch {
      syncedToSupabase = false;
    }
  }

  const record: InquiryRecord = {
    id,
    createdAt: new Date().toISOString(),
    ...input,
    status: 'new',
    syncedToSupabase,
  };

  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    const existing: InquiryRecord[] = raw ? JSON.parse(raw) : [];
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 100)));
  } catch {
    // Ignore storage quota errors
  }

  emitStoreSync('inquiries');
  return record;
}
