import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShoppingBag,
  Sun,
} from 'lucide-react';
import { toast } from 'sonner';
import { AirfanLogo } from '@/components/brand/AirfanLogo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useAdminAuth } from '@/admin/context/AdminAuthContext';
import { useAdminI18n } from '@/admin/context/AdminI18nContext';
import { useAdminStore } from '@/admin/context/AdminStoreContext';
import { useAdminTheme } from '@/admin/context/AdminThemeContext';
import type { AdminLang } from '@/types/admin';
import { cn } from '@/lib/utils';

export function AdminLayout() {
  const { user, logout, authMode } = useAdminAuth();
  const { lang, setLang, t } = useAdminI18n();
  const { isDark, toggleTheme } = useAdminTheme();
  const { orders, inquiries, dataSource } = useAdminStore();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Sync dark class onto documentElement while inside /admin so Radix portals match theme
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    return () => {
      root.classList.remove('dark');
    };
  }, [isDark]);

  const newOrdersCount = orders.filter((o) => o.status === 'new').length;
  const newInquiriesCount = inquiries.filter((i) => (i.status ?? 'new') === 'new').length;

  const navItems = [
    { to: '/admin', label: t.nav.dashboard, icon: LayoutDashboard, end: true, badge: 0 },
    { to: '/admin/products', label: t.nav.products, icon: Package, end: false, badge: 0 },
    { to: '/admin/orders', label: t.nav.orders, icon: ShoppingBag, end: false, badge: newOrdersCount },
    { to: '/admin/inquiries', label: t.nav.inquiries, icon: Inbox, end: false, badge: newInquiriesCount },
    { to: '/admin/analytics', label: t.nav.analytics, icon: BarChart3, end: false, badge: 0 },
    { to: '/admin/settings', label: t.nav.settings, icon: Settings, end: false, badge: 0 },
  ];

  const handleLogout = async () => {
    await logout();
    toast.info('Вы вышли из панели управления');
    navigate('/admin/login', { replace: true });
  };

  const sidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-navy-950 text-slate-200">
      {/* Brand header */}
      <div
        className={cn(
          'flex h-[68px] shrink-0 items-center border-b border-white/10 px-4',
          collapsed && !isMobile ? 'justify-center' : 'justify-between'
        )}
      >
        <Link to="/admin" onClick={() => setMobileOpen(false)} className="group">
          <AirfanLogo variant="light" compact={collapsed && !isMobile} showTagline />
        </Link>
        {!isMobile && !collapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Свернуть меню"
            className="rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Expand toggle when collapsed */}
      {!isMobile && collapsed && (
        <div className="flex justify-center border-b border-white/10 py-2">
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-label="Развернуть меню"
            className="rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              title={collapsed && !isMobile ? item.label : undefined}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-all',
                  collapsed && !isMobile ? 'justify-center px-2' : '',
                  isActive
                    ? 'bg-electric-500/15 text-electric-400 shadow-[inset_0_0_0_1px_rgba(0,174,239,0.28)]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                )
              }
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {(!collapsed || isMobile) && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge > 0 && (
                    <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-electric-500 px-1.5 font-mono text-[10px] font-bold text-navy-950">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {collapsed && !isMobile && item.badge > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-electric-400" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Footer Links */}
      <div className="space-y-1.5 border-t border-white/10 p-3">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-electric-400',
            collapsed && !isMobile ? 'justify-center px-2' : ''
          )}
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          {(!collapsed || isMobile) && <span>{t.nav.storefront}</span>}
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className={cn(
            'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300',
            collapsed && !isMobile ? 'justify-center px-2' : ''
          )}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {(!collapsed || isMobile) && <span>{t.nav.logout}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-graphite-50 text-navy-950 transition-colors dark:bg-[#070E1C] dark:text-slate-100">
      {/* Fixed Desktop Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-30 hidden border-r border-white/10 transition-all duration-300 lg:block',
          collapsed ? 'w-[76px]' : 'w-[252px]'
        )}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Sidebar Drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          className="w-[260px] border-r border-white/10 bg-navy-950 p-0 text-white"
          closeClassName="text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Меню администратора</SheetTitle>
          </SheetHeader>
          {sidebarContent(true)}
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div
        className={cn(
          'flex min-h-screen flex-col transition-all duration-300',
          collapsed ? 'lg:pl-[76px]' : 'lg:pl-[252px]'
        )}
      >
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between gap-4 border-b border-graphite-200 bg-white/90 px-4 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-navy-900/90 sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="lg:hidden dark:text-slate-200 dark:hover:bg-white/10"
              onClick={() => setMobileOpen(true)}
              aria-label="Открыть меню"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div>
              <div className="font-display text-base font-extrabold leading-tight text-navy-950 dark:text-white">
                {t.topbar.panelTitle}
              </div>
              <div className="hidden text-xs text-graphite-500 dark:text-slate-400 sm:block">
                {t.topbar.searchHint}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span
              className={cn(
                'hidden items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider sm:inline-flex',
                dataSource === 'supabase' && authMode === 'supabase'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300'
                  : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300'
              )}
            >
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  dataSource === 'supabase' && authMode === 'supabase' ? 'bg-emerald-500' : 'bg-amber-500'
                )}
              />
              {dataSource === 'supabase' ? 'Supabase Live' : 'Local Demo'}
            </span>

            {/* Language switcher RU / UZ / EN */}
            <div className="flex items-center rounded-lg border border-graphite-200 bg-graphite-50 p-0.5 dark:border-white/10 dark:bg-navy-950">
              {(['ru', 'uz', 'en'] as AdminLang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={cn(
                    'rounded-md px-2 py-1 font-mono text-[11px] font-bold uppercase transition-all',
                    lang === code
                      ? 'bg-navy-900 text-white shadow-sm dark:bg-electric-500 dark:text-navy-950'
                      : 'text-graphite-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
                  )}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? t.topbar.lightMode : t.topbar.darkMode}
              aria-label={isDark ? t.topbar.lightMode : t.topbar.darkMode}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-graphite-200 bg-white text-navy-900 transition-colors hover:border-electric-500 hover:text-electric-600 dark:border-white/10 dark:bg-navy-950 dark:text-electric-400 dark:hover:bg-white/10"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* User Pill */}
            <div className="hidden items-center gap-2.5 rounded-lg border border-graphite-200 bg-graphite-50 px-3 py-1.5 dark:border-white/10 dark:bg-navy-950 md:flex">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-900 font-mono text-xs font-bold text-electric-400 dark:bg-electric-500 dark:text-navy-950">
                {(user?.username?.[0] ?? 'A').toUpperCase()}
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-navy-950 dark:text-white">{user?.username ?? 'admin'}</div>
                <div className="text-[10px] text-graphite-500 dark:text-slate-400">{t.topbar.adminRole}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

