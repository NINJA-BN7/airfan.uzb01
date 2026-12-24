import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { DELIVERY_OPTIONS, PROMO_CODES } from '@/lib/constants';
import { formatUZS } from '@/lib/format';
import type { DeliveryMethod, Product } from '@/types/database';
import type { CartItem } from '@/types/store';

const CART_STORAGE_KEY = 'airfan_cart_v1';
const CART_STORAGE_KEY = 'airfan_cart_v2';
const PROMO_STORAGE_KEY = 'airfan_promo_v1';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotalUzs: number;
  promoCode: string | null;
  promoLabel: string | null;
  promoWarning: string | null;
  discountUzs: number;
  deliveryMethod: DeliveryMethod;
  deliveryUzs: number;
  totalUzs: number;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  addItem: (product: Product, quantity?: number, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  applyPromoCode: (rawCode: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  getItemQuantity: (productId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialPromo(): string | null {
  try {
    const saved = localStorage.getItem(PROMO_STORAGE_KEY);
    if (saved && PROMO_CODES[saved]) return saved;
    return null;
  } catch {
    return null;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [promoCode, setPromoCode] = useState<string | null>(loadInitialPromo);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('tashkent');
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    try {
      if (promoCode) {
        localStorage.setItem(PROMO_STORAGE_KEY, promoCode);
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [promoCode]);

  const subtotalUzs = useMemo(
    () => items.reduce((sum, item) => sum + item.product.priceUzs * item.quantity, 0),
    [items]
  );

  const totalItems = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const promoMeta = promoCode ? PROMO_CODES[promoCode] : null;
  const isPromoApplicable = promoMeta ? subtotalUzs >= promoMeta.minTotal : false;
  const promoWarning =
    promoCode && promoMeta && !isPromoApplicable && items.length > 0
      ? `Промокод ${promoCode} временно не активен: добавьте товаров ещё на ${formatUZS(promoMeta.minTotal - subtotalUzs)}`
      : null;

  const discountUzs = useMemo(() => {
    if (!promoMeta || !isPromoApplicable) return 0;
    return Math.round((subtotalUzs * promoMeta.discountPercent) / 100);
  }, [promoMeta, isPromoApplicable, subtotalUzs]);

  const deliveryUzs = useMemo(() => {
    if (items.length === 0) return 0;
    const option = DELIVERY_OPTIONS.find((opt) => opt.id === deliveryMethod);
    if (!option) return 0;
    if ('freeFrom' in option && option.freeFrom && subtotalUzs - discountUzs >= option.freeFrom) {
      return 0;
    }
    return option.price;
  }, [deliveryMethod, items.length, subtotalUzs, discountUzs]);

  const totalUzs = Math.max(0, subtotalUzs - discountUzs + deliveryUzs);

  const addItem = useCallback((product: Product, quantity = 1, openDrawer = false) => {
    const safeQty = Math.max(1, Math.min(99, Math.floor(quantity)));
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(99, next[idx].quantity + safeQty),
        };
        return next;
      }
      return [...prev, { product, quantity: safeQty }];
    });

    toast.success(`${product.name} добавлен в корзину`, {
      description: `${safeQty} шт. · ${formatUZS(product.priceUzs * safeQty)}`,
    });

    if (openDrawer) {
      setDrawerOpen(true);
    }
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    const clamped = Math.max(1, Math.min(99, Math.floor(quantity)));
    setItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: clamped } : item))
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => {
      const found = prev.find((item) => item.product.id === productId);
      if (found) {
        toast.info(`${found.product.name} удалён из корзины`);
      }
      return prev.filter((item) => item.product.id !== productId);
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode(null);
  }, []);

  const applyPromoCode = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        return { ok: false, message: 'Введите промокод' };
      }
      const config = PROMO_CODES[code];
      if (!config) {
        return { ok: false, message: 'Промокод не найден. Попробуйте OPT5 или AIRFAN10' };
      }
      if (subtotalUzs < config.minTotal) {
        return {
          ok: false,
          message: `Промокод ${code} действует от суммы заказа ${formatUZS(config.minTotal)}`,
        };
      }
      setPromoCode(code);
      toast.success(config.label);
      return { ok: true, message: config.label };
    },
    [subtotalUzs]
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
    toast.info('Промокод отменён');
  }, []);

  const getItemQuantity = useCallback(
    (productId: string) => items.find((item) => item.product.id === productId)?.quantity ?? 0,
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotalUzs,
      promoCode: isPromoApplicable ? promoCode : null,
      promoLabel: isPromoApplicable && promoMeta ? promoMeta.label : null,
      promoWarning,
      discountUzs,
      deliveryMethod,
      deliveryUzs,
      totalUzs,
      isDrawerOpen,
      setDrawerOpen,
      setDeliveryMethod,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyPromoCode,
      removePromoCode,
      getItemQuantity,
    }),
    [
      items,
      totalItems,
      subtotalUzs,
      promoCode,
      promoMeta,
      isPromoApplicable,
      promoWarning,
      discountUzs,
      deliveryMethod,
      deliveryUzs,
      totalUzs,
      isDrawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyPromoCode,
      removePromoCode,
      getItemQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}

