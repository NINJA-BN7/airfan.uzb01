import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Warehouse,
} from 'lucide-react';
import { toast } from 'sonner';
import { PageHero } from '@/components/shared/PageHero';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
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
import { FAQ_ITEMS } from '@/data/catalog';
import { COMPANY_INFO, REGIONAL_BRANCHES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { submitInquiry } from '@/services/inquiryService';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Укажите имя (минимум 2 символа)'),
  phone: z
    .string()
    .trim()
    .min(9, 'Укажите корректный номер телефона')
    .regex(/^[+\d\s()-]{9,20}$/, 'Некорректный формат телефона'),
  email: z.string().trim().email('Некорректный email').or(z.literal('')).optional(),
  company: z.string().trim().optional(),
  topic: z.enum(['consultation', 'quote', 'partnership', 'service']),
  message: z.string().trim().min(8, 'Опишите ваш вопрос подробнее (минимум 8 символов)'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactsPage() {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(REGIONAL_BRANCHES[0].id);
  const [sent, setSent] = useState(false);

  const branch = REGIONAL_BRANCHES.find((b) => b.id === selectedBranchId) ?? REGIONAL_BRANCHES[0];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      phone: '+998 ',
      email: '',
      company: '',
      topic: 'consultation',
      message: '',
    },
  });

  const topicValue = watch('topic');

  const onSubmit = async (values: ContactFormValues) => {
    try {
      await submitInquiry({
        name: values.name,
        phone: values.phone,
        email: values.email || undefined,
        company: values.company || undefined,
        topic: values.topic,
        message: values.message,
      });
      setSent(true);
      toast.success('Сообщение отправлено', {
        description: 'Наш инженер свяжется с вами в ближайшее рабочее время.',
      });
      reset();
    } catch {
      toast.error('Не удалось отправить сообщение. Попробуйте ещё раз.');
    }
  };

  const mapUrl = `https://www.openstreetmap.org/?mlat=${branch.coords.lat}&mlon=${branch.coords.lng}#map=14/${branch.coords.lat}/${branch.coords.lng}`;

  return (
    <div className="bg-graphite-50 pb-16">
      <PageHero
        eyebrow="Контакты и склады"
        title="Свяжитесь с инженерным отделом AIRFAN"
        description="Офис и центральный склад в Ташкенте, а также региональные представительства по всему Узбекистану. Отвечаем на запросы B2B и заявки на расчёт в течение 30 минут."
        breadcrumbs={[{ label: 'Контакты' }]}
      />

      <div className="industrial-container pt-10">
        {/* Top Quick Contacts */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
            className="card-industrial flex items-start gap-4 p-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-electric-400">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <div className="spec-label">Отдел продаж</div>
              <div className="mt-1 font-mono text-sm font-bold text-navy-950">{COMPANY_INFO.phone}</div>
              <div className="mt-0.5 text-xs text-graphite-500">Многоканальный</div>
            </div>
          </a>

          <a href={`mailto:${COMPANY_INFO.email}`} className="card-industrial flex items-start gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-electric-400">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <div className="spec-label">Для заявок и КП</div>
              <div className="mt-1 text-sm font-bold text-navy-950">{COMPANY_INFO.email}</div>
              <div className="mt-0.5 text-xs text-graphite-500">Ответ до 1 раб. дня</div>
            </div>
          </a>

          <div className="card-industrial flex items-start gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-electric-400">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <div className="spec-label">График работы</div>
              <div className="mt-1 text-sm font-bold text-navy-950">Пн–Сб: 09:00–18:00</div>
              <div className="mt-0.5 text-xs text-graphite-500">Вс: выходной</div>
            </div>
          </div>

          <div className="card-industrial flex items-start gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-electric-400">
              <Warehouse className="h-5 w-5" />
            </div>
            <div>
              <div className="spec-label">Центральный склад</div>
              <div className="mt-1 text-sm font-bold text-navy-950">2 400 м² · Сергели</div>
              <div className="mt-0.5 text-xs text-graphite-500">Самовывоз и погрузка</div>
            </div>
          </div>
        </div>

        {/* Regional Branches + Contact Form */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Branches Selector */}
          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-2xl border border-graphite-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-extrabold text-navy-950">Филиалы и склады</h2>
              <p className="mt-1 text-sm text-graphite-600">Выберите город для просмотра адреса и графика отгрузки.</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {REGIONAL_BRANCHES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedBranchId(item.id)}
                    className={cn(
                      'rounded-md border px-3.5 py-2 text-xs font-semibold transition-all',
                      selectedBranchId === item.id
                        ? 'border-electric-500 bg-navy-900 text-white'
                        : 'border-graphite-200 bg-graphite-50 text-graphite-700 hover:border-graphite-400'
                    )}
                  >
                    {item.city.split(' ')[0]}
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-graphite-200 bg-graphite-50 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-950">{branch.city}</h3>
                    <p className="mt-1 flex items-start gap-2 text-sm text-graphite-600">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" />
                      {branch.address}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 border-t border-graphite-200 pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <div className="spec-label">Телефон</div>
                    <a
                      href={`tel:${branch.phone.replace(/\s/g, '')}`}
                      className="mt-0.5 block font-mono text-sm font-semibold text-navy-900 hover:text-electric-600"
                    >
                      {branch.phone}
                    </a>
                  </div>
                  <div>
                    <div className="spec-label">Email</div>
                    <a
                      href={`mailto:${branch.email}`}
                      className="mt-0.5 block text-sm font-semibold text-navy-900 hover:text-electric-600"
                    >
                      {branch.email}
                    </a>
                  </div>
                  <div>
                    <div className="spec-label">Часы работы</div>
                    <div className="mt-0.5 text-sm font-medium text-navy-900">{branch.hours}</div>
                  </div>
                  <div>
                    <div className="spec-label">Площадь склада</div>
                    <div className="mt-0.5 font-mono text-sm font-medium text-navy-900">
                      {branch.warehouseArea} · {branch.stockInfo}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={mapUrl} target="_blank" rel="noreferrer">
                      Открыть на карте
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Interactive stylized coordinate panel */}
            <div className="overflow-hidden rounded-2xl border border-navy-800 bg-navy-900 p-6 text-white">
              <div className="tech-grid-dark rounded-xl border border-white/10 bg-navy-950/70 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric-400">
                    GPS Координаты склада
                  </span>
                  <span className="font-mono text-xs text-slate-300">
                    {branch.coords.lat.toFixed(4)}° N, {branch.coords.lng.toFixed(4)}° E
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  Удобный заезд для большегрузного транспорта и бесплатная погрузка оборудования на объекте.
                </p>
                <div className="mt-4 text-xs text-slate-400">
                  Юр. лицо: {COMPANY_INFO.legalName} · ИНН: {COMPANY_INFO.inn}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-graphite-200 bg-white p-6 shadow-sm md:p-8">
              {sent ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy-950">Спасибо за обращение!</h3>
                  <p className="mt-2 max-w-md text-sm text-graphite-600">
                    Ваша заявка зарегистрирована. Инженер AIRFAN свяжется с вами для уточнения технических деталей.
                  </p>
                  <Button variant="electric" className="mt-6" onClick={() => setSent(false)}>
                    Отправить ещё один запрос
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-extrabold text-navy-950">Обратная связь</h2>
                  <p className="mt-1 text-sm text-graphite-600">
                    Оставьте заявку на подбор оборудования, расчёт КП или сервисное обслуживание.
                  </p>

                  <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-name">Ваше имя *</Label>
                        <Input id="contact-name" placeholder="Тимур Абдуллаев" {...register('name')} />
                        {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-phone">Телефон *</Label>
                        <Input id="contact-phone" placeholder="+998 90 123 45 67" {...register('phone')} />
                        {errors.phone && <p className="text-xs text-red-600">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-email">Email</Label>
                        <Input id="contact-email" type="email" placeholder="info@company.uz" {...register('email')} />
                        {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-company">Компания</Label>
                        <Input id="contact-company" placeholder="ООО «Название»" {...register('company')} />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label>Тема обращения</Label>
                      <Select
                        value={topicValue}
                        onValueChange={(value) => setValue('topic', value as ContactFormValues['topic'])}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="consultation">Инженерный подбор вентилятора</SelectItem>
                          <SelectItem value="quote">Запрос коммерческого предложения с НДС</SelectItem>
                          <SelectItem value="partnership">Сотрудничество / дилерство</SelectItem>
                          <SelectItem value="service">Гарантийный и постгарантийный сервис</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-message">Сообщение *</Label>
                      <Textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Опишите тип объекта, площадь, требуемую производительность или артикулы..."
                        {...register('message')}
                      />
                      {errors.message && <p className="text-xs text-red-600">{errors.message.message}</p>}
                    </div>

                    <Button type="submit" variant="electric" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Отправка...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Отправить заявку
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <section className="mt-14 rounded-2xl border border-graphite-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <div className="spec-label mb-1 text-electric-600">Частые вопросы</div>
            <h2 className="font-display text-2xl font-extrabold text-navy-950 md:text-3xl">
              Условия поставки, оплаты и гарантии
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, idx) => (
              <AccordionItem key={item.question} value={`faq-${idx}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
    </div>
  );
}

