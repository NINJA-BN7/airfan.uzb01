import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Loader2,
  LogOut,
  RotateCcw,
  Save,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAdminAuth } from '@/admin/context/AdminAuthContext';
import { useAdminI18n } from '@/admin/context/AdminI18nContext';
import { useAdminStore } from '@/admin/context/AdminStoreContext';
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
import { Separator } from '@/components/ui/separator';
import { isSupabaseConfigured } from '@/lib/supabase';
import { sendServerTelegramTest } from '@/services/telegramService';
import type { AdminSettings } from '@/types/admin';

export function AdminSettingsPage() {
  const { t } = useAdminI18n();
  const { logout } = useAdminAuth();
  const { settings, dataSource, saveSettings, resetDemoData } = useAdminStore();
  const navigate = useNavigate();

  const [form, setForm] = useState<AdminSettings>(settings);
  const [testingTelegram, setTestingTelegram] = useState(false);
  const [telegramStatusMsg, setTelegramStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  // Sync local form state when async Supabase settings arrive
  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const updateField = <K extends keyof AdminSettings>(key: K, value: AdminSettings[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    saveSettings(form);
    toast.success(t.settings.saved);
  };

  const handleTestTelegram = async () => {
    setTestingTelegram(true);
    setTelegramStatusMsg(null);
    const result = await sendServerTelegramTest();
    setTestingTelegram(false);

    if (result.ok) {
      setTelegramStatusMsg({
        ok: true,
        text: 'Серверная Edge Function telegram-notify успешно отправила тестовое сообщение администратору.',
      });
      toast.success('Тестовое сообщение отправлено в Telegram!');
    } else {
      const msg = result.error || 'Не удалось отправить тестовое сообщение.';
      setTelegramStatusMsg({ ok: false, text: msg });
      toast.error(msg);
    }
  };

  const handleResetDemo = () => {
    resetDemoData();
    setResetDialogOpen(false);
    toast.success('Демо-данные каталога, заказов, заявок и настроек сброшены');
    window.location.reload();
  };

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950 dark:text-white md:text-3xl">
            {t.settings.title}
          </h1>
          <p className="mt-1 text-sm text-graphite-500 dark:text-slate-400">{t.settings.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" asChild className="dark:border-white/15 dark:bg-navy-900 dark:text-white">
            <Link to="/">
              <ExternalLink className="h-4 w-4" />
              {t.settings.goToSite}
            </Link>
          </Button>
          <Button variant="destructive" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            {t.settings.logoutBtn}
          </Button>
        </div>
      </div>

      {/* Live Backend Status */}
      <div
        className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
          dataSource === 'supabase'
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200'
            : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200'
        }`}
      >
        <Database className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <div className="font-bold">
            {dataSource === 'supabase'
              ? 'Подключён Supabase (Live PostgreSQL + Realtime)'
              : 'Локальный демо-режим (localStorage)'}
          </div>
          <p className="mt-0.5 text-xs opacity-90">
            {dataSource === 'supabase'
              ? 'Все товары, заказы, заявки и настройки синхронизируются с вашей базой Supabase.'
              : 'Чтобы включить общую облачную БД, авторизацию Supabase Auth и серверный Telegram, заполните VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY в файле .env и выполните supabase/schema.sql.'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Company Details */}
        <section className="rounded-xl border border-graphite-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-navy-900">
          <h2 className="mb-4 font-display text-lg font-bold text-navy-950 dark:text-white">
            {t.settings.companySection}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="dark:text-slate-200">Бренд</Label>
              <Input
                value={form.brandName}
                onChange={(e) => updateField('brandName', e.target.value)}
                className="dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="dark:text-slate-200">ИНН</Label>
              <Input
                value={form.inn}
                onChange={(e) => updateField('inn', e.target.value)}
                className="font-mono dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label className="dark:text-slate-200">Юридическое наименование</Label>
              <Input
                value={form.legalName}
                onChange={(e) => updateField('legalName', e.target.value)}
                className="dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label className="dark:text-slate-200">Адрес центрального склада</Label>
              <Input
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
                className="dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
            </div>
          </div>
        </section>

        {/* Contacts */}
        <section className="rounded-xl border border-graphite-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-navy-900">
          <h2 className="mb-4 font-display text-lg font-bold text-navy-950 dark:text-white">
            {t.settings.contactsSection}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="dark:text-slate-200">Основной телефон</Label>
              <Input
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="font-mono dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="dark:text-slate-200">Телефон отдела продаж</Label>
              <Input
                value={form.salesPhone}
                onChange={(e) => updateField('salesPhone', e.target.value)}
                className="font-mono dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="dark:text-slate-200">Email продаж</Label>
              <Input
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="dark:text-slate-200">График работы</Label>
              <Input
                value={form.schedule}
                onChange={(e) => updateField('schedule', e.target.value)}
                className="dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
            </div>
          </div>
        </section>

        {/* Currency & VAT */}
        <section className="rounded-xl border border-graphite-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-navy-900">
          <h2 className="mb-4 font-display text-lg font-bold text-navy-950 dark:text-white">
            {t.settings.currencySection}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="dark:text-slate-200">Базовая валюта</Label>
              <Input
                value="UZS (Узбекский сум)"
                readOnly
                className="bg-graphite-50 font-mono dark:border-white/15 dark:bg-navy-950 dark:text-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="dark:text-slate-200">Ставка НДС (%)</Label>
              <Input
                type="number"
                min={0}
                max={30}
                value={form.vatPercent}
                onChange={(e) => updateField('vatPercent', Number(e.target.value) || 0)}
                className="font-mono dark:border-white/15 dark:bg-navy-950 dark:text-white"
              />
            </div>
          </div>
        </section>

        {/* Server-side Telegram Integration */}
        <section className="rounded-xl border border-graphite-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-navy-900">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
              {t.settings.telegramSection}
            </h2>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold dark:text-slate-200">
              <Checkbox
                checked={form.telegramEnabled}
                onCheckedChange={(checked) => updateField('telegramEnabled', Boolean(checked))}
              />
              Включено
            </label>
          </div>

          <div className="rounded-lg border border-graphite-200 bg-graphite-50 p-4 text-xs leading-relaxed text-graphite-700 dark:border-white/10 dark:bg-navy-950 dark:text-slate-300">
            <div className="mb-1 flex items-center gap-1.5 font-semibold text-navy-950 dark:text-white">
              <ShieldAlert className="h-4 w-4 text-electric-600 dark:text-electric-400" />
              Безопасная серверная архитектура (секреты НЕ хранятся во frontend)
            </div>
            Токен бота <code>TELEGRAM_BOT_TOKEN</code> и <code>TELEGRAM_CHAT_ID</code> задаются строго на сервере в Supabase Edge Functions:
            <pre className="mt-2 overflow-x-auto rounded bg-navy-950 px-3 py-2 font-mono text-[11px] text-electric-300">
              {`supabase secrets set TELEGRAM_BOT_TOKEN=123456:AAH... TELEGRAM_CHAT_ID=-100...\nsupabase functions deploy telegram-notify`}
            </pre>
          </div>

          <div className="mt-4 flex flex-wrap gap-6 text-xs">
            <label className="flex cursor-pointer items-center gap-2 dark:text-slate-300">
              <Checkbox
                checked={form.notifyOnOrder}
                onCheckedChange={(checked) => updateField('notifyOnOrder', Boolean(checked))}
              />
              Уведомлять о новых заказах
            </label>
            <label className="flex cursor-pointer items-center gap-2 dark:text-slate-300">
              <Checkbox
                checked={form.notifyOnInquiry}
                onCheckedChange={(checked) => updateField('notifyOnInquiry', Boolean(checked))}
              />
              Уведомлять о новых заявках
            </label>
          </div>

          {telegramStatusMsg && (
            <div
              className={`mt-4 flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs ${
                telegramStatusMsg.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                  : 'border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300'
              }`}
            >
              {telegramStatusMsg.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />}
              <span>{telegramStatusMsg.text}</span>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleTestTelegram}
              disabled={testingTelegram}
              className="dark:border-white/15 dark:bg-navy-950 dark:text-white"
            >
              {testingTelegram ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 text-electric-500" />}
              {t.settings.testTelegram}
            </Button>
            {!isSupabaseConfigured && (
              <span className="text-[11px] text-amber-700 dark:text-amber-300">
                Требуется подключение Supabase (.env) и деплой Edge Function.
              </span>
            )}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button type="submit" variant="electric" size="lg">
            <Save className="h-4 w-4" />
            {t.common.save}
          </Button>
        </div>
      </form>

      <Separator className="dark:bg-white/10" />

      {/* Danger Zone */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50/70 p-6 dark:border-red-500/30 dark:bg-red-500/10 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-base font-bold text-red-900 dark:text-red-300">
            {t.settings.resetDemo}
          </h3>
          <p className="mt-1 text-xs text-red-700/80 dark:text-red-200/75">
            Восстановит исходные 12 товаров, демо-заказы, заявки и настройки по умолчанию в локальном режиме.
          </p>
        </div>
        <Button variant="destructive" onClick={() => setResetDialogOpen(true)}>
          <RotateCcw className="h-4 w-4" />
          {t.settings.resetDemo}
        </Button>
      </section>

      <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <DialogContent className="max-w-md dark:border-white/15 dark:bg-navy-900 dark:text-white">
          <DialogHeader>
            <DialogTitle className="dark:text-white">Сбросить все демо-данные?</DialogTitle>
            <DialogDescription className="dark:text-slate-400">
              Все локальные изменения товаров, заказов, заявок и настроек будут заменены исходными данными.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setResetDialogOpen(false)} className="dark:border-white/15 dark:bg-navy-950 dark:text-white">
              {t.common.cancel}
            </Button>
            <Button variant="destructive" onClick={handleResetDemo}>
              Подтвердить сброс
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
