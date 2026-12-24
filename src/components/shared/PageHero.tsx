import { motion } from 'framer-motion';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, breadcrumbs, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-navy-800 bg-navy-900 text-white">
      <div className="tech-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-navy-radial" />
      <div className="industrial-container relative py-10 md:py-14">
        <Breadcrumbs items={breadcrumbs} variant="dark" className="mb-5" />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            {eyebrow && (
              <div className="mb-3 inline-flex items-center gap-2 rounded border border-electric-500/30 bg-electric-500/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-electric-300">
                <span className="h-1.5 w-1.5 rounded-full bg-electric-400" />
                {eyebrow}
              </div>
            )}
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl lg:text-[42px] lg:leading-[1.12]">
              {title}
            </h1>
            {description && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">{description}</p>}
          </div>
          {children && <div className="shrink-0">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}

