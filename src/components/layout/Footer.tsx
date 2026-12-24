import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { AirfanLogo } from '@/components/brand/AirfanLogo';
import { Button } from '@/components/ui/button';
import { SEED_CATEGORIES } from '@/data/catalog';
import { COMPANY_INFO } from '@/lib/constants';

interface FooterProps {
  onOpenQuote: () => void;
}

export function Footer({ onOpenQuote }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-slate-300">
      <div className="industrial-container py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" aria-label="AIRFAN — на главную">
              <AirfanLogo variant="light" showTagline />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Промышленное и коммерческое вентиляционное оборудование с инженерным подбором, официальной гарантией и отгрузкой со склада в Ташкенте.
            </p>
            <div className="inline-flex items-center gap-2 rounded border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200">
              <ShieldCheck className="h-4 w-4 text-electric-400" />
              ISO 9001:2015 · CE · Работаем с НДС 12%
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-white">
              Каталог оборудования
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SEED_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/catalog?category=${category.slug}`}
                    className="transition-colors hover:text-electric-400"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Navigation */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-white">
              Компания и сервис
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/catalog" className="transition-colors hover:text-electric-400">
                  Весь каталог вентиляторов
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-electric-400">
                  О компании AIRFAN
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="transition-colors hover:text-electric-400">
                  Региональные склады и контакты
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-electric-400">
                  Корзина и расчёт заказа
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-1 text-electric-400 transition-colors hover:text-electric-300"
                >
                  Запросить коммерческое предложение
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="space-y-4">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Отдел B2B-продаж
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-start gap-2.5 text-white transition-colors hover:text-electric-400"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                <div>
                  <div className="font-mono font-semibold">{COMPANY_INFO.phone}</div>
                  <div className="text-xs text-slate-400">{COMPANY_INFO.schedule}</div>
                </div>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-electric-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-electric-400" />
                {COMPANY_INFO.email}
              </a>
              <div className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                <span>{COMPANY_INFO.address}</span>
              </div>
            </div>
            <Button variant="electric" size="sm" onClick={onOpenQuote} className="w-full">
              Инженерный подбор оборудования
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="border-t border-white/10 bg-navy-950">
        <div className="industrial-container flex flex-col items-start justify-between gap-3 py-5 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>
            © {year} {COMPANY_INFO.legalName}. Все права защищены. ИНН: {COMPANY_INFO.inn}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>Цены указаны в UZS с учётом НДС 12%</span>
            <Link to="/admin" className="font-mono text-slate-400 transition-colors hover:text-electric-400">
              Admin
            </Link>
            <span className="font-mono text-slate-600">AIRFAN v2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

