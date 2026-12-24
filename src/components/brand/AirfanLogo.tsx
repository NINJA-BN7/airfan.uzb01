import { cn } from '@/lib/utils';

interface AirfanLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  compact?: boolean;
  className?: string;
}

export function AirfanLogo({
  variant = 'light',
  showTagline = false,
  compact = false,
  className,
}: AirfanLogoProps) {
  const isLightText = variant === 'light';

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <div
        className={cn(
          'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105',
          isLightText
            ? 'border-electric-500/40 bg-navy-800 shadow-[0_0_20px_-6px_rgba(0,174,239,0.55)]'
            : 'border-navy-800/15 bg-navy-900 shadow-sm'
        )}
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="15" stroke="#00AEEF" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M20 20C20 13.5 25 7.5 29 8.5C30.5 11.5 27.5 17 20 20Z" fill="#00AEEF" />
          <path d="M20 20C26.5 20 32.5 25 31.5 29C28.5 30.5 23 27.5 20 20Z" fill="#FFFFFF" />
          <path d="M20 20C20 26.5 15 32.5 11 31.5C9.5 28.5 12.5 23 20 20Z" fill="#00AEEF" />
          <path d="M20 20C13.5 20 7.5 15 8.5 11C11.5 9.5 17 12.5 20 20Z" fill="#FFFFFF" />
          <circle cx="20" cy="20" r="3.4" fill="#060D1A" stroke="#00AEEF" strokeWidth="1.8" />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display text-xl font-extrabold tracking-[0.12em]',
              isLightText ? 'text-white' : 'text-navy-950'
            )}
          >
            AIR<span className="text-electric-500">FAN</span>
          </span>
          {showTagline && (
            <span
              className={cn(
                'mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.22em]',
                isLightText ? 'text-slate-400' : 'text-graphite-500'
              )}
            >
              Industrial Systems
            </span>
          )}
        </div>
      )}
    </div>
  );
}

