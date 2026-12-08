import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Check } from 'lucide-react';
import { CORE_PILLARS, PRODUCTS } from '../data/beevracData';
import type { ProductBadge, ProductItem } from '../utils/storeLogic';
import { ProductVisual, WavyUnderline, ZigzagButton } from './BrandElements';
import { useSectionScrollEffect } from '../utils/useScrollMotion';

interface PillarsAndSelectionProps {
  onOpenProducts: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToList: (productId: string) => void;
  listProductIds: Set<string>;
}

const BADGE_STYLES: Record<ProductBadge, string> = {
  ORGANIC: 'bg-[#2E7D32] text-white',
  VEGAN: 'bg-[#F2E205] text-[#262322]',
  LOCAL: 'bg-[#F6A01A] text-[#262322]',
  DEPOSIT: 'bg-[#262322] text-[#FED6A2]',
};

export function PillarsAndSelectionSections({
  onOpenProducts,
  onSelectProduct,
  onAddToList,
  listProductIds,
}: PillarsAndSelectionProps) {
  const [activePillarIndex, setActivePillarIndex] = useState<number>(0);
  const pinnedTrackRef = useRef<HTMLDivElement>(null);

  const selectionSectionRef = useRef<HTMLElement>(null);
  const selectionMarqueeRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Replicates beevrac.fr's pinned c-discovery-tabs scroll-slide stage on desktop:
  // As the user scrolls through the 260vh track, slides 0 -> 1 -> 2 cross-slide smoothly
  useSectionScrollEffect(pinnedTrackRef, (progress) => {
    // Only drive slide index while scrolling within the pinned track bounds
    const normalized = Math.min(0.999, Math.max(0, (progress - 0.14) / 0.72));
    const idx = Math.min(CORE_PILLARS.length - 1, Math.floor(normalized * CORE_PILLARS.length));
    setActivePillarIndex((prev) => (prev !== idx ? idx : prev));
  });

  useSectionScrollEffect(selectionSectionRef, (progress) => {
    if (selectionMarqueeRef.current) {
      const shiftPx = 40 - progress * 190;
      selectionMarqueeRef.current.style.transform = `translate3d(${shiftPx.toFixed(1)}px, 0, 0) rotate(-1deg)`;
    }
  });

  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  const scrollToPillar = (index: number) => {
    setActivePillarIndex(index);
    const track = pinnedTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetY = trackTop + (index / Math.max(1, CORE_PILLARS.length - 1)) * scrollable * 0.85;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 5: Pinned Scroll-Sliding Core Pillars (Organic / Vegan-Veggie / Deposit Jars) */}
      <section aria-label="Our three core commitments" className="relative z-10">
        {/* Desktop Pinned Scroll-Slide Stage (exact beevrac.fr c-discovery-tabs behavior) */}
        <div ref={pinnedTrackRef} className="hidden lg:block relative h-[250vh]">
          <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
            {/* Signature full-width warm apricot horizontal band with hairline top & bottom borders */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[60%] max-h-[510px] bg-[#FED6A2] border-y border-[#262322]/75"
            />

            <div className="relative z-10 max-w-[1320px] w-full mx-auto px-12 grid grid-cols-12 gap-14 items-center">
              {/* Left tall editorial photograph container with smooth vertical cross-slide */}
              <div className="col-span-5">
                <div className="relative overflow-hidden rounded-[26px] aspect-[3/3.6] bg-[#362E29] shadow-[0_24px_60px_rgba(38,35,34,0.18)]">
                  {CORE_PILLARS.map((pillar, idx) => {
                    const offset = (idx - activePillarIndex) * 100;
                    return (
                      <div
                        key={pillar.id}
                        aria-hidden={idx !== activePillarIndex}
                        style={{
                          transform: `translate3d(0, ${offset}%, 0)`,
                        }}
                        className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                      >
                        <img
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right slide deck + interactive pillar switcher */}
              <div className="col-span-7 py-6">
                {/* Interactive pillar selector tabs */}
                <div className="flex items-center gap-3 mb-7" role="tablist" aria-label="Core values slides">
                  {CORE_PILLARS.map((pillar, idx) => {
                    const isActive = idx === activePillarIndex;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => scrollToPillar(idx)}
                        className={`px-3.5 py-1.5 rounded-lg text-[12px] font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap border ${
                          isActive
                            ? 'bg-[#262322] text-[#FAF7F4] border-[#262322]'
                            : 'bg-[#FAF7F4]/80 text-[#262322]/75 border-[#262322]/25 hover:border-[#262322] hover:text-[#262322]'
                        }`}
                      >
                        {pillar.indexLabel}. {pillar.title}
                      </button>
                    );
                  })}
                </div>

                {/* Cross-sliding copy panel */}
                <div className="relative min-h-[300px]">
                  {CORE_PILLARS.map((pillar, idx) => {
                    const isActive = idx === activePillarIndex;
                    const yOffset = idx < activePillarIndex ? -26 : idx > activePillarIndex ? 26 : 0;
                    return (
                      <div
                        key={pillar.id}
                        aria-hidden={!isActive}
                        style={{
                          transform: `translate3d(0, ${yOffset}px, 0)`,
                        }}
                        className={`transition-all duration-500 ease-out ${
                          isActive
                            ? 'relative opacity-100 pointer-events-auto'
                            : 'absolute inset-0 opacity-0 pointer-events-none'
                        }`}
                      >
                        <h2 className="font-display-beevrac text-[clamp(2.8rem,5vw,4.5rem)] text-[#262322] leading-[0.95] mb-6">
                          {pillar.title}
                        </h2>

                        <div className="space-y-4 text-[16px] leading-[1.74] text-[#262322]/90 max-w-[560px]">
                          {pillar.paragraphs.map((para, pIdx) => (
                            <p key={pIdx}>
                              {para.parts.map((part, partIdx) =>
                                part.strong ? (
                                  <strong key={partIdx} className="font-bold text-[#262322]">
                                    {part.text}
                                  </strong>
                                ) : (
                                  <React.Fragment key={partIdx}>{part.text}</React.Fragment>
                                )
                              )}
                            </p>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet clean stacked pillars */}
        <div className="lg:hidden py-10 space-y-14">
          {CORE_PILLARS.map((pillar) => (
            <div key={pillar.id} className="relative py-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[74%] bg-[#FED6A2] border-y border-[#262322]/75"
              />
              <div className="relative z-10 px-5 space-y-6">
                <div className="overflow-hidden rounded-[22px] aspect-[4/3.6] bg-[#362E29] shadow-[0_16px_40px_rgba(38,35,34,0.14)]">
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-2">
                  <h2 className="font-display-beevrac text-[36px] text-[#262322] leading-[0.95] mb-4">
                    {pillar.title}
                  </h2>
                  <div className="space-y-3.5 text-[15px] leading-[1.7] text-[#262322]/90">
                    {pillar.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>
                        {para.parts.map((part, idx) =>
                          part.strong ? (
                            <strong key={idx} className="font-bold text-[#262322]">
                              {part.text}
                            </strong>
                          ) : (
                            <React.Fragment key={idx}>{part.text}</React.Fragment>
                          )
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: Right now / SELECTION Product Carousel */}
      <section
        ref={selectionSectionRef}
        aria-labelledby="selection-heading"
        className="relative z-10 py-16 sm:py-24 overflow-x-clip"
      >
        {/* Amber handwritten kicker + repeating kinetic SELECTION header */}
        <div className="relative flex flex-col items-center mb-12 sm:mb-16 select-none">
          <span className="relative z-20 font-script-beevrac text-[38px] sm:text-[48px] font-bold text-[#F6A01A] -rotate-3 mb-[-18px] sm:mb-[-24px]">
            Right now
          </span>
          <h2 id="selection-heading" className="sr-only">
            Featured Selection
          </h2>
          <div
            ref={selectionMarqueeRef}
            aria-hidden="true"
            className="flex items-center gap-7 sm:gap-10 whitespace-nowrap font-display-beevrac text-[clamp(3.2rem,8.4vw,6.8rem)] -rotate-[1deg] will-change-transform"
          >
            <span className="text-[#262322]">SELECTION</span>
            <span className="text-stroke-ink">SELECTION</span>
            <span className="text-stroke-ink">SELECTION</span>
            <span className="text-[#262322]">SELECTION</span>
            <span className="text-stroke-ink">SELECTION</span>
            <span className="text-[#262322]">SELECTION</span>
          </div>
        </div>

        {/* Carousel Navigation Bar + Draggable/Scrollable Product Cards */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-12">
          <div className="flex items-center justify-end gap-2.5 mb-5">
            <button
              type="button"
              onClick={() => scrollCarousel('prev')}
              aria-label="Previous products"
              className="w-11 h-11 rounded-full bg-[#FAF7F4] border border-[#262322] flex items-center justify-center text-[#262322] hover:bg-[#FED6A2] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('next')}
              aria-label="Next products"
              className="w-11 h-11 rounded-full bg-[#FAF7F4] border border-[#262322] flex items-center justify-center text-[#262322] hover:bg-[#FED6A2] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-6 sm:gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4"
          >
            {featuredProducts.map((product) => {
              const inList = listProductIds.has(product.id);
              return (
                <article
                  key={product.id}
                  className="group snap-start shrink-0 w-[290px] sm:w-[360px] lg:w-[400px] flex flex-col"
                >
                  {/* Image card frame with signature warm apricot border & stacked rectangular labels */}
                  <div className="relative aspect-square rounded-[20px] overflow-hidden border border-[#FED6A2] bg-[#FAF7F4] shadow-[0_6px_24px_rgba(38,35,34,0.05)]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`View product details: ${product.name}`}
                      className="block w-full h-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#262322]"
                    >
                      <ProductVisual product={product} />
                    </button>

                    {/* Stacked rectangular corner labels */}
                    <div className="pointer-events-none absolute top-4 left-4 flex flex-col items-start gap-1.5">
                      {product.badges
                        .filter((b) => b !== 'DEPOSIT')
                        .map((badge) => (
                          <span
                            key={badge}
                            className={`px-2 py-0.5 text-[11px] font-extrabold tracking-wider uppercase leading-tight shadow-xs ${BADGE_STYLES[badge]}`}
                          >
                            {badge}
                          </span>
                        ))}
                    </div>

                    {/* Quick-add button to My Bulk List */}
                    <button
                      type="button"
                      onClick={() => onAddToList(product.id)}
                      aria-label={
                        inList
                          ? `${product.name} added to my bulk list`
                          : `Add ${product.name} to my bulk list`
                      }
                      className={`absolute bottom-3.5 right-3.5 w-10 h-10 rounded-full border border-[#262322] flex items-center justify-center transition-all cursor-pointer shadow-[2px_2px_0_#262322] ${
                        inList
                          ? 'bg-[#2E7D32] text-white'
                          : 'bg-[#FAF7F4]/95 text-[#262322] hover:bg-[#F6A01A]'
                      }`}
                    >
                      {inList ? <Check className="w-4 h-4 stroke-[2.5]" /> : <Plus className="w-4 h-4 stroke-[2.5]" />}
                    </button>
                  </div>

                  {/* Product Title + Category with Wavy Underline */}
                  <div className="pt-5 flex flex-col items-start">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left cursor-pointer group-hover:text-[#D9820B] transition-colors"
                    >
                      <h3 className="font-display-beevrac text-[26px] sm:text-[31px] text-[#262322] leading-[1.02] text-balance">
                        {product.name}
                      </h3>
                    </button>

                    <div className="mt-2.5 inline-flex flex-col">
                      <span className="text-[14px] font-semibold text-[#F6A01A]">
                        {product.category}
                      </span>
                      <WavyUnderline className="mt-0.5" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Centered Zigzag CTA */}
          <div className="mt-12 sm:mt-14 flex justify-center">
            <ZigzagButton onClick={onOpenProducts}>All our products</ZigzagButton>
          </div>
        </div>
      </section>
    </>
  );
}
