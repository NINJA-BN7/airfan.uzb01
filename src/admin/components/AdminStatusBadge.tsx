import { normalizeOrderStatus } from '@/admin/data/demoData';
import { useAdminI18n } from '@/admin/context/AdminI18nContext';
import type { AdminOrderStatus, InquiryStatus } from '@/types/admin';
import type { OrderStatus } from '@/types/database';
import { cn } from '@/lib/utils';

export const ORDER_STATUS_STYLES: Record<AdminOrderStatus, string> = {
  new: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
  in_progress:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  delivered:
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  cancelled: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-500/15 dark:text-red-300 dark:border-red-500/30',
};

const ORDER_DOT_STYLES: Record<AdminOrderStatus, string> = {
  new: 'bg-blue-500',
  in_progress: 'bg-amber-500',
  delivered: 'bg-emerald-500',
  cancelled: 'bg-red-500',
};

export function AdminOrderStatusBadge({ status, className }: { status: OrderStatus; className?: string }) {
  const { t } = useAdminI18n();
  const normalized = normalizeOrderStatus(status);
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        ORDER_STATUS_STYLES[normalized],
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', ORDER_DOT_STYLES[normalized])} />
      {t.status[normalized]}
    </span>
  );
}

const INQUIRY_STATUS_STYLES: Record<InquiryStatus, string> = {
  new: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
  in_progress:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  resolved:
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
};

export function AdminInquiryStatusBadge({ status }: { status: InquiryStatus }) {
  const { t } = useAdminI18n();
  const label = status === 'resolved' ? t.status.resolved : status === 'in_progress' ? t.status.in_progress : t.status.new;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        INQUIRY_STATUS_STYLES[status]
      )}
    >
      {label}
    </span>
  );
}

