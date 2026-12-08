import React, { useEffect, useState } from 'react';
import { Clock, MapPin, ShoppingBag, Menu, X } from 'lucide-react';
import { BeeVracCrest } from './BrandElements';
import { getStoreOpenStatus } from '../utils/storeLogic';

export type PageRoute =
  | 'home'
  | 'products'
  | 'basket'
  | 'partners'
  | 'news'
  | 'about'
  | 'legal'
  | 'product-detail';

interface HeaderAndMenuProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  shoppingListCount: number;
  onOpenBulkList: () => void;
}

export function HeaderAndMenu({
  currentPage,
  onNavigate,
  shoppingListCount,
  onOpenBulkList,
}: HeaderAndMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);
  const [storeStatus, setStoreStatus] = useState(() => getStoreOpenStatus(new Date()));

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingBtn(window.scrollY > 110);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStoreStatus(getStoreOpenStatus(new Date()));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (page: PageRoute) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  const isApricotHero = currentPage === 'products';

  return (
    <>
      {/* Top 3-zone header matching beevrac.fr */}
      <header
        className={`relative z-30 w-full transition-colors duration-300 ${
          isApricotHero ? 'bg-[#FED6A2]' : 'bg-transparent'
        }`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-9 h-[92px] flex items-center justify-between gap-4">
          {/* Left Zone: Menu + Weekly Basket */}
          <div className="flex items-center gap-5 sm:gap-8">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open main navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.12em] uppercase text-[#262322] hover:text-[#D9820B] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-2"
            >
              <Menu className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('basket')}
              className="hidden sm:inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase text-[#262322] hover:text-[#D9820B] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-2"
            >
              <span className="relative inline-flex items-center justify-center w-6 h-6">
                <ShoppingBag className="w-4 h-4 text-[#262322] fill-[#F6A01A]" aria-hidden="true" />
              </span>
              <span>Weekly Basket</span>
            </button>
          </div>

          {/* Center Zone: Hanging BeeVrac Crest */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            aria-label="BeeVrac – back to home"
            className="absolute left-1/2 -translate-x-1/2 top-0 z-40 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#262322]"
          >
            <BeeVracCrest variant="hanging" />
          </button>

          {/* Right Zone: Bulk List shortcut when populated + Live Store Open/Closed Hours */}
          <div className="flex items-center gap-4 shrink-0">
            {shoppingListCount > 0 && (
              <button
                type="button"
                onClick={onOpenBulkList}
                aria-label={`My bulk list (${shoppingListCount} items)`}
                className="hidden md:inline-flex items-center px-3 py-1.5 rounded-lg bg-[#FAF7F4] border border-[#262322] text-[12px] font-bold text-[#262322] hover:bg-[#F6A01A] transition-colors cursor-pointer whitespace-nowrap tabular-nums"
              >
                {`My List (${shoppingListCount})`}
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              aria-label="BeeVrac Strasbourg opening hours"
              className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] uppercase text-[#262322] hover:text-[#D9820B] transition-colors cursor-pointer whitespace-nowrap py-2"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F6A01A] border border-[#262322] shrink-0">
                <Clock className="w-3.5 h-3.5 text-[#262322]" aria-hidden="true" />
              </span>
              <span className="font-semibold">{storeStatus.statusLabel}</span>
              <span className="hidden lg:inline text-[#262322]/75 normal-case tracking-normal font-medium">
                {storeStatus.detailLabel}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Floating Fixed Amber Corner Menu Button (exact beevrac.fr signature on scroll) */}
      {(showFloatingBtn || menuOpen) && (
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open floating navigation menu'}
          aria-expanded={menuOpen}
          className="fixed top-5 left-5 sm:top-7 sm:left-7 z-50 w-12 h-12 rounded-[14px] bg-[#F6A01A] border-2 border-[#262322] shadow-[3px_3px_0_#262322] flex items-center justify-center text-[#262322] hover:bg-[#FBB034] active:translate-x-[1px] active:translate-y-[1px] transition-all duration-200 cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5 stroke-[2.4]" /> : <Menu className="w-5 h-5 stroke-[2.2]" />}
        </button>
      )}

      {/* Dark Floating Navigation Drawer Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" aria-label="BeeVrac navigation menu">
          <div
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-[#262322]/45 backdrop-blur-[2px] transition-opacity duration-200"
          />

          <nav className="animate-drawer-in relative z-10 mt-10 ml-7 sm:mt-12 sm:ml-11 w-[calc(100%-3.5rem)] max-w-[475px] bg-[#262322] text-[#FAF7F4] rounded-[20px] px-7 sm:px-9 pt-12 pb-9 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <ul className="space-y-2.5">
              {[
                { label: 'Our Products', page: 'products' as PageRoute },
                { label: 'Partners', page: 'partners' as PageRoute },
                { label: 'News', page: 'news' as PageRoute },
                { label: 'About BeeVrac', page: 'about' as PageRoute },
              ].map((item) => {
                const isActive = currentPage === item.page;
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.page)}
                      className={`font-display-beevrac text-[26px] sm:text-[31px] transition-colors text-left cursor-pointer leading-[1.05] ${
                        isActive ? 'text-[#F6A01A]' : 'text-[#FAF7F4] hover:text-[#F6A01A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            <hr className="my-7 border-[#FAF7F4]/25" />

            {/* Weekly Basket */}
            <button
              type="button"
              onClick={() => handleNavClick('basket')}
              className="w-full text-left flex items-start gap-3.5 group cursor-pointer mb-6"
            >
              <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F6A01A] text-[#262322] shrink-0">
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-script-beevrac text-[24px] font-bold leading-none text-[#FAF7F4] group-hover:text-[#F6A01A] transition-colors">
                  Weekly Basket
                </span>
                <span className="block text-[13px] text-[#FAF7F4]/75 mt-1">
                  Discover this week’s farm harvest selection
                </span>
              </div>
            </button>

            {/* Store Hours */}
            <div className="flex items-start gap-3.5 mb-6">
              <span className="mt-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F6A01A] text-[#262322] shrink-0">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="space-y-3 text-[13px] text-[#FAF7F4]/85">
                <div>
                  <p className="font-script-beevrac text-[22px] font-bold leading-none text-[#FAF7F4]">
                    Tue. to Fri.
                  </p>
                  <p className="mt-1 tabular-nums">9:30 AM – 1:00 PM | 2:30 PM – 7:30 PM</p>
                </div>
                <div>
                  <p className="font-script-beevrac text-[22px] font-bold leading-none text-[#FAF7F4]">
                    Saturday
                  </p>
                  <p className="mt-1 tabular-nums">9:30 AM – 1:00 PM | 2:30 PM – 6:00 PM</p>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3.5">
              <span className="mt-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F6A01A] text-[#262322] shrink-0">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="text-[13px] text-[#FAF7F4]/85 leading-relaxed">
                <p className="font-script-beevrac text-[22px] font-bold leading-none text-[#FAF7F4] mb-1">
                  Find us
                </p>
                <p>36 route de Mittelhausbergen</p>
                <p>67200 Strasbourg, France</p>
                <p className="mt-0.5 tabular-nums">T. +33 9 81 36 26 24</p>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
