import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import { DELIVERY_OPTIONS } from '@/lib/constants';
import { formatUZS, pluralizeRu } from '@/lib/format';
import { cn } from '@/lib/utils';

export function CartPage() {
  const {
    items,
    totalItems,
    subtotalUzs,
    promoCode,
    promoLabel,
    promoWarning,
    discountUzs,
    deliveryMethod,
    deliveryUzs,
    totalUzs,
    setDeliveryMethod,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromoCode,
    removePromoCode,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    if (res.ok) {
      setPromoError(null);
      setPromoInput('');
    } else {
      setPromoError(res.message);
    }
  };

  return (
    <div className="min-h-[75vh] bg-graphite-50 pb-16">
      <PageHero
        eyebrow="Корзина заказа"
        title="Ваша спецификация AIRFAN"
        description={
          totalItems > 0
            ? `${totalItems} ${pluralizeRu(totalItems, 'единица', 'единицы', 'единиц')} оборудования готово к расчёту и оформлению.`
            : 'Добавьте промышленные вентиляторы и автоматику из каталога.'
        }
        breadcrumbs={[{ label: 'Корзина' }]}
      />

      <div className="industrial-container pt-8">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-graphite-200 bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-graphite-100 text-graphite-400">
              <ShoppingBag className="h-10 w-10" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-navy-950">Корзина пока пуста</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-graphite-600">
              Перейдите в каталог, чтобы выбрать осевые, радиальные, канальные или крышные вентиляторы с актуальными ценами в UZS.
            </p>
            <Button variant="electric" size="lg" className="mt-7" asChild>
              <Link to="/catalog">
                Перейти в каталог
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Cart Items List */}
            <div className="space-y-4 lg:col-span-8">
              <div className="flex items-center justify-between rounded-xl border border-graphite-200 bg-white px-5 py-3 text-sm">
                <span className="font-semibold text-navy-900">
                  Позиции в заказе ({items.length})
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Очистить корзину
                </button>
              </div>

              <div className="divide-y divide-graphite-200 overflow-hidden rounded-2xl border border-graphite-200 bg-white shadow-sm">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="h-28 w-full shrink-0 overflow-hidden rounded-lg border border-graphite-200 bg-graphite-100 sm:h-24 sm:w-28"
                    >
                      <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-graphite-500">
                        {product.sku} · {product.categoryName}
                      </div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="mt-0.5 block font-display text-lg font-bold text-navy-950 hover:text-electric-600"
                      >
                        {product.name}
                      </Link>
                      <div className="mt-1 price-uzs text-sm text-graphite-600">
                        {formatUZS(product.priceUzs)} / шт.
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="inline-flex items-center rounded-md border border-graphite-300 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Уменьшить количество"
                          className="flex h-9 w-9 items-center justify-center text-navy-900 hover:bg-graphite-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <input
                          type="number"
                          min={1}
                          max={99}
                          value={quantity}
                          onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            if (!Number.isNaN(val)) updateQuantity(product.id, val);
                          }}
                          className="h-9 w-11 border-x border-graphite-200 text-center font-mono text-sm font-bold text-navy-950 focus:outline-none"
                          aria-label={`Количество ${product.name}`}
                        />
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label="Увеличить количество"
                          className="flex h-9 w-9 items-center justify-center text-navy-900 hover:bg-graphite-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="price-uzs text-base font-bold text-navy-950">
                          {formatUZS(product.priceUzs * quantity)}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Удалить ${product.name}`}
                          className="rounded-md p-1.5 text-graphite-400 transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery selector preview */}
              <div className="rounded-2xl border border-graphite-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-navy-950">
                  <Truck className="h-5 w-5 text-electric-600" />
                  Способ получения заказа
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {DELIVERY_OPTIONS.map((option) => {
                    const active = deliveryMethod === option.id;
                    const isFreeByThreshold =
                      'freeFrom' in option && option.freeFrom && subtotalUzs - discountUzs >= option.freeFrom;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setDeliveryMethod(option.id)}
                        className={cn(
                          'flex flex-col rounded-xl border p-4 text-left transition-all',
                          active
                            ? 'border-electric-500 bg-electric-50/70 ring-1 ring-electric-500/40'
                            : 'border-graphite-200 bg-white hover:border-graphite-400'
                        )}
                      >
                        <div className="text-sm font-bold text-navy-950">{option.title}</div>
                        <div className="mt-1 flex-1 text-xs text-graphite-600">{option.description}</div>
                        <div className="mt-3 flex items-center justify-between border-t border-graphite-200/70 pt-2 text-xs">
                          <span className="text-graphite-500">{option.eta}</span>
                          <span className="font-mono font-bold text-navy-950">
                            {option.price === 0 || isFreeByThreshold ? 'Бесплатно' : formatUZS(option.price)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-[132px] space-y-5 rounded-2xl border border-graphite-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-xl font-extrabold text-navy-950">Итого по заказу</h2>

                {/* Promo Code */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-graphite-700">
                    <Tag className="h-3.5 w-3.5 text-electric-600" />
                    Промокод (OPT5 или AIRFAN10)
                  </div>
                  {promoCode ? (
                    <div className="flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs">
                      <span className="font-semibold text-emerald-800">{promoLabel || promoCode}</span>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        aria-label="Удалить промокод"
                        className="text-emerald-700 hover:text-emerald-950"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <Input
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Введите промокод"
                        className="h-10 uppercase"
                      />
                      <Button type="submit" variant="outline" className="h-10 shrink-0">
                        Применить
                      </Button>
                    </form>
                  )}
                  {promoWarning && (
                    <div className="flex items-center justify-between gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                      <span>{promoWarning}</span>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        aria-label="Удалить промокод"
                        className="shrink-0 text-amber-700 hover:text-amber-950"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                  {promoError && <p className="text-xs text-red-600">{promoError}</p>}
                </div>

                <Separator />

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-graphite-600">
                    <span>Оборудование ({totalItems} шт.)</span>
                    <span className="price-uzs font-medium text-navy-900">{formatUZS(subtotalUzs)}</span>
                  </div>
                  {discountUzs > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Скидка ({promoCode})</span>
                      <span className="price-uzs font-semibold">−{formatUZS(discountUzs)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-graphite-600">
                    <span>Доставка</span>
                    <span className="price-uzs font-medium text-navy-900">
                      {deliveryUzs === 0 ? 'Бесплатно' : formatUZS(deliveryUzs)}
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="font-semibold text-navy-900">К оплате</div>
                    <div className="text-[11px] text-graphite-500">Включая НДС 12%</div>
                  </div>
                  <div className="price-uzs text-2xl font-extrabold text-navy-950">{formatUZS(totalUzs)}</div>
                </div>

                <Button variant="electric" size="xl" className="w-full" asChild>
                  <Link to="/checkout">
                    Перейти к оформлению
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>

                <Button variant="outline" size="default" className="w-full" asChild>
                  <Link to="/catalog">Продолжить подбор</Link>
                </Button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

