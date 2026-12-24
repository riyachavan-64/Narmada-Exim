import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Header, type NavRoute } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { ContactPage } from './pages/ContactPage';
import { buildWhatsAppUrl } from './data/companyConfig';

interface ParsedRoute {
  page: 'home' | 'about' | 'products' | 'product-detail' | 'applications' | 'contact';
  productId?: string;
  category: string;
  query: string;
}

function parseHashRoute(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#/, '') || '/';
  const [pathPart, searchPart] = cleaned.split('?');
  const normalizedPath = pathPart.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(searchPart || '');

  if (normalizedPath === '/about') {
    return { page: 'about', category: 'all', query: '' };
  }
  if (normalizedPath === '/applications') {
    return { page: 'applications', category: 'all', query: '' };
  }
  if (normalizedPath === '/contact') {
    return { page: 'contact', category: 'all', query: '' };
  }
  if (normalizedPath === '/products') {
    return {
      page: 'products',
      category: params.get('category') || 'all',
      query: params.get('q') || '',
    };
  }
  if (normalizedPath.startsWith('/products/')) {
    const productId = normalizedPath.slice('/products/'.length);
    if (productId) {
      return { page: 'product-detail', productId, category: 'all', query: '' };
    }
  }
  return { page: 'home', category: 'all', query: '' };
}

function getActiveNavRoute(page: ParsedRoute['page']): NavRoute {
  if (page === 'product-detail') return 'products';
  return page;
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseHashRoute(window.location.hash)
  );
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    function handleHashChange() {
      const next = parseHashRoute(window.location.hash);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback((hash: string) => {
    const targetHash = hash.startsWith('#') ? hash : `#${hash}`;
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = targetHash;
  }, []);

  const handleSyncCatalogueParams = useCallback((category: string, query: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'all') {
      params.set('category', category);
    }
    if (query.trim()) {
      params.set('q', query.trim());
    }
    const qs = params.toString();
    const nextHash = qs ? `#/products?${qs}` : '#/products';
    window.history.replaceState(null, '', nextHash);
  }, []);

  const handleNotify = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice(null);
      noticeTimerRef.current = null;
    }, 5000);
  }, []);

  const floatingWaUrl = buildWhatsAppUrl(
    'Hello Narmada Exim, I would like to enquire about your ingredient portfolio.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#f4fafa] text-[#0f3a42]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#0f3a42] focus:text-white focus:px-4 focus:py-3 focus:rounded-[6px] focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header
        activeRoute={getActiveNavRoute(route.page)}
        onNavigate={handleNavigate}
      />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && (
          <HomePage onNavigate={handleNavigate} onNotify={handleNotify} />
        )}
        {route.page === 'about' && (
          <AboutPage onNavigate={handleNavigate} onNotify={handleNotify} />
        )}
        {route.page === 'products' && (
          <ProductsPage
            initialCategory={route.category}
            initialQuery={route.query}
            onSyncParams={handleSyncCatalogueParams}
            onNavigate={handleNavigate}
          />
        )}
        {route.page === 'product-detail' && route.productId && (
          <ProductDetailPage
            productId={route.productId}
            onNavigate={handleNavigate}
            onNotify={handleNotify}
          />
        )}
        {route.page === 'applications' && (
          <ApplicationsPage onNavigate={handleNavigate} />
        )}
        {route.page === 'contact' && <ContactPage onNotify={handleNotify} />}
      </main>

      <Footer onNavigate={handleNavigate} onNotify={handleNotify} />

      {/* Conditional Floating WhatsApp Action (shown when configured) */}
      {floatingWaUrl && (
        <a
          href={floatingWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 bg-[#b3561f] hover:bg-[#994718] text-white px-4 py-3 rounded-full shadow-[0_12px_32px_rgba(15,58,66,0.18)] font-heading text-sm font-semibold transition-colors"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      )}

      {/* Accessible Toast Notice (replaces browser alert for unconfigured contact links) */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] sm:max-w-md bg-[#0f3a42] text-white px-4 py-3 rounded-[8px] shadow-[0_12px_32px_rgba(15,58,66,0.22)] flex items-center gap-3 text-[14px]"
        >
          <span className="leading-snug">{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss message"
            className="text-[#b6d0d4] hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
