import { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  FileText,
  Images,
  X,
} from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import type { LayoutOutletContext } from '@/components/layout/Layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { PROJECT_ITEMS, type ProjectCategory } from '@/data/projects';
import { useSiteI18n } from '@/hooks/useSiteI18n';
import { cn } from '@/lib/utils';

const CATEGORY_ORDER: ProjectCategory[] = ['all', 'fans', 'heaters', 'cooling-pads', 'bio-coolers'];

export function ProjectsPage() {
  const { openQuoteModal } = useOutletContext<LayoutOutletContext>();
  const { lang, s } = useSiteI18n();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECT_ITEMS;
    return PROJECT_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const currentItem = lightboxIndex !== null ? filteredProjects[lightboxIndex] ?? null : null;

  const goPrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev - 1 + filteredProjects.length) % filteredProjects.length;
    });
  };

  const goNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev + 1) % filteredProjects.length;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const getFilterLabel = (cat: ProjectCategory) => {
    switch (cat) {
      case 'fans':
        return s.projects.filterFans;
      case 'heaters':
        return s.projects.filterHeaters;
      case 'cooling-pads':
        return s.projects.filterPads;
      case 'bio-coolers':
        return s.projects.filterBio;
      case 'all':
      default:
        return s.projects.filterAll;
    }
  };

  return (
    <div className="min-h-screen bg-graphite-50 pb-16">
      <PageHero
        eyebrow={s.projects.eyebrow}
        title={s.projects.title}
        description={s.projects.desc}
        breadcrumbs={[{ label: s.nav.projects }]}
      >
        <div className="rounded-lg border border-white/15 bg-navy-950/60 px-4 py-3 text-right backdrop-blur-sm">
          <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
            {s.projects.photosLabel}
          </div>
          <div className="flex items-center justify-end gap-2 font-mono text-2xl font-bold text-electric-400">
            <Images className="h-5 w-5" />
            {filteredProjects.length}
          </div>
        </div>
      </PageHero>

      <div className="industrial-container pt-8">
        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-graphite-200 bg-white p-3 shadow-sm">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_ORDER.map((cat) => {
              const count =
                cat === 'all'
                  ? PROJECT_ITEMS.length
                  : PROJECT_ITEMS.filter((p) => p.category === cat).length;
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm',
                    active
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-graphite-100 text-graphite-700 hover:bg-graphite-200'
                  )}
                >
                  <span>{getFilterLabel(cat)}</span>
                  <span
                    className={cn(
                      'rounded px-1.5 py-0.5 font-mono text-[10px]',
                      active ? 'bg-electric-500/20 text-electric-300' : 'bg-white text-graphite-500'
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <Button variant="electric" size="sm" onClick={() => openQuoteModal()}>
            <FileText className="h-4 w-4" />
            {s.projects.ctaSimilar}
          </Button>
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: idx * 0.04 }}
              className="group card-industrial flex flex-col overflow-hidden bg-white"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-navy-950 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
                aria-label={`${s.projects.openPhoto}: ${item.title[lang]}`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title[lang]}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-85" />
                <div className="absolute left-3 top-3">
                  <Badge variant="electricSolid" className="text-[10px]">
                    {item.objectType[lang]}
                  </Badge>
                </div>
                <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-navy-950/70 text-white opacity-90 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:text-electric-400">
                  <Expand className="h-4 w-4" />
                </div>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-lg font-bold text-navy-950 transition-colors group-hover:text-electric-600">
                  {item.title[lang]}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite-600">
                  {item.description[lang]}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-graphite-100 pt-3">
                  {item.equipment.map((eq) => (
                    <Badge key={eq} variant="secondary" className="font-mono text-[10px] normal-case">
                      {eq}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-2xl border border-electric-500/30 bg-navy-900 p-8 text-white shadow-industrial md:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="spec-label mb-2 text-electric-400">{s.projects.ctaEyebrow}</div>
              <h2 className="font-display text-2xl font-extrabold text-white md:text-3xl">
                {s.projects.ctaTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-300 md:text-base">{s.projects.ctaDesc}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button variant="electric" size="lg" onClick={() => openQuoteModal()}>
                {s.projects.ctaSimilar}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outlineLight" size="lg" asChild>
                <Link to="/catalog">{s.home.ctaCatalog}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog
        open={currentItem !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}
      >
        <DialogContent className="max-w-5xl overflow-hidden border-white/10 bg-navy-950 p-0 text-white [&>button]:hidden">
          {currentItem && (
            <div className="flex flex-col">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-3 min-w-0">
                  <Badge variant="electricSolid" className="shrink-0 text-[10px]">
                    {currentItem.objectType[lang]}
                  </Badge>
                  <DialogTitle className="truncate font-display text-sm font-bold text-white sm:text-base">
                    {currentItem.title[lang]}
                  </DialogTitle>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs text-slate-400">
                    {(lightboxIndex ?? 0) + 1} / {filteredProjects.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close"
                    className="rounded-md p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="relative flex items-center justify-center bg-black/80">
                <img
                  src={currentItem.imageUrl}
                  alt={currentItem.title[lang]}
                  className="max-h-[68vh] w-full object-contain"
                />

                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-navy-950/75 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-electric-500 hover:text-navy-950"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-navy-950/75 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-electric-500 hover:text-navy-950"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-4 border-t border-white/10 bg-navy-900 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5">
                  <p className="text-sm text-slate-200">{currentItem.description[lang]}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {currentItem.equipment.map((eq) => (
                      <Badge key={eq} variant="dark" className="font-mono text-[10px]">
                        {eq}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button
                  variant="electric"
                  size="sm"
                  className="shrink-0"
                  onClick={() => {
                    const title = currentItem.title[lang];
                    setLightboxIndex(null);
                    openQuoteModal({ sku: currentItem.id.toUpperCase(), name: title });
                  }}
                >
                  {s.projects.ctaSimilar}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
