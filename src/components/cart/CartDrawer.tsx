import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import { formatUZS, pluralizeRu } from '@/lib/format';

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotalUzs,
    discountUzs,
    deliveryUzs,
    totalUzs,
    isDrawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <Sheet open={isDrawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent side="right" className="flex h-full flex-col gap-0 p-0">
        <SheetHeader className="border-b border-graphite-200 px-6 py-5">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-electric-500" />
            Корзина
            {totalItems > 0 && (
              <span className="ml-1 rounded bg-navy-900 px-2 py-0.5 font-mono text-xs text-white">
                {totalItems}
              </span>
            )}
          </SheetTitle>
          <SheetDescription>
            {totalItems > 0
              ? `${totalItems} ${pluralizeRu(totalItems, 'позиция', 'позиции', 'позиций')} к оформлению`
              : 'Добавьте оборудование из каталога'}
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-graphite-100 text-graphite-400">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <p className="font-display text-lg font-bold text-navy-900">Ваша корзина пуста</p>
            <p className="mt-1.5 max-w-xs text-sm text-graphite-500">
              Перейдите в каталог, чтобы подобрать промышленные вентиляторы и автоматику AIRFAN.
            </p>
            <Button variant="electric" className="mt-6" asChild onClick={() => setDrawerOpen(false)}>
              <Link to="/catalog">
                Открыть каталог
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-graphite-100 overflow-y-auto px-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3.5 py-4">
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={() => setDrawerOpen(false)}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-md border border-graphite-200 bg-graphite-100"
                  >
                    <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase text-graphite-500">{product.sku}</div>
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          className="line-clamp-1 text-sm font-bold text-navy-900 hover:text-electric-600"
                        >
                          {product.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Удалить ${product.name}`}
                        className="rounded p-1 text-graphite-400 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-md border border-graphite-200 bg-graphite-50">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Уменьшить количество"
                          className="flex h-7 w-7 items-center justify-center text-navy-900 hover:bg-graphite-200"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[28px] text-center font-mono text-xs font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label="Увеличить количество"
                          className="flex h-7 w-7 items-center justify-center text-navy-900 hover:bg-graphite-200"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="price-uzs text-sm font-bold text-navy-950">
                        {formatUZS(product.priceUzs * quantity)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-graphite-200 bg-graphite-50 px-6 py-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-graphite-600">
                  <span>Товары</span>
                  <span className="price-uzs">{formatUZS(subtotalUzs)}</span>
                </div>
                {discountUzs > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Скидка по промокоду</span>
                    <span className="price-uzs">−{formatUZS(discountUzs)}</span>
                  </div>
                )}
                <div className="flex justify-between text-graphite-600">
                  <span>Доставка (ориент.)</span>
                  <span className="price-uzs">{deliveryUzs === 0 ? 'Бесплатно' : formatUZS(deliveryUzs)}</span>
                </div>
              </div>
              <Separator className="my-3" />
              <div className="mb-4 flex items-baseline justify-between">
                <span className="font-semibold text-navy-900">Итого</span>
                <span className="price-uzs text-xl font-bold text-navy-950">{formatUZS(totalUzs)}</span>
              </div>

              <div className="grid gap-2">
                <Button variant="electric" size="lg" asChild onClick={() => setDrawerOpen(false)}>
                  <Link to="/checkout">
                    Оформить заказ
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="default" asChild onClick={() => setDrawerOpen(false)}>
                  <Link to="/cart">Перейти в корзину</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

