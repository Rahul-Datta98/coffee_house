import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollFlightRibbon } from './components/BrandElements';
import { HeaderAndMenu, type PageRoute } from './components/HeaderAndMenu';
import { HeroSection } from './components/HeroSection';
import { StoreAndLocalSections } from './components/StoreAndLocalSections';
import { PillarsAndSelectionSections } from './components/PillarsAndSelectionSections';
import { FooterSection } from './components/FooterSection';
import {
  AboutPage,
  LegalPage,
  NewsPage,
  OurProductsPage,
  PartnersPage,
  ProductDetailPage,
  WeeklyBasketPage,
} from './components/InnerPages';
import { PageTransitionFlap, type TransitionPhase } from './components/PageTransitionFlap';
import {
  computeShoppingListStats,
  type ProductItem,
  type ShoppingListEntry,
} from './utils/storeLogic';
import { PRODUCTS } from './data/beevracData';

const STORAGE_KEY = 'beevrac_shopping_list_v1';

const PAGE_LABELS: Record<PageRoute, string> = {
  home: 'Welcome home',
  products: 'Our products',
  partners: 'Our partners',
  basket: 'Weekly basket',
  news: 'News & workshops',
  about: 'About BeeVrac',
  legal: 'Legal notice',
  'product-detail': 'Bulk selection',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem>(PRODUCTS[0]);
  const [openBulkListTab, setOpenBulkListTab] = useState(false);

  // Swup-style dual-curtain page-slide state
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle');
  const [transitionLabel, setTransitionLabel] = useState<string>('');
  const timersRef = useRef<number[]>([]);

  const [shoppingList, setShoppingList] = useState<ShoppingListEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(shoppingList));
    } catch {
      // Ignore storage write errors
    }
  }, [shoppingList]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const navigateWithSlide = (
    targetPage: PageRoute,
    options?: { product?: ProductItem; openList?: boolean }
  ) => {
    if (
      targetPage === currentPage &&
      !options?.product &&
      Boolean(options?.openList) === openBulkListTab
    ) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (options?.product) setSelectedProduct(options.product);
      setOpenBulkListTab(Boolean(options?.openList));
      setCurrentPage(targetPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    // Clear any in-flight timers
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    setTransitionLabel(options?.product ? options.product.name : PAGE_LABELS[targetPage]);
    setTransitionPhase('covering');

    const t1 = window.setTimeout(() => {
      if (options?.product) setSelectedProduct(options.product);
      setOpenBulkListTab(Boolean(options?.openList));
      setCurrentPage(targetPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTransitionPhase('revealing');
    }, 340);

    const t2 = window.setTimeout(() => {
      setTransitionPhase('idle');
    }, 790);

    timersRef.current = [t1, t2];
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setShoppingList((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (!existing) {
        return delta > 0 ? [...prev, { productId, quantity: delta }] : prev;
      }
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((item) => item.productId !== productId);
      }
      return prev.map((item) =>
        item.productId === productId ? { ...item, quantity: nextQty } : item
      );
    });
  };

  const listProductIds = useMemo(
    () => new Set(shoppingList.filter((e) => e.quantity > 0).map((e) => e.productId)),
    [shoppingList]
  );

  const listStats = useMemo(
    () => computeShoppingListStats(shoppingList, PRODUCTS),
    [shoppingList]
  );

  const selectedProductQty = useMemo(
    () => shoppingList.find((e) => e.productId === selectedProduct.id)?.quantity ?? 0,
    [shoppingList, selectedProduct.id]
  );

  return (
    <div className="relative min-h-screen text-[#262322]">
      {/* Swup-style signature dual-sheet curtain page slide transition */}
      <PageTransitionFlap phase={transitionPhase} targetLabel={transitionLabel} />

      {/* Main foreground wrapper with solid speckled paper canvas so sticky footer reveals smoothly beneath */}
      <div className="relative z-10 bg-paper-canvas shadow-[0_18px_40px_rgba(38,35,34,0.12)]">
        {/* Continuous apricot bee flight ribbon animated along scroll on Home */}
        {currentPage === 'home' && <ScrollFlightRibbon />}

        {/* Top 3-zone header, live Strasbourg hours, floating scroll button & dark drawer */}
        <HeaderAndMenu
          currentPage={currentPage}
          onNavigate={(page) => navigateWithSlide(page)}
          shoppingListCount={listStats.totalUnits}
          onOpenBulkList={() => navigateWithSlide('products', { openList: true })}
        />

        <main className="relative z-10 min-h-[75vh]">
          {currentPage === 'home' && (
            <div className="animate-page-enter">
              <HeroSection onOpenProducts={() => navigateWithSlide('products')} />

              <StoreAndLocalSections
                onOpenProducts={() => navigateWithSlide('products')}
                onOpenPartners={() => navigateWithSlide('partners')}
              />

              <PillarsAndSelectionSections
                onOpenProducts={() => navigateWithSlide('products')}
                onSelectProduct={(product) => navigateWithSlide('product-detail', { product })}
                onAddToList={(productId) => handleUpdateQuantity(productId, 1)}
                listProductIds={listProductIds}
              />
            </div>
          )}

          {currentPage === 'products' && (
            <OurProductsPage
              key={openBulkListTab ? 'products-list' : 'products-catalog'}
              initialShowList={openBulkListTab}
              shoppingList={shoppingList}
              onUpdateQuantity={handleUpdateQuantity}
              onClearList={() => setShoppingList([])}
              onSelectProduct={(product) => navigateWithSlide('product-detail', { product })}
            />
          )}

          {currentPage === 'product-detail' && (
            <ProductDetailPage
              key={selectedProduct.id}
              product={selectedProduct}
              quantity={selectedProductQty}
              onUpdateQuantity={handleUpdateQuantity}
              onBackToProducts={() => navigateWithSlide('products')}
              onSelectProduct={(product) => navigateWithSlide('product-detail', { product })}
            />
          )}

          {currentPage === 'partners' && (
            <PartnersPage onOpenProducts={() => navigateWithSlide('products')} />
          )}

          {currentPage === 'basket' && <WeeklyBasketPage />}

          {currentPage === 'news' && <NewsPage onNavigate={(page) => navigateWithSlide(page)} />}

          {currentPage === 'about' && <AboutPage onNavigate={(page) => navigateWithSlide(page)} />}

          {currentPage === 'legal' && <LegalPage onNavigate={(page) => navigateWithSlide(page)} />}
        </main>
      </div>

      {/* Architectural apricot footer with sticky curtain-reveal slide on desktop */}
      <FooterSection onNavigate={(page) => navigateWithSlide(page)} />
    </div>
  );
}
