import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSiteI18n } from '@/hooks/useSiteI18n';

export function NotFoundPage() {
  const { s } = useSiteI18n();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-graphite-50 px-4 py-20 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-electric-400">
        <Compass className="h-8 w-8" />
      </div>
      <div className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-electric-600">
        {s.notFound.code}
      </div>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-navy-950 md:text-4xl">
        {s.notFound.title}
      </h1>
      <p className="mt-3 max-w-md text-sm text-graphite-600 md:text-base">
        {s.notFound.desc}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button variant="electric" size="lg" asChild>
          <Link to="/catalog">{s.notFound.toCatalog}</Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            {s.notFound.toHome}
          </Link>
        </Button>
      </div>
    </div>
  );
}

