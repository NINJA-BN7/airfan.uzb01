import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Factory,
  Globe2,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import type { LayoutOutletContext } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useSiteI18n } from '@/hooks/useSiteI18n';
import { COMPANY_INFO, REGIONAL_BRANCHES } from '@/lib/constants';

const MILESTONES = [
  {
    year: '2011',
    title: 'Основание инженерной компании',
    text: 'Первые поставки промышленных осевых и радиальных вентиляторов для производственных цехов Ташкента.',
  },
  {
    year: '2016',
    title: 'Запуск собственного склада и сервиса',
    text: 'Открыт логистический комплекс площадью 2 400 м² в Сергелийском районе с сервисным участком балансировки.',
  },
  {
    year: '2021',
    title: 'Региональная экспансия и B2B-портал',
    text: 'Представительства в Самарканде, Бухаре, Навои и Фергане. Свыше 300 реализованных коммерческих объектов.',
  },
  {
    year: '2026',
    title: 'Цифровая экосистема AIRFAN',
    text: 'Онлайн-каталог с точными техническими паспортами, автоматизированным заказом для юрлиц и BMS-интеграцией.',
  },
];

const CERTIFICATES = [
  {
    code: 'ISO 9001:2015',
    title: 'Система менеджмента качества',
    description: 'Контроль каждой партии оборудования на герметичность, вибрацию и соответствие заявленным характеристикам.',
  },
  {
    code: 'CE / EN 12101',
    title: 'Европейские директивы безопасности',
    description: 'Электробезопасность и энергоэффективность двигателей классов IE2 / IE3 / EC.',
  },
  {
    code: 'AMCA 210',
    title: 'Аэродинамические испытания',
    description: 'Подтверждённые графики «расход — статическое давление» и акустические характеристики в дБА.',
  },
];

export function AboutPage() {
  const { openQuoteModal } = useOutletContext<LayoutOutletContext>();
  const { s } = useSiteI18n();

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={s.about.eyebrow}
        title={s.about.title}
        description={`С ${COMPANY_INFO.foundedYear} года проектируем, поставляем и обслуживаем надёжные системы воздухообмена для заводов, логистических терминалов, ТРЦ и объектов HoReCa.`}
        breadcrumbs={[{ label: s.about.eyebrow }]}
      >
        <Button variant="electric" size="lg" onClick={() => openQuoteModal()}>
          {s.about.cta}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </PageHero>

      {/* Company Overview */}
      <section className="industrial-section">
        <div className="industrial-container grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-6">
            <div className="spec-label text-electric-600">{s.about.missionLabel}</div>
            <h2 className="font-display text-3xl font-extrabold text-navy-950 md:text-4xl">
              {s.about.missionTitle}
            </h2>
            <p className="text-sm leading-relaxed text-graphite-600 md:text-base">
              Мы создаём решения, которые снижают эксплуатационные расходы предприятий до 35% и стабильно работают в жарком резко континентальном климате Центральной Азии при температурах от −30 до +65 °C.
            </p>
            <p className="text-sm leading-relaxed text-graphite-600 md:text-base">
              В штате AIRFAN работают инженеры-проектировщики HVAC, специалисты по автоматизации и сертифицированные сервисные механики. Мы сопровождаем клиента от подбора оборудования по чертежам до пусконаладки и гарантийного сервиса.
            </p>

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              {[
                'Официальный импорт и сертификация',
                'Договор и ЭСФ с НДС 12%',
                'Собственный склад запчастей',
                'Подбор аналогов за 1 день',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-electric-500" />
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-navy-800 bg-navy-950 shadow-industrial-lg">
              <img
                src="/images/hero-fan.jpg"
                alt="Производственные мощности AIRFAN"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-navy-900/95 p-5 text-white">
                <div>
                  <div className="font-mono text-2xl font-bold text-electric-400">450+</div>
                  <div className="text-[11px] text-slate-400">объектов сдано</div>
                </div>
                <div className="pl-4">
                  <div className="font-mono text-2xl font-bold text-electric-400">320+</div>
                  <div className="text-[11px] text-slate-400">позиций на складе</div>
                </div>
                <div className="pl-4">
                  <div className="font-mono text-2xl font-bold text-electric-400">5</div>
                  <div className="text-[11px] text-slate-400">филиалов по РУз</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Strip */}
      <section className="border-y border-graphite-200 bg-graphite-50 py-14">
        <div className="industrial-container grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Compass, title: 'Инжиниринг', text: 'Расчёт кратности воздухообмена и подбор трассы воздуховодов.' },
            { icon: Factory, title: 'Комплектация', text: 'От одиночных вентиляторов до шкафов автоматики и частотников.' },
            { icon: Truck, title: 'Логистика', text: 'Оперативная отгрузка по Ташкенту и во все области республики.' },
            { icon: Users, title: 'B2B-партнёрство', text: 'Специальные условия для монтажных компаний и застройщиков.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-xl border border-graphite-200 bg-white p-6">
                <Icon className="mb-3 h-7 w-7 text-electric-600" />
                <h3 className="font-display text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-1.5 text-sm text-graphite-600">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Timeline */}
      <section className="industrial-section">
        <div className="industrial-container">
          <div className="mb-10 max-w-2xl">
            <div className="spec-label mb-2 text-electric-600">{s.about.historyLabel}</div>
            <h2 className="font-display text-3xl font-extrabold text-navy-950 md:text-4xl">
              {s.about.historyTitle}
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((step) => (
              <div
                key={step.year}
                className="relative rounded-xl border border-graphite-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-3 inline-flex rounded bg-navy-900 px-3 py-1 font-mono text-sm font-bold text-electric-400">
                  {step.year}
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="industrial-section bg-navy-900 text-white">
        <div className="industrial-container">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="spec-label mb-2 text-electric-400">{s.about.certsLabel}</div>
              <h2 className="font-display text-3xl font-extrabold text-white md:text-4xl">
                {s.about.certsTitle}
              </h2>
            </div>
            <Award className="hidden h-10 w-10 text-electric-400 md:block" />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CERTIFICATES.map((cert) => (
              <div key={cert.code} className="rounded-xl border border-white/10 bg-navy-850 p-6">
                <div className="mb-4 inline-flex items-center gap-2 rounded border border-electric-500/35 bg-electric-500/10 px-3 py-1 font-mono text-xs font-bold text-electric-300">
                  <ShieldCheck className="h-4 w-4" />
                  {cert.code}
                </div>
                <h3 className="font-display text-xl font-bold text-white">{cert.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{cert.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-navy-950/60 p-6">
            <div className="flex items-center gap-3">
              <Globe2 className="h-6 w-6 text-electric-400" />
              <div className="text-sm text-slate-300">
                {s.about.branchesPrefix}{' '}
                <strong className="text-white">
                  {REGIONAL_BRANCHES.map((b) => b.city.split(' ')[0]).join(', ')}
                </strong>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="electric" asChild>
                <Link to="/catalog">{s.notFound.toCatalog}</Link>
              </Button>
              <Button variant="outlineLight" asChild>
                <Link to="/contacts">{s.nav.contacts}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

