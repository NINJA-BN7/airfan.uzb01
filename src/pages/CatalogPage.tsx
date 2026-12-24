import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Filter,
  Grid3X3,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { SEED_CATEGORIES, SEED_PRODUCTS } from '@/data/catalog';
import { formatNumber, pluralizeRu } from '@/lib/format';
import { fetchCategories, fetchProducts } from '@/services/catalogService';
import type { Category, Product } from '@/types/database';
import type { SortOption } from '@/types/store';
import { cn } from '@/lib/utils';

const PROTECTION_CLASSES = ['all', 'IP44', 'IP54', 'IP55'];
const PROTECTION_CLASSES = ['all', 'IP54', 'IP55', 'IP65'];

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const selectedCategory = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('search') || '';
  const sortBy = (searchParams.get('sort') as SortOption) || 'popular';
  const inStockOnly = searchParams.get('inStock') === '1';
  const featuredOnly = searchParams.get('featured') === '1';
  const protectionClass = searchParams.get('ip') || 'all';
  const maxPower = Number(searchParams.get('maxPower') || 15);
  const minAirflow = Number(searchParams.get('minAirflow') || 0);

  const [searchInput, setSearchInput] = useState(searchQuery);

  useEffect(() => {
    setSearchInput(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    let active = true;
    const load = () => {
      Promise.all([fetchCategories(), fetchProducts()]).then(([cats, prods]) => {
        if (!active) return;
        setCategories(cats);
        setProducts(prods);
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
  }, []);

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === '') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    updateParam('search', value.trim() || null);
  };

  const resetAllFilters = () => {
    setSearchInput('');
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (selectedCategory !== 'all' && product.categorySlug !== selectedCategory) return false;
      if (inStockOnly && !product.inStock) return false;
      if (featuredOnly && !product.isFeatured) return false;
      if (protectionClass !== 'all' && product.specs.protectionClass !== protectionClass) return false;
      if (product.specs.powerKw > maxPower) return false;
      if (minAirflow > 0 && product.specs.airflowM3h < minAirflow) return false;

      if (q) {
        const haystack = [
          product.name,
          product.sku,
          product.series,
          product.categoryName,
          product.shortDescription,
          product.description,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price_asc':
        sorted.sort((a, b) => a.priceUzs - b.priceUzs);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.priceUzs - a.priceUzs);
        break;
      case 'airflow_desc':
        sorted.sort((a, b) => b.specs.airflowM3h - a.specs.airflowM3h);
        break;
      case 'power_asc':
        sorted.sort((a, b) => a.specs.powerKw - b.specs.powerKw);
        break;
      case 'popular':
      default:
        sorted.sort((a, b) => {
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return b.reviewsCount - a.reviewsCount;
        });
        break;
    }

    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy, inStockOnly, featuredOnly, protectionClass, maxPower, minAirflow]);

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    Boolean(searchQuery) ||
    inStockOnly ||
    featuredOnly ||
    protectionClass !== 'all' ||
    maxPower < 15 ||
    minAirflow > 0;

  const filterPanelContent = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-graphite-500">
          Категории
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => updateParam('category', null)}
            className={cn(
              'flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition-colors',
              selectedCategory === 'all'
                ? 'bg-navy-900 text-white'
                : 'text-graphite-700 hover:bg-graphite-100'
            )}
          >
            <span>Все категории</span>
            <span className={cn('font-mono text-xs', selectedCategory === 'all' ? 'text-electric-400' : 'text-graphite-400')}>
              {products.length}
            </span>
          </button>

          {categories.map((cat) => {
            const count = products.filter((p) => p.categorySlug === cat.slug).length;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateParam('category', cat.slug)}
                className={cn(
                  'flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition-colors',
                  active ? 'bg-navy-900 text-white' : 'text-graphite-700 hover:bg-graphite-100'
                )}
              >
                <span className="truncate pr-2">{cat.name}</span>
                <span className={cn('font-mono text-xs', active ? 'text-electric-400' : 'text-graphite-400')}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Availability Checkboxes */}
      <div className="space-y-3">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-graphite-500">
          Наличие и статус
        </h3>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-navy-900">
          <Checkbox
            checked={inStockOnly}
            onCheckedChange={(checked) => updateParam('inStock', checked ? '1' : null)}
          />
          Только в наличии на складе
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-navy-900">
          <Checkbox
            checked={featuredOnly}
            onCheckedChange={(checked) => updateParam('featured', checked ? '1' : null)}
          />
          Хиты и рекомендации B2B
        </label>
      </div>

      <Separator />

      {/* Protection Class */}
      <div>
        <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-graphite-500">
          Класс защиты корпуса
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {PROTECTION_CLASSES.map((cls) => {
            const active = protectionClass === cls;
            return (
              <button
                key={cls}
                type="button"
                onClick={() => updateParam('ip', cls === 'all' ? null : cls)}
                className={cn(
                  'rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition-colors',
                  active
                    ? 'border-electric-500 bg-electric-500/15 text-navy-950'
                    : 'border-graphite-200 bg-white text-graphite-700 hover:border-graphite-400'
                )}
              >
                {cls === 'all' ? 'Любой' : cls}
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Min Airflow Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-graphite-500">
            Мин. расход
          </Label>
          <span className="font-mono text-xs font-semibold text-navy-900">
            {minAirflow > 0 ? `от ${formatNumber(minAirflow)} м³/ч` : 'Любой'}
          </span>
        </div>
        <Slider
          value={[minAirflow]}
          min={0}
          max={16000}
          step={500}
          max={44000}
          step={1000}
          onValueChange={([val]) => updateParam('minAirflow', val > 0 ? String(val) : null)}
        />
      </div>

      {/* Max Power Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-graphite-500">
            Макс. мощность
          </Label>
          <span className="font-mono text-xs font-semibold text-navy-900">до {maxPower} кВт</span>
        </div>
        <Slider
          value={[maxPower]}
          min={0.5}
          max={15}
          step={0.5}
          onValueChange={([val]) => updateParam('maxPower', val < 15 ? String(val) : null)}
        />
      </div>

      {hasActiveFilters && (
        <Button variant="outline" size="sm" className="w-full" onClick={resetAllFilters}>
          <RotateCcw className="h-3.5 w-3.5" />
          Сбросить все фильтры
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-graphite-50 pb-16">
      <PageHero
        eyebrow="Каталог оборудования"
        title={activeCategoryObj ? activeCategoryObj.name : 'Каталог промышленных вентиляторов'}
        description={
          activeCategoryObj
            ? activeCategoryObj.shortDescription
            : 'Подберите осевые, радиальные, канальные, крышные вентиляторы и автоматику по производительности, давлению и мощности.'
        }
        breadcrumbs={[
          { label: 'Каталог', href: selectedCategory !== 'all' ? '/catalog' : undefined },
          ...(activeCategoryObj ? [{ label: activeCategoryObj.name }] : []),
        ]}
      >
        <div className="rounded-lg border border-white/15 bg-navy-950/60 px-4 py-3 text-right backdrop-blur-sm">
          <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
            Найдено моделей
          </div>
          <div className="font-mono text-2xl font-bold text-electric-400">{filteredProducts.length}</div>
        </div>
      </PageHero>

      <div className="industrial-container pt-8">
        <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block">
            <div className="sticky top-[132px] rounded-xl border border-graphite-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center gap-2 font-display text-base font-bold text-navy-900">
                <SlidersHorizontal className="h-4 w-4 text-electric-600" />
                Фильтры подбора
              </div>
              {filterPanelContent}
            </div>
          </aside>

          {/* Main Content */}
          <div>
            {/* Toolbar */}
            <div className="mb-5 flex flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
                <Input
                  value={searchInput}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Поиск по названию, артикулу, серии..."
                  className="pl-9 pr-9"
                />
                {searchInput && (
                  <button
                    type="button"
                    aria-label="Очистить поиск"
                    onClick={() => handleSearchChange('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-graphite-400 hover:text-navy-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="default"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden"
                >
                  <Filter className="h-4 w-4" />
                  Фильтры
                </Button>

                <Select value={sortBy} onValueChange={(value) => updateParam('sort', value)}>
                  <SelectTrigger className="w-[210px]">
                    <SelectValue placeholder="Сортировка" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">По популярности</SelectItem>
                    <SelectItem value="price_asc">Сначала дешевле</SelectItem>
                    <SelectItem value="price_desc">Сначала дороже</SelectItem>
                    <SelectItem value="airflow_desc">По расходу (макс.)</SelectItem>
                    <SelectItem value="power_asc">По мощности (мин.)</SelectItem>
                  </SelectContent>
                </Select>

                <div className="hidden items-center rounded-md border border-graphite-200 p-0.5 sm:flex">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Сетка"
                    className={cn(
                      'rounded p-1.5 transition-colors',
                      viewMode === 'grid' ? 'bg-navy-900 text-white' : 'text-graphite-500 hover:text-navy-900'
                    )}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="Список"
                    className={cn(
                      'rounded p-1.5 transition-colors',
                      viewMode === 'list' ? 'bg-navy-900 text-white' : 'text-graphite-500 hover:text-navy-900'
                    )}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {activeCategoryObj && (
                  <Badge variant="electric" className="gap-1.5 py-1 pl-2.5 pr-1.5 normal-case">
                    Категория: {activeCategoryObj.name}
                    <button type="button" onClick={() => updateParam('category', null)} aria-label="Убрать категорию">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </Badge>
                )}
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1.5 py-1 pl-2.5 pr-1.5 normal-case">
                    Поиск: «{searchQuery}»
                    <button type="button" onClick={() => handleSearchChange('')} aria-label="Убрать поиск">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </Badge>
                )}
                {inStockOnly && (
                  <Badge variant="success" className="gap-1.5 py-1 pl-2.5 pr-1.5 normal-case">
                    Только в наличии
                    <button type="button" onClick={() => updateParam('inStock', null)} aria-label="Убрать фильтр">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </Badge>
                )}
                {featuredOnly && (
                  <Badge variant="secondary" className="gap-1.5 py-1 pl-2.5 pr-1.5 normal-case">
                    Хиты B2B
                    <button type="button" onClick={() => updateParam('featured', null)} aria-label="Убрать фильтр">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </Badge>
                )}
                {protectionClass !== 'all' && (
                  <Badge variant="secondary" className="gap-1.5 py-1 pl-2.5 pr-1.5">
                    {protectionClass}
                    <button type="button" onClick={() => updateParam('ip', null)} aria-label="Убрать класс защиты">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </Badge>
                )}
                {minAirflow > 0 && (
                  <Badge variant="secondary" className="gap-1.5 py-1 pl-2.5 pr-1.5 normal-case">
                    От {formatNumber(minAirflow)} м³/ч
                    <button type="button" onClick={() => updateParam('minAirflow', null)} aria-label="Убрать расход">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </Badge>
                )}
                {maxPower < 15 && (
                  <Badge variant="secondary" className="gap-1.5 py-1 pl-2.5 pr-1.5 normal-case">
                    До {maxPower} кВт
                    <button type="button" onClick={() => updateParam('maxPower', null)} aria-label="Убрать мощность">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </Badge>
                )}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-semibold text-electric-700 hover:underline"
                >
                  Сбросить всё
                </button>
              </div>
            )}

            {/* Results Counter */}
            <div className="mb-4 text-xs font-medium text-graphite-500">
              Показано {filteredProducts.length}{' '}
              {pluralizeRu(filteredProducts.length, 'модель', 'модели', 'моделей')}
            </div>

            {/* Product Grid / List */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-xl border border-graphite-200 bg-white px-6 py-16 text-center">
                <Search className="mx-auto mb-3 h-10 w-10 text-graphite-300" />
                <h3 className="font-display text-xl font-bold text-navy-900">По вашему запросу ничего не найдено</h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-graphite-500">
                  Попробуйте смягчить параметры производительности, мощности или сбросить фильтры.
                </p>
                <Button variant="electric" className="mt-6" onClick={resetAllFilters}>
                  <RotateCcw className="h-4 w-4" />
                  Сбросить фильтры
                </Button>
              </div>
            ) : (
              <div
                className={cn(
                  viewMode === 'grid'
                    ? 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3'
                    : 'flex flex-col gap-4'
                )}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} viewMode={viewMode} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
        <SheetContent side="left" className="overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-electric-600" />
              Фильтры каталога
            </SheetTitle>
          </SheetHeader>
          {filterPanelContent}
          <Button variant="electric" className="mt-6 w-full" onClick={() => setMobileFilterOpen(false)}>
            Показать ({filteredProducts.length})
          </Button>
        </SheetContent>
      </Sheet>
    </div>
  );
}

