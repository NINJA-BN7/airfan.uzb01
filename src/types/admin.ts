export type AdminLang = 'ru' | 'uz' | 'en';
export type AdminTheme = 'light' | 'dark';

export type AdminOrderStatus = 'new' | 'in_progress' | 'delivered' | 'cancelled';
export type InquiryStatus = 'new' | 'in_progress' | 'resolved';

export interface StatusHistoryEntry {
  status: AdminOrderStatus;
  timestamp: string;
  changedBy: string;
  note?: string;
}

export interface AdminSettings {
  brandName: string;
  legalName: string;
  inn: string;
  address: string;
  schedule: string;
  phone: string;
  salesPhone: string;
  email: string;
  engineeringEmail: string;
  currency: 'UZS';
  vatPercent: number;
  telegramEnabled: boolean;
  notifyOnOrder: boolean;
  notifyOnInquiry: boolean;
}

