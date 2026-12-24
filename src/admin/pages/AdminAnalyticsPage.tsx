import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Building2, CheckCircle2, Download, Layers, Receipt } from 'lucide-react';
import { toast } from 'sonner';
import { useAdminI18n } from '@/admin/context/AdminI18nContext';
import { useAdminStore } from '@/admin/context/AdminStoreContext';
import { useAdminTheme } from '@/admin/context/AdminThemeContext';
import { normalizeOrderStatus } from '@/admin/data/demoData';
import { downloadCsv } from '@/admin/utils/csv';
import { Button } from '@/components/ui/button';
import { formatUZS } from '@/lib/format';

export function AdminAnalyticsPage() {
  const { t } = useAdminI18n();
  const { isDark } = useAdminTheme();
  const { products, orders, inquiries, categories } = useAdminStore();

  const nonCancelled = useMemo(
    () => orders.filter((o) => normalizeOrderStatus(o.status) !== 'cancelled'),
    [orders]
  );

  const avgCheck = useMemo(() => {
    if (nonCancelled.length === 0) return 0;
    return Math.round(nonCancelled.reduce((s, o) => s + o.totalUzs, 0) / nonCancelled.length);
  }, [nonCancelled]);

  const deliveryRate = useMemo(() => {
    if (orders.length === 0) return 0;
    const delivered = orders.filter((o) => normalizeOrderStatus(o.status) === 'delivered').length;
    return Math.round((delivered / orders.length) * 100);
  }, [orders]);

  const inventoryValue = useMemo(
    () => products.reduce((s, p) => s + p.priceUzs * Math.max(0, p.stockQty), 0),
    [products]
  );

  const b2bShare = useMemo(() => {
    if (orders.length === 0) return 0;
    const b2b = orders.filter((o) => o.customerType === 'business').length;
    return Math.round((b2b / orders.length) * 100);
  }, [orders]);

  const revenueByCategory = useMemo(() => {
    const prodCategory = new Map<string, string>();
    for (const p of products) {
      prodCategory.set(p.id, p.categorySlug);
    }
    const revMap = new Map<string, number>();
    for (const ord of nonCancelled) {
      for (const item of ord.items) {
        const slug = prodCategory.get(item.productId) ?? 'other';
        revMap.set(slug, (revMap.get(slug) ?? 0) + item.lineTotalUzs);
      }
    }
    return categories.map((cat) => ({
      name: cat.name.split(' ')[0],
      fullName: cat.name,
      revenueM: Number(((revMap.get(cat.slug) ?? 0) / 1_000_000).toFixed(2)),
    }));
  }, [products, nonCancelled, categories]);

  const monthlyTrend = useMemo(() => {
    return [
      { month: 'Июл', orders: 11, inquiries: 18 },
      { month: 'Авг', orders: 14, inquiries: 22 },
      { month: 'Сен', orders: 16, inquiries: 25 },
      { month: 'Окт', orders: 19, inquiries: 29 },
      { month: 'Ноя', orders: 22, inquiries: 34 },
      { month: 'Дек', orders: orders.length + 14, inquiries: inquiries.length + 21 },
    ];
  }, [orders.length, inquiries.length]);

  const topProducts = useMemo(() => {
    const agg = new Map<string, { name: string; sku: string; qty: number; revenue: number }>();
    for (const ord of nonCancelled) {
      for (const item of ord.items) {
        const cur = agg.get(item.productId) ?? { name: item.name, sku: item.sku, qty: 0, revenue: 0 };
        agg.set(item.productId, {
          ...cur,
          qty: cur.qty + item.quantity,
          revenue: cur.revenue + item.lineTotalUzs,
        });
      }
    }
    return [...agg.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  }, [nonCancelled]);

  const handleExport = () => {
    downloadCsv(
      `airfan-analytics-${new Date().toISOString().slice(0, 10)}.csv`,
      ['Артикул', 'Товар', 'Продано (шт.)', 'Выручка (UZS)'],
      topProducts.map((p) => [p.sku, p.name, p.qty, p.revenue])
    );
    toast.success('Отчёт аналитики экспортирован в CSV');
  };

  const axisColor = isDark ? '#94A3B8' : '#64748B';
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : '#E2E8F0';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0B1426' : '#FFFFFF',
    border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid #E2E8F0',
    borderRadius: '10px',
    color: isDark ? '#F8FAFC' : '#060D1A',
    fontSize: '12px',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950 dark:text-white md:text-3xl">
            {t.analytics.title}
          </h1>
          <p className="mt-1 text-sm text-graphite-500 dark:text-slate-400">{t.analytics.subtitle}</p>
        </div>

        <Button variant="electric" size="sm" onClick={handleExport}>
          <Download className="h-4 w-4" />
          {t.common.exportCsv}
        </Button>
      </div>

      {/* Extra KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: t.analytics.avgCheck, value: formatUZS(avgCheck), icon: Receipt },
          { label: t.analytics.deliveryRate, value: `${deliveryRate}%`, icon: CheckCircle2 },
          { label: t.analytics.inventoryValue, value: formatUZS(inventoryValue), icon: Layers },
          { label: t.analytics.b2bShare, value: `${b2bShare}%`, icon: Building2 },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-xl border border-graphite-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-900"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-electric-500/15 text-electric-600 dark:text-electric-400">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-xs text-graphite-500 dark:text-slate-400">{card.label}</div>
              <div className="mt-1 font-mono text-xl font-bold text-navy-950 dark:text-white">{card.value}</div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-xl border border-graphite-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-900">
          <h2 className="mb-5 font-display text-lg font-bold text-navy-950 dark:text-white">
            {t.analytics.revenueByCategory}
          </h2>
          <div className="h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByCategory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="name" stroke={axisColor} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor} fontSize={12} tickLine={false} axisLine={false} unit="M" />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v: unknown) => [`${v} млн сум`, 'Выручка']}
                />
                <Bar dataKey="revenueM" fill="#00AEEF" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-graphite-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-900">
          <h2 className="mb-5 font-display text-lg font-bold text-navy-950 dark:text-white">
            {t.analytics.ordersTrend}
          </h2>
          <div className="h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="inquiries"
                  name="Заявки"
                  stroke="#64748B"
                  fill="#64748B"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="orders"
                  name="Заказы"
                  stroke="#00AEEF"
                  fill="#00AEEF"
                  fillOpacity={0.28}
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top 5 Products Table */}
      <div className="overflow-hidden rounded-xl border border-graphite-200 bg-white shadow-sm dark:border-white/10 dark:bg-navy-900">
        <div className="border-b border-graphite-100 px-5 py-4 dark:border-white/10">
          <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
            {t.analytics.topProducts}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-100 bg-graphite-50 text-left font-mono text-[10px] uppercase tracking-wider text-graphite-500 dark:border-white/10 dark:bg-navy-950/60 dark:text-slate-400">
                <th className="px-5 py-3">#</th>
                <th className="px-5 py-3">SKU</th>
                <th className="px-5 py-3">Модель</th>
                <th className="px-5 py-3 text-right">Продано (шт.)</th>
                <th className="px-5 py-3 text-right">Выручка</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite-100 dark:divide-white/5">
              {topProducts.map((row, idx) => (
                <tr key={row.sku} className="hover:bg-graphite-50/70 dark:hover:bg-white/5">
                  <td className="px-5 py-3 font-mono text-xs font-bold text-electric-600 dark:text-electric-400">
                    0{idx + 1}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-graphite-500 dark:text-slate-400">{row.sku}</td>
                  <td className="px-5 py-3 font-semibold text-navy-950 dark:text-white">{row.name}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs font-semibold text-navy-900 dark:text-slate-200">
                    {row.qty}
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-sm font-bold text-navy-950 dark:text-electric-400">
                    {formatUZS(row.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

