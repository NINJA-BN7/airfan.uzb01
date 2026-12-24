import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useSiteI18n } from '@/hooks/useSiteI18n';
import { COMPANY_INFO, DELIVERY_OPTIONS, PAYMENT_OPTIONS } from '@/lib/constants';
import { formatDateRu, formatUZS } from '@/lib/format';
import { downloadTextFile } from '@/lib/utils';
import { getOrderByNumber } from '@/services/orderService';
import type { OrderRecord } from '@/types/database';

export function OrderSuccessPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const { s } = useSiteI18n();
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!orderNumber) {
      setOrder(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    getOrderByNumber(orderNumber).then((found) => {
      if (!active) return;
      setOrder(found);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [orderNumber]);

  const handleCopyNumber = async () => {
    const num = order?.orderNumber || orderNumber || '';
    try {
      await navigator.clipboard.writeText(num);
      toast.success(`Номер заказа ${num} скопирован`);
    } catch {
      toast.info(`Номер заказа: ${num}`);
    }
  };

  const handleDownloadSummary = () => {
    if (!order) return;
    const deliveryTitle = DELIVERY_OPTIONS.find((d) => d.id === order.deliveryMethod)?.title ?? order.deliveryMethod;
    const paymentTitle = PAYMENT_OPTIONS.find((p) => p.id === order.paymentMethod)?.title ?? order.paymentMethod;

    const text = [
      `ЗАКАЗ / СПЕЦИФИКАЦИЯ № ${order.orderNumber}`,
      `Дата: ${formatDateRu(order.createdAt)}`,
      `Поставщик: ${COMPANY_INFO.legalName} (ИНН ${COMPANY_INFO.inn})`,
      ``,
      `ПОКУПАТЕЛЬ:`,
      `Контакт: ${order.fullName}`,
      `Телефон: ${order.phone}`,
      `Email: ${order.email}`,
      ...(order.companyName ? [`Компания: ${order.companyName} (ИНН ${order.inn ?? '—'})`] : []),
      ``,
      `ДОСТАВКА И ОПЛАТА:`,
      `Способ доставки: ${deliveryTitle}`,
      `Регион: ${order.region}`,
      ...(order.address ? [`Адрес: ${order.address}`] : []),
      `Оплата: ${paymentTitle}`,
      ``,
      `ПОЗИЦИИ:`,
      ...order.items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.sku}) — ${item.quantity} шт. × ${formatUZS(item.unitPriceUzs)} = ${formatUZS(item.lineTotalUzs)}`
      ),
      ``,
      `Подытог: ${formatUZS(order.subtotalUzs)}`,
      ...(order.discountUzs > 0 ? [`Скидка: -${formatUZS(order.discountUzs)}`] : []),
      `Доставка: ${order.deliveryUzs === 0 ? 'Бесплатно' : formatUZS(order.deliveryUzs)}`,
      `ИТОГО С НДС 12%: ${formatUZS(order.totalUzs)}`,
      ``,
      `Контакты отдела продаж: ${COMPANY_INFO.phone} | ${COMPANY_INFO.email}`,
    ].join('\n');

    downloadTextFile(`AIRFAN-${order.orderNumber}.txt`, text);
    toast.success('Спецификация заказа скачана');
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-electric-500" />
      </div>
    );
  }

  return (
    <div className="min-h-[75vh] bg-graphite-50 py-12 md:py-16">
      <div className="industrial-container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="print-container overflow-hidden rounded-2xl border border-graphite-200 bg-white shadow-industrial"
        >
          {/* Header Banner */}
          <div className="relative bg-navy-900 px-6 py-10 text-center text-white md:px-10">
            <div className="tech-grid-dark pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative flex flex-col items-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <Badge variant="electricSolid" className="mb-3">
                {s.orderSuccess.badge}
              </Badge>
              <h1 className="font-display text-3xl font-extrabold md:text-4xl">
                {s.orderSuccess.title}
              </h1>
              <p className="mt-2 max-w-xl text-sm text-slate-300 md:text-base">
                {s.orderSuccess.desc}
              </p>

              <div className="mt-6 inline-flex items-center gap-3 rounded-lg border border-white/15 bg-navy-950/75 px-4 py-2.5">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">{s.orderSuccess.orderNumber}</span>
                <span className="font-mono text-lg font-bold text-electric-400">
                  {order?.orderNumber || orderNumber}
                </span>
                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className="no-print rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                  aria-label="Скопировать номер заказа"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="p-6 md:p-10">
            {order ? (
              <>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-xl border border-graphite-200 bg-graphite-50 p-5 text-sm">
                    <div className="spec-label mb-3">{s.orderSuccess.customerTitle}</div>
                    <div className="space-y-1.5 text-navy-900">
                      <div className="font-bold">{order.fullName}</div>
                      <div className="font-mono">{order.phone}</div>
                      <div>{order.email}</div>
                      {order.companyName && (
                        <div className="pt-1 text-xs text-graphite-700">
                          <strong>{order.companyName}</strong> · ИНН: {order.inn}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-graphite-200 bg-graphite-50 p-5 text-sm">
                    <div className="spec-label mb-3">{s.orderSuccess.deliveryTitle}</div>
                    <div className="space-y-1.5 text-navy-900">
                      <div className="font-bold">
                        {DELIVERY_OPTIONS.find((d) => d.id === order.deliveryMethod)?.title}
                      </div>
                      <div>
                        {order.region}
                        {order.address ? `, ${order.address}` : ''}
                      </div>
                      <div className="text-graphite-700">
                        {PAYMENT_OPTIONS.find((p) => p.id === order.paymentMethod)?.title}
                      </div>
                      <div className="text-xs text-graphite-500">{formatDateRu(order.createdAt)}</div>
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div className="mt-8">
                  <div className="spec-label mb-3">{s.orderSuccess.specTitle}</div>
                  <div className="divide-y divide-graphite-200 overflow-hidden rounded-xl border border-graphite-200">
                    {order.items.map((item) => (
                      <div key={`${item.productId}-${item.sku}`} className="flex items-center justify-between gap-4 p-4">
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="h-12 w-12 shrink-0 rounded-md border border-graphite-200 bg-graphite-100 object-cover"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-bold text-navy-950">{item.name}</div>
                            <div className="font-mono text-xs text-graphite-500">
                              {item.sku} · {item.quantity} × {formatUZS(item.unitPriceUzs)}
                            </div>
                          </div>
                        </div>
                        <div className="price-uzs shrink-0 text-sm font-bold text-navy-950">
                          {formatUZS(item.lineTotalUzs)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="ml-auto max-w-sm space-y-2 text-sm">
                  <div className="flex justify-between text-graphite-600">
                    <span>{s.orderSuccess.subtotal}</span>
                    <span className="price-uzs">{formatUZS(order.subtotalUzs)}</span>
                  </div>
                  {order.discountUzs > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>{s.orderSuccess.discount} {order.promoCode ? `(${order.promoCode})` : ''}</span>
                      <span className="price-uzs">−{formatUZS(order.discountUzs)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-graphite-600">
                    <span>{s.orderSuccess.delivery}</span>
                    <span className="price-uzs">
                      {order.deliveryUzs === 0 ? s.cart.free : formatUZS(order.deliveryUzs)}
                    </span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex items-baseline justify-between text-base">
                    <span className="font-bold text-navy-950">{s.orderSuccess.total}</span>
                    <span className="price-uzs text-2xl font-extrabold text-navy-950">
                      {formatUZS(order.totalUzs)}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-xl border border-graphite-200 bg-graphite-50 p-6 text-center text-sm text-graphite-600">
                Заказ с номером <strong className="font-mono text-navy-900">{orderNumber}</strong> зарегистрирован. Если вы открыли страницу на другом устройстве, уточните статус по телефону{' '}
                <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} className="font-semibold text-electric-700 hover:underline">
                  {COMPANY_INFO.phone}
                </a>
                .
              </div>
            )}

            <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-graphite-200 pt-6">
              <div className="flex flex-wrap gap-2">
                {order && (
                  <>
                    <Button variant="outline" size="sm" onClick={handleDownloadSummary}>
                      <Download className="h-4 w-4" />
                      {s.orderSuccess.downloadBtn}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => window.print()}>
                      <Printer className="h-4 w-4" />
                      {s.orderSuccess.printBtn}
                    </Button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <Button variant="electric" asChild>
                  <Link to="/catalog">
                    {s.orderSuccess.backToCatalog}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-graphite-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-electric-600" />
              Вопросы по заказу? Звоните: {COMPANY_INFO.phone} ({COMPANY_INFO.schedule})
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

