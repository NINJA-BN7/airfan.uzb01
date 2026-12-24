import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Clock,
  FileText,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  X,
} from 'lucide-react';
import { AirfanLogo } from '@/components/brand/AirfanLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useCart } from '@/context/CartContext';
import { COMPANY_INFO } from '@/lib/constants';
import { formatUZS } from '@/lib/format';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/about', label: 'О компании' },
  { to: '/contacts', label: 'Контакты' },
];

interface HeaderProps {
  onOpenQuote: () => void;
}

export function Header({ onOpenQuote }: HeaderProps) {
  const { totalItems, subtotalUzs, setDrawerOpen } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchValue.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/catalog?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/catalog');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-navy-800/80 bg-navy-900/95 text-white backdrop-blur-md">
      {/* Top Utility Bar */}
      <div className="hidden border-b border-white/10 bg-navy-950/90 lg:block">
        <div className="industrial-container flex h-9 items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-electric-400" />
              Ташкент · Доставка по всему Узбекистану
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-electric-400" />
              {COMPANY_INFO.schedule}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-electric-400"
            >
              <Mail className="h-3.5 w-3.5" />
              {COMPANY_INFO.email}
            </a>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-white transition-colors hover:text-electric-400"
            >
              <Phone className="h-3.5 w-3.5 text-electric-400" />
              {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="industrial-container flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="group shrink-0" aria-label="AIRFAN — на главную">
          <AirfanLogo variant="light" showTagline />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-4 py-2 text-sm font-semibold transition-colors',
                  isActive
                    ? 'bg-white/10 text-electric-400'
                    : 'text-slate-200 hover:bg-white/5 hover:text-white'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            type="button"
            variant="ghostLight"
            size="icon"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Закрыть поиск' : 'Открыть поиск'}
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </Button>

          <Button
            type="button"
            variant="outlineLight"
            size="sm"
            onClick={onOpenQuote}
            className="hidden h-10 xl:inline-flex"
          >
            <FileText className="h-4 w-4 text-electric-400" />
            Запросить КП
          </Button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Открыть корзину"
            className="inline-flex h-10 items-center gap-2.5 rounded-md border border-electric-500/40 bg-electric-500/15 px-3 text-sm font-semibold text-white transition-all hover:bg-electric-500 hover:text-navy-950"
          >
            <div className="relative">
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-electric-400 px-1 font-mono text-[10px] font-bold text-navy-950">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="hidden font-mono text-xs sm:inline">
              {totalItems > 0 ? formatUZS(subtotalUzs) : 'Корзина'}
            </span>
          </button>

          <Button
            type="button"
            variant="ghostLight"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Открыть меню"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-navy-950/95">
          <div className="industrial-container py-3">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  autoFocus
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Поиск по модели, артикулу (AF-AX-400) или типу вентилятора..."
                  className="h-11 border-white/15 bg-navy-850 pl-10 text-white placeholder:text-slate-400 focus-visible:border-electric-400"
                />
              </div>
              <Button type="submit" variant="electric" className="h-11 px-5">
                Найти
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Menu Sheet */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent
          side="left"
          className="border-r border-navy-800 bg-navy-900 text-white"
          closeClassName="text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <SheetHeader className="text-left">
            <SheetTitle className="text-white">
              <AirfanLogo variant="light" showTagline />
            </SheetTitle>
          </SheetHeader>

          <form onSubmit={handleSearchSubmit} className="mt-6 flex gap-2">
            <Input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Поиск модели..."
              className="border-white/15 bg-navy-800 text-white placeholder:text-slate-400"
            />
            <Button type="submit" variant="electric" size="icon" aria-label="Найти">
              <Search className="h-4 w-4" />
            </Button>
          </form>

          <nav className="mt-6 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-4 py-3 text-base font-semibold transition-colors',
                    isActive
                      ? 'bg-electric-500/15 text-electric-400'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-md px-4 py-3 text-base font-semibold text-slate-200 hover:bg-white/5 hover:text-white"
            >
              <span>Корзина</span>
              {totalItems > 0 && (
                <span className="rounded bg-electric-500 px-2 py-0.5 font-mono text-xs font-bold text-navy-950">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>

          <div className="mt-auto space-y-4 border-t border-white/10 pt-6">
            <Button
              type="button"
              variant="electric"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
            >
              <FileText className="h-4 w-4" />
              Запросить КП с НДС
            </Button>

            <div className="space-y-2 text-xs text-slate-300">
              <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 font-mono text-sm text-white">
                <Phone className="h-4 w-4 text-electric-400" />
                {COMPANY_INFO.phone}
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-electric-400" />
                {COMPANY_INFO.address}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-electric-400" />
                {COMPANY_INFO.schedule}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

