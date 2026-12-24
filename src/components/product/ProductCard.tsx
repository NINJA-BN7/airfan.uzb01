import { Link } from 'react-router-dom';
import { ArrowRight, Check, ShoppingCart, Shield, Wind, Zap, Volume2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { formatNumber, formatUZS } from '@/lib/format';
import { getProductImageClass, getProductImageFrameClass } from '@/lib/media';
import type { Product } from '@/types/database';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { addItem, getItemQuantity } = useCart();
  const inCartQty = getItemQuantity(product.id);
  const discountPercent =
    product.oldPriceUzs && product.oldPriceUzs > product.priceUzs
      ? Math.round(((product.oldPriceUzs - product.priceUzs) / product.oldPriceUzs) * 100)
      : 0;

  const handleAddToCart = () => {
    addItem(product, 1, false);
  };

  if (viewMode === 'list') {
    return (
      <article className="group card-industrial flex flex-col overflow-hidden sm:flex-row">
        <Link
          to={`/product/${product.slug}`}
          className="relative flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden bg-graphite-100 sm:aspect-auto sm:w-64"
          className={cn(
            'relative flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden sm:aspect-auto sm:w-64',
            getProductImageFrameClass(product.imageUrl)
          )}
        >
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            className={getProductImageClass(product.imageUrl)}
            loading="lazy"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {product.badge && <Badge variant="electricSolid">{product.badge}</Badge>}
            {discountPercent > 0 && <Badge variant="destructive">-{discountPercent}%</Badge>}
          </div>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono font-medium uppercase tracking-wider text-graphite-500">
                {product.sku} · {product.series}
              </span>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 font-medium',
                  product.inStock ? 'text-emerald-700' : 'text-amber-700'
                )}
              >
                <span className={cn('h-1.5 w-1.5 rounded-full', product.inStock ? 'bg-emerald-500' : 'bg-amber-500')} />
                {product.inStock ? `В наличии (${product.stockQty} шт.)` : 'Под заказ'}
              </span>
            </div>

            <Link to={`/product/${product.slug}`} className="mt-2 block">
              <h3 className="font-display text-xl font-bold text-navy-900 transition-colors group-hover:text-electric-600">
                {product.name}
              </h3>
            </Link>
            <p className="mt-1.5 text-sm text-graphite-600">{product.shortDescription}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {product.specs.airflowM3h > 0 && (
                <div className="inline-flex items-center gap-1.5 rounded border border-graphite-200 bg-graphite-50 px-2.5 py-1 text-xs font-medium text-navy-800">
                  <Wind className="h-3.5 w-3.5 text-electric-600" />
                  <span className="font-mono">{formatNumber(product.specs.airflowM3h)} м³/ч</span>
                </div>
              )}
              <div className="inline-flex items-center gap-1.5 rounded border border-graphite-200 bg-graphite-50 px-2.5 py-1 text-xs font-medium text-navy-800">
                <Zap className="h-3.5 w-3.5 text-electric-600" />
                <span className="font-mono">{product.specs.powerKw} кВт</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded border border-graphite-200 bg-graphite-50 px-2.5 py-1 text-xs font-medium text-navy-800">
                <Shield className="h-3.5 w-3.5 text-electric-600" />
                <span className="font-mono">{product.specs.protectionClass}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded border border-graphite-200 bg-graphite-50 px-2.5 py-1 text-xs font-medium text-navy-800">
                <Volume2 className="h-3.5 w-3.5 text-electric-600" />
                <span className="font-mono">{product.specs.noiseDb} дБА</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-graphite-100 pt-4">
            <div>
              {product.oldPriceUzs && (
                <div className="price-uzs text-xs text-graphite-400 line-through">
                  {formatUZS(product.oldPriceUzs)}
                </div>
              )}
              <div className="price-uzs text-xl text-navy-950">{formatUZS(product.priceUzs)}</div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link to={`/product/${product.slug}`}>
                  Подробнее
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button variant={inCartQty > 0 ? 'electric' : 'default'} size="sm" onClick={handleAddToCart}>
                {inCartQty > 0 ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    В корзине ({inCartQty})
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-3.5 w-3.5" />
                    В корзину
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group card-industrial flex h-full flex-col overflow-hidden">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden border-b border-graphite-100 bg-graphite-100"
        className={cn(
          'relative block aspect-[4/3] overflow-hidden border-b border-graphite-100',
          getProductImageFrameClass(product.imageUrl)
        )}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          className={getProductImageClass(product.imageUrl)}
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.badge && <Badge variant="electricSolid">{product.badge}</Badge>}
          {discountPercent > 0 && <Badge variant="destructive">-{discountPercent}%</Badge>}
        </div>
        <div className="absolute bottom-2.5 right-3 rounded bg-navy-950/80 px-2 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
          {product.specs.protectionClass} · {product.specs.voltageV}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-mono uppercase tracking-wider text-graphite-500">{product.sku}</span>
          <span
            className={cn(
              'inline-flex items-center gap-1 font-medium',
              product.inStock ? 'text-emerald-700' : 'text-amber-700'
            )}
          >
            <span className={cn('h-1.5 w-1.5 rounded-full', product.inStock ? 'bg-emerald-500' : 'bg-amber-500')} />
            {product.inStock ? 'В наличии' : 'Под заказ'}
          </span>
        </div>

        <Link to={`/product/${product.slug}`} className="mt-2">
          <h3 className="font-display text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-electric-600">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-graphite-600">
          {product.shortDescription}
        </p>

        {/* Key industrial specs strip */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-md border border-graphite-100 bg-graphite-50 p-2.5 text-xs">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-graphite-500">Расход</div>
            <div className="mt-0.5 font-mono font-semibold text-navy-900">
              {product.specs.airflowM3h > 0 ? `${formatNumber(product.specs.airflowM3h)} м³/ч` : `${product.specs.frequencyHz}`}
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-graphite-500">Мощность</div>
            <div className="mt-0.5 font-mono font-semibold text-navy-900">{product.specs.powerKw} кВт</div>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <div>
              {product.oldPriceUzs && (
                <div className="price-uzs text-xs text-graphite-400 line-through">
                  {formatUZS(product.oldPriceUzs)}
                </div>
              )}
              <div className="price-uzs text-lg font-bold text-navy-950">{formatUZS(product.priceUzs)}</div>
            </div>
            <span className="text-[10px] uppercase tracking-wider text-graphite-400">с НДС 12%</span>
          </div>

          <div className="grid grid-cols-[1fr_auto] gap-2">
            <Button
              variant={inCartQty > 0 ? 'electric' : 'default'}
              size="sm"
              className="h-10"
              onClick={handleAddToCart}
            >
              {inCartQty > 0 ? (
                <>
                  <Check className="h-4 w-4" />
                  В корзине ({inCartQty})
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  В корзину
                </>
              )}
            </Button>
            <Button variant="outline" size="icon" className="h-10 w-10" asChild aria-label={`Открыть ${product.name}`}>
              <Link to={`/product/${product.slug}`}>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

