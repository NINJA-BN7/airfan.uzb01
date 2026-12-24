import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Image as ImageIcon,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAdminI18n } from '@/admin/context/AdminI18nContext';
import { useAdminStore } from '@/admin/context/AdminStoreContext';
import { downloadCsv } from '@/admin/utils/csv';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { formatNumber, formatUZS } from '@/lib/format';
import type { Product } from '@/types/database';
import { cn } from '@/lib/utils';

const PRESET_IMAGES = [
  { label: 'Осевой', url: '/images/axial-fan.svg' },
  { label: 'Радиальный', url: '/images/centrifugal-fan.svg' },
  { label: 'Канальный', url: '/images/duct-fan.svg' },
  { label: 'Крышный', url: '/images/roof-fan.svg' },
  { label: 'Вытяжка', url: '/images/industrial-hood.svg' },
  { label: 'Автоматика', url: '/images/automation-panel.svg' },
  { label: 'Вентилятор 1380', url: '/images/airfan/cat-fan-1380.png' },
  { label: 'Вентилятор 1120', url: '/images/airfan/fan-1120.png' },
  { label: 'Вентилятор 600', url: '/images/airfan/fan-600.png' },
  { label: 'Агрегат 800', url: '/images/airfan/heater-800.png' },
  { label: 'Агрегат 510', url: '/images/airfan/cat-heater-510.png' },
  { label: 'AURA Smart', url: '/images/airfan/aura-smart-air.png' },
  { label: 'Гофро-панель 1', url: '/images/airfan/cat-cooling-pad-1.png' },
  { label: 'Гофро-панель 2', url: '/images/airfan/cooling-pad-2.png' },
  { label: 'Био-охлад. 1', url: '/images/airfan/cat-bio-cooler-1.png' },
  { label: 'Био-охлад. 2', url: '/images/airfan/bio-cooler-2.png' },
];

const productFormSchema = z.object({
  imageUrl: z.string().trim().min(1, 'Укажите URL или загрузите фото'),
  name: z.string().trim().min(2, 'Укажите название товара'),
  sku: z.string().trim().min(2, 'Укажите артикул'),
  categorySlug: z.string().trim().min(1, 'Выберите категорию'),
  priceUzs: z.number({ message: 'Введите корректную цену' }).min(1000, 'Минимум 1 000 сум'),
  powerKw: z.number({ message: 'Введите мощность' }).min(0, 'Мощность не может быть отрицательной'),
  airflowM3h: z.number({ message: 'Введите расход воздуха' }).min(0, 'Расход не может быть отрицательным'),
  voltage: z.enum(['220V', '380V']),
  noiseDb: z.number({ message: 'Введите уровень шума' }).min(0, 'Минимум 0 дБ').max(150, 'Максимум 150 дБ'),
  inStock: z.boolean(),
  stockQty: z.number({ message: 'Введите остаток' }).min(0, 'Минимум 0 шт.'),
  description: z.string().trim().min(10, 'Добавьте описание (минимум 10 символов)'),
});

type ProductFormValues = z.infer<typeof productFormSchema>;

const PAGE_SIZE = 6;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9а-яё\s-]/gi, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function AdminProductsPage() {
  const { t } = useAdminI18n();
  const { products, categories, addProduct, updateProduct, deleteProduct } = useAdminStore();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [voltageFilter, setVoltageFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc' | 'name' | 'airflow_desc'>('newest');
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      imageUrl: '/images/axial-fan.svg',
      imageUrl: '/images/airfan/cat-fan-1380.png',
      name: '',
      sku: '',
      categorySlug: 'axial',
      priceUzs: 2500000,
      powerKw: 0.75,
      airflowM3h: 4500,
      categorySlug: 'fans',
      priceUzs: 4850000,
      powerKw: 1.1,
      airflowM3h: 44000,
      voltage: '380V',
      noiseDb: 58,
      noiseDb: 68,
      inStock: true,
      stockQty: 10,
      description: '',
    },
  });

  const watchedImageUrl = watch('imageUrl');
  const watchedCategory = watch('categorySlug');
  const watchedVoltage = watch('voltage');
  const watchedInStock = watch('inStock');

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (categoryFilter !== 'all' && p.categorySlug !== categoryFilter) return false;
      if (voltageFilter !== 'all') {
        const hasV = p.specs.voltageV.includes(voltageFilter.replace('V', ''));
        if (!hasV) return false;
      }
      if (stockFilter === 'in' && !p.inStock) return false;
      if (stockFilter === 'out' && p.inStock) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.categoryName} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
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
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        break;
      case 'airflow_desc':
        sorted.sort((a, b) => b.specs.airflowM3h - a.specs.airflowM3h);
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }
    return sorted;
  }, [products, search, categoryFilter, voltageFilter, stockFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filteredProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const openAddModal = () => {
    setEditingProduct(null);
    reset({
      imageUrl: '/images/axial-fan.svg',
      imageUrl: '/images/airfan/cat-fan-1380.png',
      name: '',
      sku: `AF-${Math.floor(100 + Math.random() * 900)}`,
      categorySlug: 'axial',
      priceUzs: 2500000,
      categorySlug: 'fans',
      priceUzs: 3650000,
      powerKw: 0.75,
      airflowM3h: 4500,
      airflowM3h: 32000,
      voltage: '380V',
      noiseDb: 58,
      noiseDb: 64,
      inStock: true,
      stockQty: 10,
      description: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    reset({
      imageUrl: product.imageUrl,
      name: product.name,
      sku: product.sku,
      categorySlug: product.categorySlug,
      priceUzs: product.priceUzs,
      powerKw: product.specs.powerKw,
      airflowM3h: product.specs.airflowM3h,
      voltage: product.specs.voltageV.includes('220') ? '220V' : '380V',
      noiseDb: product.specs.noiseDb,
      inStock: product.inStock,
      stockQty: product.stockQty,
      description: product.description,
    });
    setModalOpen(true);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Максимальный размер изображения — 2 МБ');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setValue('imageUrl', reader.result, { shouldValidate: true });
        toast.success('Изображение загружено');
      }
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (values: ProductFormValues) => {
    const catObj = categories.find((c) => c.slug === values.categorySlug);
    const categoryName = catObj?.name ?? values.categorySlug;
    const voltageFormatted = values.voltage === '220V' ? '220 В / 1~' : '380 В / 3~';

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: values.name,
        sku: values.sku,
        categorySlug: values.categorySlug,
        categoryName,
        priceUzs: values.priceUzs,
        inStock: values.inStock,
        stockQty: values.inStock ? Math.max(1, values.stockQty) : 0,
        description: values.description,
        shortDescription: values.description.slice(0, 120),
        imageUrl: values.imageUrl,
        gallery: [values.imageUrl, ...editingProduct.gallery.filter((g) => g !== values.imageUrl).slice(0, 2)],
        specs: {
          ...editingProduct.specs,
          powerKw: values.powerKw,
          airflowM3h: values.airflowM3h,
          voltageV: voltageFormatted,
          noiseDb: values.noiseDb,
        },
      });
      toast.success(`Товар «${values.name}» обновлён`);
    } else {
      addProduct({
        sku: values.sku,
        slug: `${slugify(values.name)}-${Date.now().toString().slice(-4)}`,
        name: values.name,
        series: `${values.categorySlug.toUpperCase()} Series`,
        categorySlug: values.categorySlug,
        categoryName,
        shortDescription: values.description.slice(0, 120),
        description: values.description,
        applications: ['Коммерческая вентиляция', 'Промышленные объекты'],
        features: ['Защита от перегрева', 'Гарантия AIRFAN 24 месяца'],
        priceUzs: values.priceUzs,
        inStock: values.inStock,
        stockQty: values.inStock ? Math.max(1, values.stockQty) : 0,
        isFeatured: false,
        isNew: true,
        badge: 'Новинка',
        rating: 5.0,
        reviewsCount: 0,
        imageUrl: values.imageUrl,
        gallery: [values.imageUrl],
        specs: {
          airflowM3h: values.airflowM3h,
          pressurePa: 250,
          powerKw: values.powerKw,
          voltageV: voltageFormatted,
          speedRpm: 1450,
          noiseDb: values.noiseDb,
          protectionClass: 'IP54',
          tempRangeC: '-25…+55 °C',
          weightKg: 12,
          dimensionsMm: '500 × 500 × 300 мм',
          housingMaterial: 'Сталь с порошковым покрытием',
          impellerMaterial: 'Алюминиевый сплав',
          motorClass: 'Класс F / IE2',
          frequencyHz: '50 Гц',
          warrantyMonths: 24,
        },
        certifications: ['ISO 9001:2015', 'CE'],
      });
      toast.success(`Товар «${values.name}» добавлен в каталог`);
    }

    setModalOpen(false);
  };

  const confirmDelete = () => {
    if (!deletingProduct) return;
    deleteProduct(deletingProduct.id);
    toast.info(`Товар «${deletingProduct.name}» удалён`);
    setDeletingProduct(null);
  };

  const handleExportCsv = () => {
    downloadCsv(
      `airfan-products-${new Date().toISOString().slice(0, 10)}.csv`,
      ['Артикул', 'Название', 'Категория', 'Цена (UZS)', 'Мощность (кВт)', 'Расход (м³/ч)', 'Напряжение', 'Шум (дБ)', 'Наличие', 'Остаток'],
      filteredProducts.map((p) => [
        p.sku,
        p.name,
        p.categoryName,
        p.priceUzs,
        p.specs.powerKw,
        p.specs.airflowM3h,
        p.specs.voltageV,
        p.specs.noiseDb,
        p.inStock ? 'Да' : 'Нет',
        p.stockQty,
      ])
    );
    toast.success('Каталог экспортирован в CSV');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950 dark:text-white md:text-3xl">
            {t.products.title}
          </h1>
          <p className="mt-1 text-sm text-graphite-500 dark:text-slate-400">{t.products.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleExportCsv} className="dark:border-white/15 dark:bg-navy-900 dark:text-white">
            <Download className="h-4 w-4" />
            {t.common.exportCsv}
          </Button>
          <Button variant="electric" size="sm" onClick={openAddModal}>
            <Plus className="h-4 w-4" />
            {t.products.addBtn}
          </Button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="grid gap-3 rounded-xl border border-graphite-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-navy-900 md:grid-cols-2 xl:grid-cols-5">
        <div className="relative xl:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Поиск по названию, SKU, категории..."
            className="pl-9 dark:border-white/15 dark:bg-navy-950 dark:text-white"
          />
        </div>

        <Select
          value={categoryFilter}
          onValueChange={(v) => {
            setCategoryFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
            <SelectValue placeholder={t.products.allCategories} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t.products.allCategories}</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.slug} value={cat.slug}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={voltageFilter}
          onValueChange={(v) => {
            setVoltageFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
            <SelectValue placeholder={t.products.allVoltages} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t.products.allVoltages}</SelectItem>
            <SelectItem value="220V">220V</SelectItem>
            <SelectItem value="380V">380V</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex gap-2">
          <Select
            value={stockFilter}
            onValueChange={(v) => {
              setStockFilter(v);
              setPage(1);
            }}
          >
            <SelectTrigger className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.products.allStock}</SelectItem>
              <SelectItem value="in">{t.products.inStockOnly}</SelectItem>
              <SelectItem value="out">{t.products.outOfStockOnly}</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
            <SelectTrigger className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Сначала новые</SelectItem>
              <SelectItem value="price_asc">Цена ↑</SelectItem>
              <SelectItem value="price_desc">Цена ↓</SelectItem>
              <SelectItem value="airflow_desc">Расход ↓</SelectItem>
              <SelectItem value="name">По имени А–Я</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Products Table */}
      <div className="overflow-hidden rounded-xl border border-graphite-200 bg-white shadow-sm dark:border-white/10 dark:bg-navy-900">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-100 bg-graphite-50 text-left font-mono text-[10px] uppercase tracking-wider text-graphite-500 dark:border-white/10 dark:bg-navy-950/60 dark:text-slate-400">
                <th className="px-5 py-3.5">Товар</th>
                <th className="px-4 py-3.5">Категория</th>
                <th className="px-4 py-3.5">Характеристики</th>
                <th className="px-4 py-3.5 text-right">Цена UZS</th>
                <th className="px-4 py-3.5">Наличие</th>
                <th className="px-5 py-3.5 text-right">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite-100 dark:divide-white/5">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-graphite-500 dark:text-slate-400">
                    Товары не найдены. Измените фильтры или добавьте новую позицию.
                  </td>
                </tr>
              ) : (
                paginated.map((product) => (
                  <tr
                    key={product.id}
                    className="transition-colors hover:bg-graphite-50/70 dark:hover:bg-white/5"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-12 w-14 shrink-0 rounded-lg border border-graphite-200 bg-graphite-100 object-cover dark:border-white/10"
                        />
                        <div className="min-w-0">
                          <div className="font-bold text-navy-950 dark:text-white">{product.name}</div>
                          <div className="font-mono text-[11px] text-graphite-500 dark:text-slate-400">
                            {product.sku}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-graphite-700 dark:text-slate-300">
                      {product.categoryName}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                        <span className="rounded bg-graphite-100 px-2 py-0.5 text-navy-900 dark:bg-navy-950 dark:text-slate-200">
                          {product.specs.powerKw} кВт
                        </span>
                        <span className="rounded bg-graphite-100 px-2 py-0.5 text-navy-900 dark:bg-navy-950 dark:text-slate-200">
                          {formatNumber(product.specs.airflowM3h)} м³/ч
                        </span>
                        <span className="rounded bg-graphite-100 px-2 py-0.5 text-navy-900 dark:bg-navy-950 dark:text-slate-200">
                          {product.specs.voltageV.includes('220') ? '220V' : '380V'}
                        </span>
                        <span className="rounded bg-graphite-100 px-2 py-0.5 text-navy-900 dark:bg-navy-950 dark:text-slate-200">
                          {product.specs.noiseDb} дБ
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono text-sm font-bold text-navy-950 dark:text-electric-400">
                      {formatUZS(product.priceUzs)}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
                          product.inStock
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300'
                            : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300'
                        )}
                      >
                        {product.inStock ? `${t.dashboard.inStock} (${product.stockQty})` : t.dashboard.outOfStock}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 dark:text-slate-300 dark:hover:bg-white/10"
                          onClick={() => openEditModal(product)}
                          aria-label={`Редактировать ${product.name}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-500/15"
                          onClick={() => setDeletingProduct(product)}
                          aria-label={`Удалить ${product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-graphite-100 px-5 py-3.5 text-xs text-graphite-500 dark:border-white/10 dark:text-slate-400 sm:flex-row">
          <div>
            {t.products.showing} {paginated.length} из {filteredProducts.length}
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 dark:border-white/15 dark:bg-navy-950"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
              <button
                key={pNum}
                type="button"
                onClick={() => setPage(pNum)}
                className={cn(
                  'h-8 min-w-[32px] rounded-md px-2 font-mono text-xs font-bold transition-colors',
                  pNum === currentPage
                    ? 'bg-navy-900 text-white dark:bg-electric-500 dark:text-navy-950'
                    : 'border border-graphite-200 bg-white text-graphite-600 hover:bg-graphite-100 dark:border-white/15 dark:bg-navy-950 dark:text-slate-300'
                )}
              >
                {pNum}
              </button>
            ))}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 dark:border-white/15 dark:bg-navy-950"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto dark:border-white/15 dark:bg-navy-900 dark:text-white">
          <DialogHeader>
            <DialogTitle className="dark:text-white">
              {editingProduct ? t.products.editTitle : t.products.addTitle}
            </DialogTitle>
            <DialogDescription className="dark:text-slate-400">
              Изменения сохраняются и сразу отражаются в публичном каталоге AIRFAN.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Image preview + upload */}
            <div className="grid gap-4 rounded-xl border border-graphite-200 bg-graphite-50 p-4 dark:border-white/10 dark:bg-navy-950 sm:grid-cols-[160px_1fr]">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-graphite-200 bg-white dark:border-white/10 dark:bg-navy-900">
                {watchedImageUrl ? (
                  <img src={watchedImageUrl} alt="Preview" className="h-full w-full object-cover" />
                ) : (
                  <ImageIcon className="h-8 w-8 text-graphite-300" />
                )}
              </div>
              <div className="space-y-2.5">
                <Label className="dark:text-slate-200">Фотография товара</Label>
                <div className="flex gap-2">
                  <Input
                    {...register('imageUrl')}
                    placeholder="/images/axial-fan.svg или https://..."
                    className="dark:border-white/15 dark:bg-navy-900 dark:text-white"
                  />
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="shrink-0 dark:border-white/15 dark:bg-navy-900 dark:text-white"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-4 w-4" />
                    Файл
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setValue('imageUrl', preset.url, { shouldValidate: true })}
                      className={cn(
                        'rounded border px-2 py-0.5 text-[11px] font-medium transition-colors',
                        watchedImageUrl === preset.url
                          ? 'border-electric-500 bg-electric-500/15 text-electric-700 dark:text-electric-300'
                          : 'border-graphite-200 bg-white text-graphite-600 hover:border-graphite-400 dark:border-white/10 dark:bg-navy-900 dark:text-slate-300'
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                {errors.imageUrl && <p className="text-xs text-red-500">{errors.imageUrl.message}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="dark:text-slate-200">Название *</Label>
                <Input {...register('name')} placeholder="AIRFAN AX-500 Pro" className="dark:border-white/15 dark:bg-navy-950 dark:text-white" />
                {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label className="dark:text-slate-200">Артикул (SKU) *</Label>
                <Input {...register('sku')} placeholder="AF-AX-500-4D" className="font-mono dark:border-white/15 dark:bg-navy-950 dark:text-white" />
                {errors.sku && <p className="text-xs text-red-500">{errors.sku.message}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="dark:text-slate-200">Категория *</Label>
                <Select value={watchedCategory} onValueChange={(v) => setValue('categorySlug', v)}>
                  <SelectTrigger className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="dark:text-slate-200">Цена (UZS) *</Label>
                <Input
                  type="number"
                  step={1000}
                  {...register('priceUzs', { valueAsNumber: true })}
                  className="font-mono dark:border-white/15 dark:bg-navy-950 dark:text-white"
                />
                {errors.priceUzs && <p className="text-xs text-red-500">{errors.priceUzs.message}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <div className="space-y-1.5">
                <Label className="dark:text-slate-200">Мощность, кВт</Label>
                <Input
                  type="number"
                  step={0.01}
                  {...register('powerKw', { valueAsNumber: true })}
                  className="font-mono dark:border-white/15 dark:bg-navy-950 dark:text-white"
                />
                {errors.powerKw && <p className="text-xs text-red-500">{errors.powerKw.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label className="dark:text-slate-200">Расход, м³/ч</Label>
                <Input
                  type="number"
                  step={10}
                  {...register('airflowM3h', { valueAsNumber: true })}
                  className="font-mono dark:border-white/15 dark:bg-navy-950 dark:text-white"
                />
                {errors.airflowM3h && <p className="text-xs text-red-500">{errors.airflowM3h.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label className="dark:text-slate-200">Напряжение</Label>
                <Select value={watchedVoltage} onValueChange={(v) => setValue('voltage', v as '220V' | '380V')}>
                  <SelectTrigger className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="220V">220V</SelectItem>
                    <SelectItem value="380V">380V</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="dark:text-slate-200">Шум, дБ</Label>
                <Input
                  type="number"
                  {...register('noiseDb', { valueAsNumber: true })}
                  className="font-mono dark:border-white/15 dark:bg-navy-950 dark:text-white"
                />
                {errors.noiseDb && <p className="text-xs text-red-500">{errors.noiseDb.message}</p>}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 rounded-lg border border-graphite-200 bg-graphite-50 px-4 py-3 dark:border-white/10 dark:bg-navy-950">
              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium dark:text-slate-200">
                <Checkbox
                  checked={watchedInStock}
                  onCheckedChange={(checked) => setValue('inStock', Boolean(checked))}
                />
                В наличии на складе
              </label>

              <div className="flex items-center gap-2">
                <Label className="text-xs dark:text-slate-400">Остаток (шт.):</Label>
                <Input
                  type="number"
                  min={0}
                  disabled={!watchedInStock}
                  {...register('stockQty', { valueAsNumber: true })}
                  className="h-8 w-24 font-mono dark:border-white/15 dark:bg-navy-900 dark:text-white"
                />
              </div>
              {errors.stockQty && <p className="text-xs text-red-500">{errors.stockQty.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label className="dark:text-slate-200">Описание *</Label>
              <Textarea
                rows={3}
                {...register('description')}
                placeholder="Подробное описание назначения, корпуса и преимуществ модели..."
                className="dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
              {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setModalOpen(false)} className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
                {t.common.cancel}
              </Button>
              <Button type="submit" variant="electric">
                {t.common.save}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={Boolean(deletingProduct)} onOpenChange={(open) => !open && setDeletingProduct(null)}>
        <DialogContent className="max-w-md dark:border-white/15 dark:bg-navy-900 dark:text-white">
          <DialogHeader>
            <DialogTitle className="dark:text-white">{t.products.deleteConfirmTitle}</DialogTitle>
            <DialogDescription className="dark:text-slate-400">
              {deletingProduct?.name} ({deletingProduct?.sku}). {t.products.deleteConfirmDesc}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingProduct(null)} className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
              {t.common.cancel}
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              {t.common.delete}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

