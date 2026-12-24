import { useMemo, useState } from 'react';
import { Clock, Download, Eye, History, Search } from 'lucide-react';
import { toast } from 'sonner';
import { AdminOrderStatusBadge, ORDER_STATUS_STYLES } from '@/admin/components/AdminStatusBadge';
import { useAdminAuth } from '@/admin/context/AdminAuthContext';
import { useAdminI18n } from '@/admin/context/AdminI18nContext';
import { useAdminStore } from '@/admin/context/AdminStoreContext';
import { normalizeOrderStatus } from '@/admin/data/demoData';
import { downloadCsv } from '@/admin/utils/csv';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { DELIVERY_OPTIONS, PAYMENT_OPTIONS } from '@/lib/constants';
import { formatDateRu, formatUZS } from '@/lib/format';
import type { AdminOrderStatus } from '@/types/admin';
import type { OrderRecord } from '@/types/database';
import { cn } from '@/lib/utils';

const STATUS_OPTIONS: AdminOrderStatus[] = ['new', 'in_progress', 'delivered', 'cancelled'];

export function AdminOrdersPage() {
  const { t } = useAdminI18n();
  const { user } = useAdminAuth();
  const { orders, updateOrderStatus } = useAdminStore();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | AdminOrderStatus>('all');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder: OrderRecord | null = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) ?? null,
    [orders, selectedOrderId]
  );

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((order) => {
      const normalized = normalizeOrderStatus(order.status);
      if (statusFilter !== 'all' && normalized !== statusFilter) return false;
      if (q) {
        const hay = `${order.orderNumber} ${order.fullName} ${order.phone} ${order.email} ${order.companyName ?? ''} ${order.inn ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, search, statusFilter]);

  const handleStatusChange = (orderId: string, orderNumber: string, nextStatus: AdminOrderStatus) => {
    updateOrderStatus(orderId, nextStatus, user?.username ?? 'admin');
    toast.success(`Статус заказа ${orderNumber} изменён на «${t.status[nextStatus]}»`);
  };

  const handleExport = () => {
    downloadCsv(
      `airfan-orders-${new Date().toISOString().slice(0, 10)}.csv`,
      ['Номер', 'Дата', 'Клиент', 'Компания', 'Телефон', 'Регион', 'Итого (UZS)', 'Статус'],
      filteredOrders.map((o) => [
        o.orderNumber,
        formatDateRu(o.createdAt),
        o.fullName,
        o.companyName ?? 'Физлицо',
        o.phone,
        o.region,
        o.totalUzs,
        t.status[normalizeOrderStatus(o.status)],
      ])
    );
    toast.success('Список заказов экспортирован в CSV');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950 dark:text-white md:text-3xl">
            {t.orders.title}
          </h1>
          <p className="mt-1 text-sm text-graphite-500 dark:text-slate-400">{t.orders.subtitle}</p>
        </div>

        <Button variant="outline" size="sm" onClick={handleExport} className="dark:border-white/15 dark:bg-navy-900 dark:text-white">
          <Download className="h-4 w-4" />
          {t.common.exportCsv}
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-navy-900 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск по номеру заказа, клиенту, компании, ИНН, телефону..."
            className="pl-9 dark:border-white/15 dark:bg-navy-950 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', ...STATUS_OPTIONS] as const).map((st) => {
            const count =
              st === 'all'
                ? orders.length
                : orders.filter((o) => normalizeOrderStatus(o.status) === st).length;
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={cn(
                  'rounded-lg border px-3 py-2 text-xs font-semibold transition-all',
                  active
                    ? 'border-electric-500 bg-navy-900 text-white dark:bg-electric-500 dark:text-navy-950'
                    : 'border-graphite-200 bg-graphite-50 text-graphite-600 hover:border-graphite-400 dark:border-white/10 dark:bg-navy-950 dark:text-slate-300'
                )}
              >
                {st === 'all' ? t.common.all : t.status[st]}{' '}
                <span className="ml-1 font-mono opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-graphite-200 bg-white shadow-sm dark:border-white/10 dark:bg-navy-900">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-100 bg-graphite-50 text-left font-mono text-[10px] uppercase tracking-wider text-graphite-500 dark:border-white/10 dark:bg-navy-950/60 dark:text-slate-400">
                <th className="px-5 py-3.5">Заказ</th>
                <th className="px-4 py-3.5">Клиент / Компания</th>
                <th className="px-4 py-3.5">Состав</th>
                <th className="px-4 py-3.5 text-right">Сумма UZS</th>
                <th className="px-4 py-3.5">Статус (изменить)</th>
                <th className="px-5 py-3.5 text-right">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite-100 dark:divide-white/5">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-graphite-500 dark:text-slate-400">
                    {t.orders.empty}
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const normalized = normalizeOrderStatus(order.status);
                  const totalQty = order.items.reduce((s, i) => s + i.quantity, 0);
                  return (
                    <tr
                      key={order.id}
                      className="transition-colors hover:bg-graphite-50/70 dark:hover:bg-white/5"
                    >
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <div className="font-mono text-xs font-bold text-navy-950 dark:text-electric-400">
                          {order.orderNumber}
                        </div>
                        <div className="text-[11px] text-graphite-500 dark:text-slate-400">
                          {formatDateRu(order.createdAt)}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-navy-950 dark:text-white">{order.fullName}</div>
                        <div className="text-xs text-graphite-500 dark:text-slate-400">
                          {order.companyName ? `${order.companyName} · ` : ''}
                          {order.phone}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-graphite-600 dark:text-slate-300">
                        {order.items.length} поз. · {totalQty} шт.
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono text-sm font-bold text-navy-950 dark:text-white">
                        {formatUZS(order.totalUzs)}
                      </td>
                      <td className="px-4 py-3.5">
                        <Select
                          value={normalized}
                          onValueChange={(value) =>
                            handleStatusChange(order.id, order.orderNumber, value as AdminOrderStatus)
                          }
                        >
                          <SelectTrigger
                            className={cn(
                              'h-8 w-[152px] rounded-full border text-xs font-semibold',
                              ORDER_STATUS_STYLES[normalized]
                            )}
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {STATUS_OPTIONS.map((st) => (
                              <SelectItem key={st} value={st}>
                                {t.status[st]}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedOrderId(order.id)}
                          className="h-8 dark:border-white/15 dark:bg-navy-950 dark:text-white"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Открыть
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Dialog */}
      <Dialog open={Boolean(selectedOrder)} onOpenChange={(open) => !open && setSelectedOrderId(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto dark:border-white/15 dark:bg-navy-900 dark:text-white">
          {selectedOrder && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-3 pr-8">
                  <DialogTitle className="font-mono dark:text-white">
                    {t.orders.detailTitle}: {selectedOrder.orderNumber}
                  </DialogTitle>
                  <AdminOrderStatusBadge status={selectedOrder.status} />
                </div>
                <DialogDescription className="dark:text-slate-400">
                  {formatDateRu(selectedOrder.createdAt)} · {selectedOrder.customerType === 'business' ? 'Юридическое лицо (B2B)' : 'Физическое лицо'}
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-graphite-200 bg-graphite-50 p-4 text-sm dark:border-white/10 dark:bg-navy-950">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-graphite-500 dark:text-slate-400">
                    {t.orders.customerInfo}
                  </div>
                  <div className="font-bold text-navy-950 dark:text-white">{selectedOrder.fullName}</div>
                  <div className="font-mono text-xs text-graphite-600 dark:text-slate-300">{selectedOrder.phone}</div>
                  <div className="text-xs text-graphite-600 dark:text-slate-300">{selectedOrder.email}</div>
                  {selectedOrder.companyName && (
                    <div className="mt-2 border-t border-graphite-200 pt-2 text-xs dark:border-white/10">
                      <div className="font-semibold text-navy-900 dark:text-white">{selectedOrder.companyName}</div>
                      <div className="font-mono text-graphite-500 dark:text-slate-400">ИНН: {selectedOrder.inn ?? '—'}</div>
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-graphite-200 bg-graphite-50 p-4 text-sm dark:border-white/10 dark:bg-navy-950">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-graphite-500 dark:text-slate-400">
                    {t.orders.deliveryPayment}
                  </div>
                  <div className="font-semibold text-navy-950 dark:text-white">
                    {DELIVERY_OPTIONS.find((d) => d.id === selectedOrder.deliveryMethod)?.title ?? selectedOrder.deliveryMethod}
                  </div>
                  <div className="text-xs text-graphite-600 dark:text-slate-300">
                    {selectedOrder.region}
                    {selectedOrder.address ? `, ${selectedOrder.address}` : ''}
                  </div>
                  <div className="mt-2 text-xs text-graphite-600 dark:text-slate-300">
                    {PAYMENT_OPTIONS.find((p) => p.id === selectedOrder.paymentMethod)?.title ?? selectedOrder.paymentMethod}
                  </div>
                  {selectedOrder.comment && (
                    <div className="mt-2 rounded bg-white p-2 text-xs italic text-graphite-600 dark:bg-navy-900 dark:text-slate-300">
                      «{selectedOrder.comment}»
                    </div>
                  )}
                </div>
              </div>

              {/* Order Items */}
              <div>
                <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-graphite-500 dark:text-slate-400">
                  {t.orders.itemsList}
                </div>
                <div className="divide-y divide-graphite-200 overflow-hidden rounded-xl border border-graphite-200 dark:divide-white/10 dark:border-white/10">
                  {selectedOrder.items.map((item) => (
                    <div key={item.sku} className="flex items-center justify-between gap-4 p-3.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-11 w-11 shrink-0 rounded border border-graphite-200 bg-graphite-100 object-cover dark:border-white/10"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-navy-950 dark:text-white">{item.name}</div>
                          <div className="font-mono text-xs text-graphite-500 dark:text-slate-400">
                            {item.sku} · {item.quantity} × {formatUZS(item.unitPriceUzs)}
                          </div>
                        </div>
                      </div>
                      <div className="whitespace-nowrap font-mono text-sm font-bold text-navy-950 dark:text-electric-400">
                        {formatUZS(item.lineTotalUzs)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-col items-end gap-1 text-sm">
                  {selectedOrder.discountUzs > 0 && (
                    <div className="text-emerald-600 dark:text-emerald-400">
                      Скидка: −{formatUZS(selectedOrder.discountUzs)}
                    </div>
                  )}
                  <div className="text-xs text-graphite-500 dark:text-slate-400">
                    Доставка: {selectedOrder.deliveryUzs === 0 ? 'Бесплатно' : formatUZS(selectedOrder.deliveryUzs)}
                  </div>
                  <div className="font-mono text-xl font-extrabold text-navy-950 dark:text-white">
                    Итого: {formatUZS(selectedOrder.totalUzs)}
                  </div>
                </div>
              </div>

              <Separator className="dark:bg-white/10" />

              {/* Status History */}
              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-graphite-500 dark:text-slate-400">
                  <History className="h-3.5 w-3.5" />
                  {t.orders.statusHistory}
                </div>
                <div className="space-y-2.5">
                  {(selectedOrder.statusHistory ?? []).map((entry, idx) => (
                    <div
                      key={`${entry.timestamp}-${idx}`}
                      className="flex flex-wrap items-start justify-between gap-2 rounded-lg border border-graphite-100 bg-graphite-50 px-3.5 py-2.5 text-xs dark:border-white/10 dark:bg-navy-950"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <AdminOrderStatusBadge status={entry.status} />
                        <span className="font-semibold text-navy-900 dark:text-slate-200">{entry.changedBy}</span>
                        {entry.note && <span className="text-graphite-500 dark:text-slate-400">— {entry.note}</span>}
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-graphite-500 dark:text-slate-400">
                        <Clock className="h-3 w-3" />
                        {formatDateRu(entry.timestamp)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

