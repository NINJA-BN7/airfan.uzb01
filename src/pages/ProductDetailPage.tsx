import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  Gauge,
  Minus,
  Plus,
  Printer,
  Shield,
  ShoppingCart,
  Star,
  Truck,
  Volume2,
  Wind,
  Zap,
} from 'lucide-react';
import { toast } from 'sonner';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import type { LayoutOutletContext } from '@/components/layout/Layout';
import { ProductCard } from '@/components/product/ProductCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import { SEED_PRODUCTS } from '@/data/catalog';
import { formatNumber, formatUZS } from '@/lib/format';
import { getProductImageClass, getProductImageFrameClass } from '@/lib/media';
import { downloadTextFile, cn } from '@/lib/utils';
import { fetchProductBySlug, fetchProducts, getRelatedProducts } from '@/services/catalogService';
import type { Product } from '@/types/database';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { openQuoteModal } = useOutletContext<LayoutOutletContext>();
  const { addItem } = useCart();

  const [product, setProduct] = useState<Product | null>(() =>
    SEED_PRODUCTS.find((item) => item.slug === slug) ?? null
  );
  const [allProducts, setAllProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [activeImage, setActiveImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
    setActiveImage('');
  }, [slug]);

  useEffect(() => {
    let active = true;
    const load = () => {
      if (slug) {
        fetchProductBySlug(slug).then((found) => {
          if (!active) return;
          setProduct(found);
          setActiveImage((prev) =>
            prev && found?.gallery.includes(prev) ? prev : found?.gallery[0] ?? found?.imageUrl ?? ''
          );
        });
      }
      fetchProducts().then((list) => {
        if (!active) return;
        setAllProducts(list);
      });
    };
    load();
    window.addEventListener('airfan:store-sync', load);
    window.addEventListener('storage', load);
    return () => {
      active = false;
      window.removeEventListener('airfan:store-sync', load);
      window.removeEventListener('storage', load);
    };
  }, [slug]);

  if (!product) {
    return (
      <div className="industrial-container py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-navy-900">Модель не найдена</h1>
        <p className="mt-2 text-sm text-graphite-600">
          Возможно, позиция была снята с производства или ссылка устарела.
        </p>
        <Button variant="electric" className="mt-6" asChild>
          <Link to="/catalog">
            <ArrowLeft className="h-4 w-4" />
            Вернуться в каталог
          </Link>
        </Button>
      </div>
    );
  }

  const gallery = product.gallery.length > 0 ? product.gallery : [product.imageUrl];
  const currentImg = activeImage || gallery[0];
  const related = getRelatedProducts(product, allProducts);

  const specRows: Array<{ label: string; value: string }> = [
    { label: 'Артикул', value: product.sku },
    { label: 'Серия', value: product.series },
    ...(product.specs.airflowM3h > 0
      ? [{ label: 'Производительность', value: `${formatNumber(product.specs.airflowM3h)} м³/ч` }]
      : []),
    ...(product.specs.pressurePa > 0
      ? [{ label: 'Статическое давление', value: `${formatNumber(product.specs.pressurePa)} Па` }]
      : []),
    { label: 'Потребляемая мощность', value: `${product.specs.powerKw} кВт` },
    { label: 'Напряжение питания', value: product.specs.voltageV },
    { label: 'Частота сети', value: product.specs.frequencyHz },
    ...(product.specs.speedRpm > 0
      ? [{ label: 'Частота вращения', value: `${formatNumber(product.specs.speedRpm)} об/мин` }]
      : []),
    { label: 'Уровень шума', value: `${product.specs.noiseDb} дБА` },
    ...(product.specs.diameterMm
      ? [{ label: 'Присоединительный диаметр', value: `${product.specs.diameterMm} мм` }]
      : []),
    { label: 'Степень защиты', value: product.specs.protectionClass },
    { label: 'Рабочий диапазон температур', value: product.specs.tempRangeC },
    { label: 'Габаритные размеры', value: product.specs.dimensionsMm },
    { label: 'Масса нетто', value: `${product.specs.weightKg} кг` },
    { label: 'Материал корпуса', value: product.specs.housingMaterial },
    { label: 'Материал рабочего колеса', value: product.specs.impellerMaterial },
    { label: 'Класс изоляции / КПД', value: product.specs.motorClass },
    { label: 'Официальная гарантия', value: `${product.specs.warrantyMonths} мес.` },
  ];

  const handleDownloadSpec = () => {
    const content = [
      `ТЕХНИЧЕСКИЙ ПАСПОРТ — ${product.name}`,
      `Бренд: AIRFAN Industrial Systems (Узбекистан)`,
      `Артикул: ${product.sku}`,
      `Категория: ${product.categoryName}`,
      `Цена с НДС 12%: ${formatUZS(product.priceUzs)}`,
      ``,
      `ОПИСАНИЕ:`,
      product.description,
      ``,
      `ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ:`,
      ...specRows.map((row) => `- ${row.label}: ${row.value}`),
      ``,
      `СЕРТИФИКАЦИЯ: ${product.certifications.join(', ')}`,
      `Контакты отдела продаж: +998 71 200 45 80 | sales@airfan.uz`,
    ].join('\n');

    const safeSku = product.sku.replace(/[^a-zA-Z0-9_-]/g, '-') || 'product';
    downloadTextFile(`${safeSku}-datasheet.txt`, content);
    toast.success('Технический паспорт скачан');
  };

  const handleBuyNow = () => {
    addItem(product, quantity, false);
    navigate('/checkout');
  };

  return (
    <div className="bg-graphite-50 pb-16">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-graphite-200 bg-white">
        <div className="industrial-container py-4">
          <Breadcrumbs
            items={[
              { label: 'Каталог', href: '/catalog' },
              { label: product.categoryName, href: `/catalog?category=${product.categorySlug}` },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      {/* Main Product Section */}
      <section className="industrial-container pt-8">
        <div className="grid gap-8 rounded-2xl border border-graphite-200 bg-white p-5 shadow-sm md:p-8 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-graphite-200 bg-graphite-100">
              <img src={currentImg} alt={product.name} className="h-full w-full object-cover" />
            <div
              className={cn(
                'relative aspect-[4/3] overflow-hidden rounded-xl border border-graphite-200',
                getProductImageFrameClass(currentImg)
              )}
            >
              <img src={currentImg} alt={product.name} className={getProductImageClass(currentImg)} />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                {product.badge && <Badge variant="electricSolid">{product.badge}</Badge>}
                {product.isNew && <Badge variant="default">Новинка</Badge>}
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={cn(
                      'aspect-[4/3] overflow-hidden rounded-lg border-2 bg-graphite-100 transition-all',
                      'aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all',
                      getProductImageFrameClass(imgUrl),
                      currentImg === imgUrl
                        ? 'border-electric-500 ring-2 ring-electric-500/20'
                        : 'border-graphite-200 opacity-75 hover:opacity-100'
                    )}
                  >
                    <img src={imgUrl} alt={`${product.name} вид ${idx + 1}`} className="h-full w-full object-cover" />
                    <img src={imgUrl} alt={`${product.name} вид ${idx + 1}`} className={getProductImageClass(imgUrl)} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Buy Box */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-electric-700">
                {product.sku} · {product.series}
              </span>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-graphite-600">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="font-semibold text-navy-900">{product.rating.toFixed(1)}</span>
                <span>({product.reviewsCount} отзывов)</span>
              </div>
            </div>

            <h1 className="mt-3 font-display text-3xl font-extrabold text-navy-950 md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-graphite-600 md:text-base">
              {product.shortDescription}
            </p>

            {/* Key Quick Specs */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {product.specs.airflowM3h > 0 && (
                <div className="rounded-lg border border-graphite-200 bg-graphite-50 p-3">
                  <Wind className="mb-1 h-4 w-4 text-electric-600" />
                  <div className="font-mono text-[10px] uppercase text-graphite-500">Расход</div>
                  <div className="font-mono text-sm font-bold text-navy-900">
                    {formatNumber(product.specs.airflowM3h)} м³/ч
                  </div>
                </div>
              )}
              {product.specs.pressurePa > 0 && (
                <div className="rounded-lg border border-graphite-200 bg-graphite-50 p-3">
                  <Gauge className="mb-1 h-4 w-4 text-electric-600" />
                  <div className="font-mono text-[10px] uppercase text-graphite-500">Давление</div>
                  <div className="font-mono text-sm font-bold text-navy-900">
                    {formatNumber(product.specs.pressurePa)} Па
                  </div>
                </div>
              )}
              <div className="rounded-lg border border-graphite-200 bg-graphite-50 p-3">
                <Zap className="mb-1 h-4 w-4 text-electric-600" />
                <div className="font-mono text-[10px] uppercase text-graphite-500">Мощность</div>
                <div className="font-mono text-sm font-bold text-navy-900">{product.specs.powerKw} кВт</div>
              </div>
              <div className="rounded-lg border border-graphite-200 bg-graphite-50 p-3">
                <Volume2 className="mb-1 h-4 w-4 text-electric-600" />
                <div className="font-mono text-[10px] uppercase text-graphite-500">Шум</div>
                <div className="font-mono text-sm font-bold text-navy-900">{product.specs.noiseDb} дБА</div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Price & Stock */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                {product.oldPriceUzs && (
                  <div className="price-uzs text-sm text-graphite-400 line-through">
                    {formatUZS(product.oldPriceUzs)}
                  </div>
                )}
                <div className="price-uzs text-3xl font-extrabold text-navy-950 md:text-4xl">
                  {formatUZS(product.priceUzs)}
                </div>
                <div className="mt-1 text-xs text-graphite-500">Цена указана за 1 шт. с учётом НДС 12%</div>
              </div>

              <div
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold',
                  product.inStock
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-amber-200 bg-amber-50 text-amber-800'
                )}
              >
                <span className={cn('h-2 w-2 rounded-full', product.inStock ? 'bg-emerald-500' : 'bg-amber-500')} />
                {product.inStock ? `В наличии в Ташкенте: ${product.stockQty} шт.` : 'Под заказ (5–7 дней)'}
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="inline-flex h-12 items-center rounded-md border border-graphite-300 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Уменьшить количество"
                  className="flex h-full w-11 items-center justify-center text-navy-900 hover:bg-graphite-100"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    setQuantity(Number.isNaN(val) ? 1 : Math.max(1, Math.min(99, val)));
                  }}
                  className="h-full w-12 border-x border-graphite-200 text-center font-mono text-sm font-bold text-navy-950 focus:outline-none"
                  aria-label="Количество"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Увеличить количество"
                  className="flex h-full w-11 items-center justify-center text-navy-900 hover:bg-graphite-100"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                variant="electric"
                size="lg"
                className="h-12 flex-1"
                onClick={() => addItem(product, quantity, true)}
              >
                <ShoppingCart className="h-5 w-5" />
                Добавить в корзину · {formatUZS(product.priceUzs * quantity)}
              </Button>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Button variant="default" size="lg" onClick={handleBuyNow}>
                Купить и оформить заказ
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => openQuoteModal({ sku: product.sku, name: product.name })}
              >
                <FileText className="h-4 w-4 text-electric-600" />
                Запросить КП для юрлица
              </Button>
            </div>

            {/* Trust bullets */}
            <div className="mt-6 grid gap-2.5 rounded-lg border border-graphite-200 bg-graphite-50 p-4 text-xs text-graphite-700 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 shrink-0 text-electric-600" />
                Официальная гарантия {product.specs.warrantyMonths} мес.
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-electric-600" />
                Доставка по Ташкенту и регионам РУз
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-electric-600" />
                Сертификаты: {product.certifications.join(', ')}
              </div>
              <button
                type="button"
                onClick={handleDownloadSpec}
                className="inline-flex items-center gap-2 font-semibold text-electric-700 hover:underline"
              >
                <Download className="h-4 w-4 shrink-0" />
                Скачать тех. паспорт
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Tabs */}
        <div className="mt-8 rounded-2xl border border-graphite-200 bg-white p-5 shadow-sm md:p-8">
          <Tabs defaultValue="specs">
            <TabsList>
              <TabsTrigger value="specs">Технические характеристики</TabsTrigger>
              <TabsTrigger value="description">Описание и применение</TabsTrigger>
              <TabsTrigger value="docs">Документация и гарантия</TabsTrigger>
            </TabsList>

            <TabsContent value="specs">
              <div className="overflow-hidden rounded-lg border border-graphite-200">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-graphite-100">
                    {specRows.map((row, idx) => (
                      <tr key={row.label} className={idx % 2 === 0 ? 'bg-graphite-50/70' : 'bg-white'}>
                        <td className="w-1/2 px-4 py-3 font-medium text-graphite-600 md:px-6">{row.label}</td>
                        <td className="px-4 py-3 font-mono font-semibold text-navy-900 md:px-6">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="description">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <h3 className="font-display text-xl font-bold text-navy-900">Инженерное описание</h3>
                  <p className="text-sm leading-relaxed text-graphite-700 md:text-base">{product.description}</p>
                  <h4 className="pt-2 font-display text-lg font-bold text-navy-900">Ключевые особенности</h4>
                  <ul className="space-y-2.5">
                    {product.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-graphite-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-graphite-200 bg-graphite-50 p-6 lg:col-span-5">
                  <h4 className="font-display text-lg font-bold text-navy-900">Области применения</h4>
                  <ul className="mt-4 space-y-3">
                    {product.applications.map((app) => (
                      <li key={app} className="flex items-center gap-3 text-sm font-medium text-navy-900">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-navy-900 font-mono text-[10px] text-electric-400">
                          ✓
                        </span>
                        {app}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="docs">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-start justify-between gap-4 rounded-xl border border-graphite-200 bg-graphite-50 p-5">
                  <div>
                    <h4 className="font-display text-base font-bold text-navy-900">Технический паспорт изделия</h4>
                    <p className="mt-1 text-xs text-graphite-600">
                      Сводка аэродинамических и электрических характеристик модели {product.sku}.
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleDownloadSpec}>
                    <Download className="h-4 w-4" />
                    Скачать
                  </Button>
                </div>

                <div className="flex items-start justify-between gap-4 rounded-xl border border-graphite-200 bg-graphite-50 p-5">
                  <div>
                    <h4 className="font-display text-base font-bold text-navy-900">Печатная спецификация</h4>
                    <p className="mt-1 text-xs text-graphite-600">
                      Подготовить карточку оборудования к печати или сохранению в PDF.
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => window.print()}>
                    <Printer className="h-4 w-4" />
                    Печать
                  </Button>
                </div>
              </div>
              <div className="mt-6 rounded-xl border border-electric-500/30 bg-electric-50/70 p-5 text-sm text-navy-900">
                <strong>Гарантийные обязательства:</strong> официальная гарантия AIRFAN составляет{' '}
                <strong>{product.specs.warrantyMonths} месяцев</strong> с даты ввода в эксплуатацию или отгрузки со склада. При покупке юридическим лицом предоставляется полный комплект документов: договор, ЭСФ, паспорт и сертификат соответствия.
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <div className="spec-label mb-1 text-electric-600">Рекомендации</div>
                <h2 className="font-display text-2xl font-extrabold text-navy-950 md:text-3xl">
                  Похожие модели и автоматика
                </h2>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/catalog">Весь каталог</Link>
              </Button>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

