import { Link } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import { useSiteI18n } from '@/hooks/useSiteI18n';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
  className?: string;
}

export function Breadcrumbs({ items, variant = 'light', className }: BreadcrumbsProps) {
  const isDark = variant === 'dark';
  const { s } = useSiteI18n();

  return (
    <nav aria-label="Хлебные крошки" className={cn('flex flex-wrap items-center gap-1.5 text-xs', className)}>
      <Link
        to="/"
        className={cn(
          'inline-flex items-center gap-1 transition-colors',
          isDark ? 'text-slate-400 hover:text-electric-400' : 'text-graphite-500 hover:text-navy-900'
        )}
      >
        <Home className="h-3.5 w-3.5" />
        <span>{s.nav.home}</span>
      </Link>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <div key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className={cn('h-3.5 w-3.5', isDark ? 'text-slate-600' : 'text-graphite-300')} />
            {item.href && !isLast ? (
              <Link
                to={item.href}
                className={cn(
                  'transition-colors',
                  isDark ? 'text-slate-400 hover:text-electric-400' : 'text-graphite-500 hover:text-navy-900'
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span className={cn('font-medium', isDark ? 'text-white' : 'text-navy-900')}>{item.label}</span>
            )}
          </div>
        );
      })}
    </nav>
  );
}

