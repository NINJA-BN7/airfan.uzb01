export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type OrderStatus = 'new' | 'in_progress' | 'delivered' | 'cancelled' | 'confirmed' | 'shipped' | 'completed';
export type CustomerType = 'individual' | 'business';
export type DeliveryMethod = 'pickup' | 'tashkent' | 'regions';
export type PaymentMethod = 'invoice' | 'cash' | 'card';

export interface ProductSpecs {
  airflowM3h: number; // Производительность, м³/ч
  pressurePa: number; // Статическое давление, Па
  powerKw: number; // Потребляемая мощность, кВт
  voltageV: string; // Напряжение, В
  speedRpm: number; // Частота вращения, об/мин
  noiseDb: number; // Уровень шума, дБА
  diameterMm?: number; // Диаметр патрубка/крыльчатки, мм
  protectionClass: string; // IP54, IP55, IP44
  tempRangeC: string; // Рабочая температура
  weightKg: number; // Масса, кг
  dimensionsMm: string; // Габариты ДхШхВ
  housingMaterial: string; // Материал корпуса
  impellerMaterial: string; // Материал крыльчатки
  motorClass: string; // Класс изоляции / КПД
  frequencyHz: string; // 50 Гц
  warrantyMonths: number; // Гарантия, мес
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  imageUrl: string;
  productCount?: number;
  sortOrder: number;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  series: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  applications: string[];
  features: string[];
  priceUzs: number;
  oldPriceUzs?: number;
  inStock: boolean;
  stockQty: number;
  isFeatured: boolean;
  isNew?: boolean;
  badge?: string;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  gallery: string[];
  specs: ProductSpecs;
  certifications: string[];
  createdAt: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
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
  statusHistory?: Array<{
    status: OrderStatus;
    timestamp: string;
    changedBy: string;
    note?: string;
  }>;
  syncedToSupabase: boolean;
}

export interface OrderItemSnapshot {
  productId: string;
  sku: string;
  name: string;
  slug: string;
  imageUrl: string;
  unitPriceUzs: number;
  quantity: number;
  lineTotalUzs: number;
}

export interface InquiryRecord {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  topic: 'consultation' | 'quote' | 'partnership' | 'service';
  message: string;
  productSku?: string;
  productName?: string;
  status?: 'new' | 'in_progress' | 'resolved';
  managerNote?: string;
  syncedToSupabase: boolean;
}

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          slug: string;
          name: string;
          short_description: string;
          image_url: string;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          short_description: string;
          image_url: string;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['categories']['Insert']>;
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          sku: string;
          slug: string;
          name: string;
          series: string;
          category_slug: string;
          category_name: string;
          short_description: string;
          description: string;
          applications: string[];
          features: string[];
          price_uzs: number;
          old_price_uzs: number | null;
          in_stock: boolean;
          stock_qty: number;
          is_featured: boolean;
          is_new: boolean;
          badge: string | null;
          rating: number;
          reviews_count: number;
          image_url: string;
          gallery: string[];
          specs: ProductSpecs;
          certifications: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          sku: string;
          slug: string;
          name: string;
          series: string;
          category_slug: string;
          category_name: string;
          short_description: string;
          description: string;
          applications?: string[];
          features?: string[];
          price_uzs: number;
          old_price_uzs?: number | null;
          in_stock?: boolean;
          stock_qty?: number;
          is_featured?: boolean;
          is_new?: boolean;
          badge?: string | null;
          rating?: number;
          reviews_count?: number;
          image_url: string;
          gallery?: string[];
          specs: ProductSpecs;
          certifications?: string[];
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['products']['Insert']>;
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          status: OrderStatus;
          customer_type: CustomerType;
          full_name: string;
          phone: string;
          email: string;
          company_name: string | null;
          inn: string | null;
          legal_address: string | null;
          delivery_method: DeliveryMethod;
          region: string;
          address: string | null;
          payment_method: PaymentMethod;
          comment: string | null;
          promo_code: string | null;
          subtotal_uzs: number;
          discount_uzs: number;
          delivery_uzs: number;
          total_uzs: number;
          status_history: Array<{
            status: OrderStatus;
            timestamp: string;
            changedBy: string;
            note?: string;
          }>;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_number: string;
          status?: OrderStatus;
          customer_type: CustomerType;
          full_name: string;
          phone: string;
          email: string;
          company_name?: string | null;
          inn?: string | null;
          legal_address?: string | null;
          delivery_method: DeliveryMethod;
          region: string;
          address?: string | null;
          payment_method: PaymentMethod;
          comment?: string | null;
          promo_code?: string | null;
          subtotal_uzs: number;
          discount_uzs?: number;
          delivery_uzs?: number;
          total_uzs: number;
          status_history?: Array<{
            status: OrderStatus;
            timestamp: string;
            changedBy: string;
            note?: string;
          }>;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['orders']['Insert']>;
        Relationships: [];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          sku: string;
          name: string;
          slug: string;
          image_url: string;
          unit_price_uzs: number;
          quantity: number;
          line_total_uzs: number;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id: string;
          sku: string;
          name: string;
          slug: string;
          image_url: string;
          unit_price_uzs: number;
          quantity: number;
          line_total_uzs: number;
        };
        Update: Partial<Database['public']['Tables']['order_items']['Insert']>;
        Relationships: [];
      };
      inquiries: {
        Row: {
          id: string;
          name: string;
          phone: string;
          email: string | null;
          company: string | null;
          topic: string;
          message: string;
          product_sku: string | null;
          product_name: string | null;
          status: 'new' | 'in_progress' | 'resolved';
          manager_note: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone: string;
          email?: string | null;
          company?: string | null;
          topic: string;
          message: string;
          product_sku?: string | null;
          product_name?: string | null;
          status?: 'new' | 'in_progress' | 'resolved';
          manager_note?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['inquiries']['Insert']>;
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          phone: string | null;
          role: 'customer' | 'admin';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string;
          phone?: string | null;
          role?: 'customer' | 'admin';
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
        Relationships: [];
      };
      settings: {
        Row: {
          id: string;
          brand_name: string;
          legal_name: string;
          inn: string;
          address: string;
          schedule: string;
          phone: string;
          sales_phone: string;
          email: string;
          engineering_email: string;
          currency: 'UZS';
          vat_percent: number;
          telegram_enabled: boolean;
          notify_on_order: boolean;
          notify_on_inquiry: boolean;
          updated_at: string;
        };
        Insert: {
          id?: string;
          brand_name?: string;
          legal_name?: string;
          inn?: string;
          address?: string;
          schedule?: string;
          phone?: string;
          sales_phone?: string;
          email?: string;
          engineering_email?: string;
          currency?: 'UZS';
          vat_percent?: number;
          telegram_enabled?: boolean;
          notify_on_order?: boolean;
          notify_on_inquiry?: boolean;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['settings']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      get_order_by_number: {
        Args: { p_order_number: string };
        Returns: Json;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

