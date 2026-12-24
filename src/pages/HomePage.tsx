import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Factory,
  Gauge,
  Headphones,
  PackageCheck,
  ShieldCheck,
  Truck,
  UtensilsCrossed,
  Warehouse,
  Wind,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/product/ProductCard';
import type { LayoutOutletContext } from '@/components/layout/Layout';
import { INDUSTRIES, SEED_CATEGORIES, SEED_PRODUCTS } from '@/data/catalog';
import { getProductImageClass, getProductImageFrameClass } from '@/lib/media';
import { fetchCategories, fetchProducts } from '@/services/catalogService';
import type { Category, Product } from '@/types/database';
import { cn } from '@/lib/utils';

const STATS = [
  { value: '15+', label: 'лет в промышленной вентиляции' },
  { value: '450+', label: 'коммерческих объектов по РУз' },
  { value: '24–36 мес', label: 'официальная гарантия и сервис' },
  { value: '2 400 м²', label: 'собственный склад в Ташкенте' },
];

const ADVANTAGES = [
  {
    icon: ShieldCheck,
    title: 'Европейский стандарт качества',
    description: 'Сертификаты ISO 9001:2015, CE и аэродинамические испытания каждой партии перед отгрузкой.',
  },
  {
    icon: Gauge,
    title: 'Точный инженерный расчёт',
    description: 'Подбираем модель по кратности воздухообмена, падению давления и акустическим требованиям объекта.',
  },
  {
    icon: Truck,
    title: 'Быстрая логистика по РУз',
    description: 'Отгрузка со склада в Ташкенте в день оплаты. Доставка собственным транспортом и ТК по всем регионам.',
  },
  {
    icon: Cpu,
    title: 'Готовность к автоматизации',
    description: 'Совместимость с частотными преобразователями AIRFAN VFD, Modbus RTU и системами BMS.',
  },
  {
    icon: PackageCheck,
    title: 'Наличие запчастей и сервиса',
    description: 'Собственный склад двигателей, крыльчаток, подшипников и плат управления без длительного ожидания.',
  },
  {
    icon: Headphones,
    title: 'Прозрачный B2B-договор с НДС',
    description: 'Счёт-фактуры через Didox / Soliq, официальный договор, паспорта изделий и гарантийные талоны.',
  },
];

const INDUSTRY_ICONS = [Warehouse, Factory, UtensilsCrossed, Building2];

export function HomePage() {
  const { openQuoteModal } = useOutletContext<LayoutOutletContext>();
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>(
    SEED_PRODUCTS.filter((p) => p.isFeatured).slice(0, 8)
  );

  useEffect(() => {
    let active = true;
    const load = () => {
      Promise.all([fetchCategories(), fetchProducts()]).then(([cats, prods]) => {
        if (!active) return;
        setCategories(cats);
        const featured = prods.filter((p) => p.isFeatured);
        setFeaturedProducts((featured.length >= 4 ? featured : prods).slice(0, 8));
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

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-fan.jpg"
            alt="Промышленная вентиляционная турбина AIRFAN"
            className="h-full w-full object-cover object-right opacity-55 lg:opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-900/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/50" />
        </div>
        <div className="tech-grid-dark pointer-events-none absolute inset-0 opacity-40" />

        <div className="industrial-container relative py-16 md:py-24 lg:py-28">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-electric-500/40 bg-navy-950/75 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-electric-300 backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-electric-400 animate-pulse" />
              B2B-поставка промышленной вентиляции · Узбекистан
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]"
            >
              Инженерные системы вентиляции <span className="text-electric-400">промышленного</span> уровня
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg"
            >
              Осевые, радиальные, канальные и крышные вентиляторы со склада в Ташкенте. Расчёт под объект, официальный договор с НДС 12% и гарантия до 36 месяцев.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button variant="electric" size="xl" asChild>
                <Link to="/catalog">
                  Перейти в каталог
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outlineLight" size="xl" onClick={() => openQuoteModal()}>
                Подобрать оборудование
              </Button>
            </motion.div>

            {/* Quick trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-electric-400" />В наличии более 320 позиций
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-electric-400" />
                Промокод B2B: <strong className="font-mono text-white">AIRFAN10</strong> (−10%)
              </span>
            </motion.div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="relative border-t border-white/10 bg-navy-950/80 backdrop-blur-md">
          <div className="industrial-container grid grid-cols-2 divide-y divide-white/10 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-4 py-6 lg:px-8">
                <div className="font-mono text-2xl font-bold text-white md:text-3xl">{stat.value}</div>
                <div className="mt-1 text-xs text-slate-400 md:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="industrial-section tech-grid-light border-b border-graphite-200 bg-graphite-50">
        <div className="industrial-container">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="spec-label mb-2 text-electric-600">Номенклатура AIRFAN</div>
              <h2 className="font-display text-3xl font-extrabold text-navy-950 md:text-4xl">
                Категории оборудования
              </h2>
            </div>
            <Button variant="outline" asChild>
              <Link to="/catalog">
                Смотреть все модели
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <Link
                  to={`/catalog?category=${category.slug}`}
                  className="group card-industrial flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-graphite-100 bg-graphite-100">
                  <div
                    className={cn(
                      'relative aspect-[16/11] overflow-hidden border-b border-graphite-100',
                      getProductImageFrameClass(category.imageUrl)
                    )}
                  >
                    <img
                      src={category.imageUrl}
                      alt={category.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      className={getProductImageClass(category.imageUrl)}
                      loading="lazy"
                    />
                    <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-navy-900/90 text-white transition-colors group-hover:bg-electric-500 group-hover:text-navy-950">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-bold text-navy-900 transition-colors group-hover:text-electric-600">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-graphite-600">
                      {category.shortDescription}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="industrial-section bg-white">
        <div className="industrial-container">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="spec-label mb-2 text-electric-600">Популярные решения</div>
              <h2 className="font-display text-3xl font-extrabold text-navy-950 md:text-4xl">
                Востребованные модели на складе
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" asChild>
                <Link to="/catalog?category=axial">Осевые</Link>
                <Link to="/catalog?category=fans">Вентиляторы</Link>
              </Button>
              <Button variant="secondary" size="sm" asChild>
                <Link to="/catalog?category=centrifugal">Радиальные</Link>
                <Link to="/catalog?category=heaters">Отопление</Link>
              </Button>
              <Button variant="secondary" size="sm" asChild>
                <Link to="/catalog?category=duct">Канальные</Link>
                <Link to="/catalog?category=bio-coolers">Био-охладители</Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link to="/catalog">
                  Весь каталог
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES / APPLICATIONS */}
      <section className="industrial-section bg-navy-900 text-white">
        <div className="industrial-container">
          <div className="mb-10 max-w-2xl">
            <div className="spec-label mb-2 text-electric-400">Отраслевые решения</div>
            <h2 className="font-display text-3xl font-extrabold text-white md:text-4xl">
              Оборудование, рассчитанное на реальные нагрузки
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry, idx) => {
              const Icon = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length];
              return (
                <Link
                  key={industry.id}
                  to={`/catalog?category=${industry.recommendedCategory}`}
                  className="group flex flex-col rounded-lg border border-white/10 bg-navy-850 p-6 transition-all duration-300 hover:border-electric-500/50 hover:bg-navy-800"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-electric-500/30 bg-electric-500/10 text-electric-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant="dark" className="font-mono text-[10px]">
                      {industry.airflowHint}
                    </Badge>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-electric-400">
                    {industry.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                    {industry.description}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-electric-400">
                    Подобрать серию
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGINEERING ADVANTAGES */}
      <section className="industrial-section bg-white">
        <div className="industrial-container">
          <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="spec-label mb-2 text-electric-600">Преимущества B2B</div>
              <h2 className="font-display text-3xl font-extrabold text-navy-950 md:text-4xl">
                Почему проектные и монтажные компании выбирают AIRFAN
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-graphite-600 lg:col-span-5 md:text-base">
              Мы не просто продаём вентиляторы — мы берём на себя аэродинамический расчёт, комплектацию автоматикой, логистику и постгарантийную поддержку.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="rounded-lg border border-graphite-200 bg-graphite-50/70 p-6 transition-all hover:border-electric-500/40 hover:bg-white hover:shadow-industrial"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-electric-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-900">{adv.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite-600">{adv.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white md:py-20">
        <div className="tech-grid-dark pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-navy-radial" />
        <div className="industrial-container relative">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-electric-500/30 bg-navy-900/80 p-8 backdrop-blur-md md:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-electric-400">
                <Wind className="h-4 w-4" />
                Бесплатный инженерный подбор
              </div>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
                Нужен расчёт вентиляции для вашего объекта или смета с НДС?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base">
                Оставьте заявку — подберём оптимальную модель по производительности и уровню шума, предложим аналоги и выставим официальное КП в течение рабочего дня.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button variant="electric" size="xl" onClick={() => openQuoteModal()}>
                <Zap className="h-5 w-5" />
                Запросить КП
              </Button>
              <Button variant="outlineLight" size="xl" asChild>
                <Link to="/contacts">Контакты и склады</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

