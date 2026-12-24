import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import {
  DEFAULT_ADMIN_SETTINGS,
  DEMO_INQUIRIES,
  DEMO_ORDERS,
  normalizeOrderStatus,
} from '@/admin/data/demoData';
import { SEED_CATEGORIES, SEED_PRODUCTS } from '@/data/catalog';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { emitStoreSync } from '@/services/orderService';
import type { AdminOrderStatus, AdminSettings, InquiryStatus } from '@/types/admin';
import type { Category, Database, InquiryRecord, OrderRecord, Product } from '@/types/database';

const PRODUCTS_KEY = 'airfan_products_v1';
const ORDERS_KEY = 'airfan_orders_v1';
const INQUIRIES_KEY = 'airfan_inquiries_v1';
const PRODUCTS_KEY = 'airfan_products_v2';
const ORDERS_KEY = 'airfan_orders_v2';
const INQUIRIES_KEY = 'airfan_inquiries_v2';
const SETTINGS_KEY = 'airfan_admin_settings_v1';
const DEMO_SEEDED_KEY = 'airfan_demo_seeded_v1';
const DEMO_SEEDED_KEY = 'airfan_demo_seeded_v2';

type DbProduct = Database['public']['Tables']['products']['Row'];
type DbOrder = Database['public']['Tables']['orders']['Row'];
type DbInquiry = Database['public']['Tables']['inquiries']['Row'];
type DbSettings = Database['public']['Tables']['settings']['Row'];

function mapDbProduct(row: DbProduct): Product {
  return {
    id: row.id,
    sku: row.sku,
    slug: row.slug,
    name: row.name,
    series: row.series,
    categorySlug: row.category_slug,
    categoryName: row.category_name,
    shortDescription: row.short_description,
    description: row.description,
    applications: Array.isArray(row.applications) ? row.applications : [],
    features: Array.isArray(row.features) ? row.features : [],
    priceUzs: Number(row.price_uzs),
    oldPriceUzs: row.old_price_uzs ? Number(row.old_price_uzs) : undefined,
    inStock: row.in_stock,
    stockQty: row.stock_qty,
    isFeatured: row.is_featured,
    isNew: row.is_new,
    badge: row.badge ?? undefined,
    rating: Number(row.rating),
    reviewsCount: row.reviews_count,
    imageUrl: row.image_url,
    gallery: Array.isArray(row.gallery) && row.gallery.length > 0 ? row.gallery : [row.image_url],
    specs: row.specs,
    certifications: Array.isArray(row.certifications) ? row.certifications : [],
    createdAt: row.created_at,
  };
}

function mapDbSettings(row: DbSettings): AdminSettings {
  return {
    brandName: row.brand_name,
    legalName: row.legal_name,
    inn: row.inn,
    address: row.address,
    schedule: row.schedule,
    phone: row.phone,
    salesPhone: row.sales_phone,
    email: row.email,
    engineeringEmail: row.engineering_email,
    currency: 'UZS',
    vatPercent: Number(row.vat_percent),
    telegramEnabled: row.telegram_enabled,
    notifyOnOrder: row.notify_on_order,
    notifyOnInquiry: row.notify_on_inquiry,
  };
}

function safeReadArray<T>(key: string): T[] | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function ensureLocalDemoSeeded(): void {
  try {
    if (localStorage.getItem(DEMO_SEEDED_KEY) === '1') return;

    if (!safeReadArray<Product>(PRODUCTS_KEY)) {
      safeWrite(PRODUCTS_KEY, SEED_PRODUCTS);
    }

    const existingOrders = safeReadArray<OrderRecord>(ORDERS_KEY) ?? [];
    const existingNums = new Set(existingOrders.map((o) => o.orderNumber));
    const mergedOrders = [...existingOrders, ...DEMO_ORDERS.filter((d) => !existingNums.has(d.orderNumber))];
    safeWrite(ORDERS_KEY, mergedOrders);

    const existingInq = safeReadArray<InquiryRecord>(INQUIRIES_KEY) ?? [];
    const existingIds = new Set(existingInq.map((i) => i.id));
    const mergedInq = [...existingInq, ...DEMO_INQUIRIES.filter((d) => !existingIds.has(d.id))];
    safeWrite(INQUIRIES_KEY, mergedInq);

    if (!localStorage.getItem(SETTINGS_KEY)) {
      safeWrite(SETTINGS_KEY, DEFAULT_ADMIN_SETTINGS);
    }

    localStorage.setItem(DEMO_SEEDED_KEY, '1');
  } catch {
    // Ignore storage errors
  }
}

function loadLocalProducts(): Product[] {
  ensureLocalDemoSeeded();
  return safeReadArray<Product>(PRODUCTS_KEY) ?? SEED_PRODUCTS;
}

function loadLocalOrders(): OrderRecord[] {
  ensureLocalDemoSeeded();
  const saved = safeReadArray<OrderRecord>(ORDERS_KEY) ?? [];
  return saved
    .map((order) => ({
      ...order,
      status: normalizeOrderStatus(order.status),
      statusHistory:
        order.statusHistory && order.statusHistory.length > 0
          ? order.statusHistory
          : [{ status: normalizeOrderStatus(order.status), timestamp: order.createdAt, changedBy: 'Система' }],
    }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

function loadLocalInquiries(): InquiryRecord[] {
  ensureLocalDemoSeeded();
  const saved = safeReadArray<InquiryRecord>(INQUIRIES_KEY) ?? [];
  return saved
    .map((inq) => ({
      ...inq,
      status: inq.status ?? 'new',
    }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

function loadLocalSettings(): AdminSettings {
  ensureLocalDemoSeeded();
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_ADMIN_SETTINGS;
    return { ...DEFAULT_ADMIN_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_ADMIN_SETTINGS;
  }
}

interface AdminStoreContextValue {
  categories: Category[];
  products: Product[];
  orders: OrderRecord[];
  inquiries: InquiryRecord[];
  settings: AdminSettings;
  dataSource: 'supabase' | 'local';
  refreshAll: () => Promise<void>;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Product;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateOrderStatus: (orderId: string, nextStatus: AdminOrderStatus, changedBy: string, note?: string) => void;
  updateInquiry: (inquiryId: string, patch: { status?: InquiryStatus; managerNote?: string }) => void;
  deleteInquiry: (inquiryId: string) => void;
  saveSettings: (next: AdminSettings) => void;
  resetDemoData: () => void;
}

const AdminStoreContext = createContext<AdminStoreContextValue | null>(null);

export function AdminStoreProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [products, setProducts] = useState<Product[]>(loadLocalProducts);
  const [orders, setOrders] = useState<OrderRecord[]>(loadLocalOrders);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(loadLocalInquiries);
  const [settings, setSettings] = useState<AdminSettings>(loadLocalSettings);
  const [dataSource, setDataSource] = useState<'supabase' | 'local'>('local');

  // Refs avoid stale closure / React 19 concurrent batching bugs when persisting synchronously
  const productsRef = useRef<Product[]>(products);
  const ordersRef = useRef<OrderRecord[]>(orders);
  const inquiriesRef = useRef<InquiryRecord[]>(inquiries);
  productsRef.current = products;
  ordersRef.current = orders;
  inquiriesRef.current = inquiries;

  const syncFromLocal = useCallback(() => {
    setProducts(loadLocalProducts());
    setOrders(loadLocalOrders());
    setInquiries(loadLocalInquiries());
    setSettings(loadLocalSettings());
  }, []);

  const refreshAll = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      syncFromLocal();
      setDataSource('local');
      return;
    }

    try {
      const [catRes, prodRes, ordRes, itemsRes, inqRes, setRes] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order', { ascending: true }),
        supabase.from('products').select('*').order('created_at', { ascending: false }),
        supabase.from('orders').select('*').order('created_at', { ascending: false }),
        supabase.from('order_items').select('*'),
        supabase.from('inquiries').select('*').order('created_at', { ascending: false }),
        supabase.from('settings').select('*').eq('id', 'storefront').maybeSingle(),
      ]);

      if (!catRes.error && catRes.data && catRes.data.length > 0) {
        setCategories(
          catRes.data.map((c) => ({
            id: c.id,
            slug: c.slug,
            name: c.name,
            shortDescription: c.short_description,
            imageUrl: c.image_url,
            sortOrder: c.sort_order,
          }))
        );
      }

      if (!prodRes.error && prodRes.data) {
        setProducts(prodRes.data.map(mapDbProduct));
      }

      if (!ordRes.error && ordRes.data) {
        const itemsByOrder = new Map<string, OrderRecord['items']>();
        for (const item of itemsRes.data ?? []) {
          const list = itemsByOrder.get(item.order_id) ?? [];
          list.push({
            productId: item.product_id,
            sku: item.sku,
            name: item.name,
            slug: item.slug,
            imageUrl: item.image_url,
            unitPriceUzs: Number(item.unit_price_uzs),
            quantity: item.quantity,
            lineTotalUzs: Number(item.line_total_uzs),
          });
          itemsByOrder.set(item.order_id, list);
        }

        setOrders(
          (ordRes.data as DbOrder[]).map((o) => ({
            id: o.id,
            orderNumber: o.order_number,
            createdAt: o.created_at,
            status: normalizeOrderStatus(o.status),
            customerType: o.customer_type,
            fullName: o.full_name,
            phone: o.phone,
            email: o.email,
            companyName: o.company_name ?? undefined,
            inn: o.inn ?? undefined,
            legalAddress: o.legal_address ?? undefined,
            deliveryMethod: o.delivery_method,
            region: o.region,
            address: o.address ?? undefined,
            paymentMethod: o.payment_method,
            comment: o.comment ?? undefined,
            promoCode: o.promo_code ?? undefined,
            subtotalUzs: Number(o.subtotal_uzs),
            discountUzs: Number(o.discount_uzs),
            deliveryUzs: Number(o.delivery_uzs),
            totalUzs: Number(o.total_uzs),
            items: itemsByOrder.get(o.id) ?? [],
            statusHistory: Array.isArray(o.status_history) ? o.status_history : [],
            syncedToSupabase: true,
          }))
        );
      }

      if (!inqRes.error && inqRes.data) {
        setInquiries(
          (inqRes.data as DbInquiry[]).map((i) => ({
            id: i.id,
            createdAt: i.created_at,
            name: i.name,
            phone: i.phone,
            email: i.email ?? undefined,
            company: i.company ?? undefined,
            topic: i.topic as InquiryRecord['topic'],
            message: i.message,
            productSku: i.product_sku ?? undefined,
            productName: i.product_name ?? undefined,
            status: i.status ?? 'new',
            managerNote: i.manager_note ?? undefined,
            syncedToSupabase: true,
          }))
        );
      }

      if (!setRes.error && setRes.data) {
        setSettings(mapDbSettings(setRes.data as DbSettings));
      }

      setDataSource('supabase');
    } catch {
      syncFromLocal();
      setDataSource('local');
    }
  }, [syncFromLocal]);

  useEffect(() => {
    void refreshAll();

    const onSync = () => {
      if (isSupabaseConfigured) {
        void refreshAll();
      } else {
        syncFromLocal();
      }
    };

    window.addEventListener('airfan:store-sync', onSync);
    window.addEventListener('storage', onSync);

    let channel: ReturnType<NonNullable<typeof supabase>['channel']> | null = null;
    if (isSupabaseConfigured && supabase) {
      channel = supabase
        .channel('airfan-admin-live')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, onSync)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, onSync)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'inquiries' }, onSync)
        .subscribe();
    }

    return () => {
      window.removeEventListener('airfan:store-sync', onSync);
      window.removeEventListener('storage', onSync);
      if (channel && supabase) {
        void supabase.removeChannel(channel);
      }
    };
  }, [refreshAll, syncFromLocal]);

  const addProduct = useCallback(
    (product: Omit<Product, 'id' | 'createdAt'>): Product => {
      const created: Product = {
        ...product,
        id: `prod-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      const nextList = [created, ...productsRef.current];
      productsRef.current = nextList;
      setProducts(nextList);

      if (isSupabaseConfigured && supabase) {
        void supabase
          .from('products')
          .insert({
            sku: product.sku,
            slug: product.slug,
            name: product.name,
            series: product.series,
            category_slug: product.categorySlug,
            category_name: product.categoryName,
            short_description: product.shortDescription,
            description: product.description,
            applications: product.applications,
            features: product.features,
            price_uzs: product.priceUzs,
            old_price_uzs: product.oldPriceUzs ?? null,
            in_stock: product.inStock,
            stock_qty: product.stockQty,
            is_featured: product.isFeatured,
            is_new: Boolean(product.isNew),
            badge: product.badge ?? null,
            rating: product.rating,
            reviews_count: product.reviewsCount,
            image_url: product.imageUrl,
            gallery: product.gallery,
            specs: product.specs,
            certifications: product.certifications,
          })
          .then(({ error }) => {
            if (error) {
              toast.error(`Ошибка сохранения в Supabase: ${error.message}`);
            }
            void refreshAll();
          });
      } else {
        safeWrite(PRODUCTS_KEY, nextList);
        emitStoreSync('products');
      }

      return created;
    },
    [refreshAll]
  );

  const updateProduct = useCallback((id: string, patch: Partial<Product>) => {
    const nextList = productsRef.current.map((item) =>
      item.id === id ? { ...item, ...patch } : item
    );
    productsRef.current = nextList;
    setProducts(nextList);

    if (isSupabaseConfigured && supabase) {
      const dbPatch: Database['public']['Tables']['products']['Update'] = {};
      if (patch.sku !== undefined) dbPatch.sku = patch.sku;
      if (patch.name !== undefined) dbPatch.name = patch.name;
      if (patch.categorySlug !== undefined) dbPatch.category_slug = patch.categorySlug;
      if (patch.categoryName !== undefined) dbPatch.category_name = patch.categoryName;
      if (patch.shortDescription !== undefined) dbPatch.short_description = patch.shortDescription;
      if (patch.description !== undefined) dbPatch.description = patch.description;
      if (patch.priceUzs !== undefined) dbPatch.price_uzs = patch.priceUzs;
      if (patch.inStock !== undefined) dbPatch.in_stock = patch.inStock;
      if (patch.stockQty !== undefined) dbPatch.stock_qty = patch.stockQty;
      if (patch.imageUrl !== undefined) dbPatch.image_url = patch.imageUrl;
      if (patch.gallery !== undefined) dbPatch.gallery = patch.gallery;
      if (patch.specs !== undefined) dbPatch.specs = patch.specs;

      void supabase
        .from('products')
        .update(dbPatch)
        .eq('id', id)
        .then(({ error }) => {
          if (error) {
            toast.error(`Ошибка обновления в Supabase: ${error.message}`);
          } else {
            emitStoreSync('products');
          }
        });
    } else {
      safeWrite(PRODUCTS_KEY, nextList);
      emitStoreSync('products');
    }
  }, []);

  const deleteProduct = useCallback((id: string) => {
    const nextList = productsRef.current.filter((item) => item.id !== id);
    productsRef.current = nextList;
    setProducts(nextList);

    if (isSupabaseConfigured && supabase) {
      void supabase
        .from('products')
        .delete()
        .eq('id', id)
        .then(({ error }) => {
          if (error) {
            toast.error(`Ошибка удаления в Supabase: ${error.message}`);
          } else {
            emitStoreSync('products');
          }
        });
    } else {
      safeWrite(PRODUCTS_KEY, nextList);
      emitStoreSync('products');
    }
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, nextStatus: AdminOrderStatus, changedBy: string, note?: string) => {
      const target = ordersRef.current.find((o) => o.id === orderId);
      if (!target) return;

      const nextHistory: NonNullable<OrderRecord['statusHistory']> = [
        ...(target.statusHistory ?? []),
        {
          status: nextStatus,
          timestamp: new Date().toISOString(),
          changedBy,
          note,
        },
      ];

      const nextOrders = ordersRef.current.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus, statusHistory: nextHistory } : order
      );
      ordersRef.current = nextOrders;
      setOrders(nextOrders);

      if (isSupabaseConfigured && supabase) {
        void supabase
          .from('orders')
          .update({ status: nextStatus, status_history: nextHistory })
          .eq('id', orderId)
          .then(({ error }) => {
            if (error) {
              toast.error(`Не удалось обновить статус в Supabase: ${error.message}`);
            }
          });
      } else {
        safeWrite(ORDERS_KEY, nextOrders);
      }
    },
    []
  );

  const updateInquiry = useCallback(
    (inquiryId: string, patch: { status?: InquiryStatus; managerNote?: string }) => {
      const nextInq = inquiriesRef.current.map((inq) =>
        inq.id === inquiryId ? { ...inq, ...patch } : inq
      );
      inquiriesRef.current = nextInq;
      setInquiries(nextInq);

      if (isSupabaseConfigured && supabase) {
        const dbPatch: Database['public']['Tables']['inquiries']['Update'] = {};
        if (patch.status !== undefined) dbPatch.status = patch.status;
        if (patch.managerNote !== undefined) dbPatch.manager_note = patch.managerNote;
        void supabase
          .from('inquiries')
          .update(dbPatch)
          .eq('id', inquiryId)
          .then(({ error }) => {
            if (error) toast.error(`Ошибка обновления заявки: ${error.message}`);
          });
      } else {
        safeWrite(INQUIRIES_KEY, nextInq);
      }
    },
    []
  );

  const deleteInquiry = useCallback((inquiryId: string) => {
    const nextInq = inquiriesRef.current.filter((inq) => inq.id !== inquiryId);
    inquiriesRef.current = nextInq;
    setInquiries(nextInq);

    if (isSupabaseConfigured && supabase) {
      void supabase
        .from('inquiries')
        .delete()
        .eq('id', inquiryId)
        .then(({ error }) => {
          if (error) toast.error(`Ошибка удаления заявки: ${error.message}`);
        });
    } else {
      safeWrite(INQUIRIES_KEY, nextInq);
    }
  }, []);

  const saveSettings = useCallback((next: AdminSettings) => {
    setSettings(next);

    if (isSupabaseConfigured && supabase) {
      void supabase
        .from('settings')
        .upsert({
          id: 'storefront',
          brand_name: next.brandName,
          legal_name: next.legalName,
          inn: next.inn,
          address: next.address,
          schedule: next.schedule,
          phone: next.phone,
          sales_phone: next.salesPhone,
          email: next.email,
          engineering_email: next.engineeringEmail,
          currency: next.currency,
          vat_percent: next.vatPercent,
          telegram_enabled: next.telegramEnabled,
          notify_on_order: next.notifyOnOrder,
          notify_on_inquiry: next.notifyOnInquiry,
        })
        .then(({ error }) => {
          if (error) toast.error(`Ошибка сохранения настроек: ${error.message}`);
        });
    } else {
      safeWrite(SETTINGS_KEY, next);
    }
  }, []);

  const resetDemoData = useCallback(() => {
    productsRef.current = SEED_PRODUCTS;
    ordersRef.current = DEMO_ORDERS;
    inquiriesRef.current = DEMO_INQUIRIES;
    setProducts(SEED_PRODUCTS);
    setOrders(DEMO_ORDERS);
    setInquiries(DEMO_INQUIRIES);
    setSettings(DEFAULT_ADMIN_SETTINGS);
    safeWrite(PRODUCTS_KEY, SEED_PRODUCTS);
    safeWrite(ORDERS_KEY, DEMO_ORDERS);
    safeWrite(INQUIRIES_KEY, DEMO_INQUIRIES);
    safeWrite(SETTINGS_KEY, DEFAULT_ADMIN_SETTINGS);
    try {
      localStorage.setItem(DEMO_SEEDED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    emitStoreSync('products');
  }, []);

  return (
    <AdminStoreContext.Provider
      value={{
        categories,
        products,
        orders,
        inquiries,
        settings,
        dataSource,
        refreshAll,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        updateInquiry,
        deleteInquiry,
        saveSettings,
        resetDemoData,
      }}
    >
      {children}
    </AdminStoreContext.Provider>
  );
}

export function useAdminStore(): AdminStoreContextValue {
  const ctx = useContext(AdminStoreContext);
  if (!ctx) throw new Error('useAdminStore must be used within AdminStoreProvider');
  return ctx;
}
