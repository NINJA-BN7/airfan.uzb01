import { useMemo, useState } from 'react';
import { Eye, Mail, Phone, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { AdminInquiryStatusBadge } from '@/admin/components/AdminStatusBadge';
import { useAdminI18n } from '@/admin/context/AdminI18nContext';
import { useAdminStore } from '@/admin/context/AdminStoreContext';
import { Button } from '@/components/ui/button';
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
import { formatDateRu } from '@/lib/format';
import type { InquiryStatus } from '@/types/admin';
import type { InquiryRecord } from '@/types/database';
import { cn } from '@/lib/utils';

const TOPIC_LABELS: Record<InquiryRecord['topic'], string> = {
  consultation: 'Подбор / консультация',
  quote: 'Запрос КП',
  partnership: 'Партнёрство',
  service: 'Сервис',
};

export function AdminInquiriesPage() {
  const { t } = useAdminI18n();
  const { inquiries, updateInquiry, deleteInquiry } = useAdminStore();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [selected, setSelected] = useState<InquiryRecord | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((inq) => {
      const st = (inq.status ?? 'new') as InquiryStatus;
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (q) {
        const hay = `${inq.name} ${inq.phone} ${inq.email ?? ''} ${inq.company ?? ''} ${inq.message} ${inq.productSku ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inquiries, search, statusFilter]);

  const openDetail = (inq: InquiryRecord) => {
    setSelected(inq);
    setNoteDraft(inq.managerNote ?? '');
  };

  const handleStatusChange = (id: string, nextStatus: InquiryStatus) => {
    updateInquiry(id, { status: nextStatus });
    if (selected?.id === id) {
      setSelected({ ...selected, status: nextStatus });
    }
    toast.success('Статус заявки обновлён');
  };

  const handleSaveNote = () => {
    if (!selected) return;
    updateInquiry(selected.id, { managerNote: noteDraft });
    setSelected({ ...selected, managerNote: noteDraft });
    toast.success('Комментарий сохранён');
  };

  const handleDelete = (inq: InquiryRecord) => {
    deleteInquiry(inq.id);
    if (selected?.id === inq.id) setSelected(null);
    toast.info('Заявка удалена');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy-950 dark:text-white md:text-3xl">
          {t.inquiries.title}
        </h1>
        <p className="mt-1 text-sm text-graphite-500 dark:text-slate-400">{t.inquiries.subtitle}</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-navy-900 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск по имени, телефону, компании или сообщению..."
            className="pl-9 dark:border-white/15 dark:bg-navy-950 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', 'new', 'in_progress', 'resolved'] as const).map((st) => {
            const count =
              st === 'all'
                ? inquiries.length
                : inquiries.filter((i) => (i.status ?? 'new') === st).length;
            const active = statusFilter === st;
            const label =
              st === 'all' ? t.common.all : st === 'resolved' ? t.status.resolved : st === 'in_progress' ? t.status.in_progress : t.status.new;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={cn(
                  'rounded-lg border px-3 py-2 text-xs font-semibold transition-all',
                  active
                    ? 'border-electric-500 bg-navy-900 text-white dark:bg-electric-500 dark:text-navy-950'
                    : 'border-graphite-200 bg-graphite-50 text-graphite-600 dark:border-white/10 dark:bg-navy-950 dark:text-slate-300'
                )}
              >
                {label} <span className="ml-1 font-mono opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-graphite-200 bg-white shadow-sm dark:border-white/10 dark:bg-navy-900">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-graphite-100 bg-graphite-50 text-left font-mono text-[10px] uppercase tracking-wider text-graphite-500 dark:border-white/10 dark:bg-navy-950/60 dark:text-slate-400">
                <th className="px-5 py-3.5">Клиент</th>
                <th className="px-4 py-3.5">Контакты</th>
                <th className="px-4 py-3.5">Тема / Товар</th>
                <th className="px-4 py-3.5">{t.inquiries.receivedAt}</th>
                <th className="px-4 py-3.5">Статус</th>
                <th className="px-5 py-3.5 text-right">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite-100 dark:divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-graphite-500 dark:text-slate-400">
                    {t.inquiries.empty}
                  </td>
                </tr>
              ) : (
                filtered.map((inq) => {
                  const st = (inq.status ?? 'new') as InquiryStatus;
                  return (
                    <tr key={inq.id} className="transition-colors hover:bg-graphite-50/70 dark:hover:bg-white/5">
                      <td className="px-5 py-3.5">
                        <div className="font-bold text-navy-950 dark:text-white">{inq.name}</div>
                        {inq.company && (
                          <div className="text-xs text-graphite-500 dark:text-slate-400">{inq.company}</div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <a href={`tel:${inq.phone.replace(/\s/g, '')}`} className="block font-mono font-semibold text-navy-900 hover:text-electric-600 dark:text-slate-200">
                          {inq.phone}
                        </a>
                        {inq.email && (
                          <a href={`mailto:${inq.email}`} className="text-graphite-500 hover:text-electric-600 dark:text-slate-400">
                            {inq.email}
                          </a>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="text-xs font-semibold text-navy-900 dark:text-white">
                          {TOPIC_LABELS[inq.topic] ?? inq.topic}
                        </div>
                        {inq.productSku && (
                          <div className="font-mono text-[11px] text-electric-600 dark:text-electric-400">
                            {inq.productSku}
                          </div>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-graphite-500 dark:text-slate-400">
                        {formatDateRu(inq.createdAt)}
                      </td>
                      <td className="px-4 py-3.5">
                        <AdminInquiryStatusBadge status={st} />
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 dark:border-white/15 dark:bg-navy-950 dark:text-white"
                            onClick={() => openDetail(inq)}
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Открыть
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/15"
                            onClick={() => handleDelete(inq)}
                            aria-label="Удалить заявку"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Detail Dialog */}
      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-xl dark:border-white/15 dark:bg-navy-900 dark:text-white">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 pr-8">
                  <DialogTitle className="dark:text-white">{t.inquiries.detailTitle}</DialogTitle>
                  <AdminInquiryStatusBadge status={(selected.status ?? 'new') as InquiryStatus} />
                </div>
                <DialogDescription className="dark:text-slate-400">
                  {TOPIC_LABELS[selected.topic]} · {formatDateRu(selected.createdAt)}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="rounded-xl border border-graphite-200 bg-graphite-50 p-4 text-sm dark:border-white/10 dark:bg-navy-950">
                  <div className="font-bold text-navy-950 dark:text-white">{selected.name}</div>
                  {selected.company && <div className="text-xs text-graphite-600 dark:text-slate-300">{selected.company}</div>}
                  <div className="mt-3 flex flex-wrap gap-4 text-xs">
                    <a href={`tel:${selected.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 font-mono font-semibold text-electric-700 hover:underline dark:text-electric-400">
                      <Phone className="h-3.5 w-3.5" />
                      {selected.phone}
                    </a>
                    {selected.email && (
                      <a href={`mailto:${selected.email}`} className="inline-flex items-center gap-1.5 text-electric-700 hover:underline dark:text-electric-400">
                        <Mail className="h-3.5 w-3.5" />
                        {selected.email}
                      </a>
                    )}
                  </div>
                </div>

                {selected.productName && (
                  <div className="rounded-lg border border-electric-500/30 bg-electric-50/70 px-3.5 py-2 text-xs text-navy-900 dark:bg-electric-500/10 dark:text-electric-200">
                    Запрошенная позиция: <strong>{selected.productName}</strong> ({selected.productSku})
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label className="text-xs text-graphite-500 dark:text-slate-400">Сообщение клиента</Label>
                  <div className="rounded-lg border border-graphite-200 bg-white p-3.5 text-sm leading-relaxed dark:border-white/10 dark:bg-navy-950 dark:text-slate-200">
                    {selected.message}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="dark:text-slate-200">Статус обработки</Label>
                  <Select
                    value={(selected.status ?? 'new') as InquiryStatus}
                    onValueChange={(v) => handleStatusChange(selected.id, v as InquiryStatus)}
                  >
                    <SelectTrigger className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">{t.status.new}</SelectItem>
                      <SelectItem value="in_progress">{t.status.in_progress}</SelectItem>
                      <SelectItem value="resolved">{t.status.resolved}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="dark:text-slate-200">{t.inquiries.managerNote}</Label>
                  <Textarea
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Внутренняя заметка о переговорах, КП или сроках..."
                    className="dark:border-white/15 dark:bg-navy-950 dark:text-white"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setSelected(null)} className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
                  {t.common.close}
                </Button>
                <Button variant="electric" onClick={handleSaveNote}>
                  {t.common.save}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

