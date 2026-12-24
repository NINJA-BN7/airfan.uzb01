import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { QuoteModal } from '@/components/shared/QuoteModal';
import { Footer } from './Footer';
import { Header } from './Header';

export interface LayoutOutletContext {
  openQuoteModal: (product?: { sku: string; name: string }) => void;
}

export function Layout() {
  const { pathname } = useLocation();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState<{ sku: string; name: string } | undefined>();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  const openQuoteModal = (product?: { sku: string; name: string }) => {
    setQuoteProduct(product);
    setQuoteOpen(true);
  };

  return (
    <div className="storefront-root flex min-h-screen flex-col bg-white text-navy-900 transition-colors dark:bg-navy-950 dark:text-slate-100">
      <Header onOpenQuote={() => openQuoteModal()} />
      <main className="flex-1">
        <Outlet context={{ openQuoteModal } satisfies LayoutOutletContext} />
      </main>
      <Footer onOpenQuote={() => openQuoteModal()} />
      <CartDrawer />
      <QuoteModal
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        productSku={quoteProduct?.sku}
        productName={quoteProduct?.name}
      />
    </div>
  );
}

