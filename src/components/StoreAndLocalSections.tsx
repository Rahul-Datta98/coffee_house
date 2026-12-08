import React, { useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { ZigzagButton } from './BrandElements';
import { ALSACE_TOWNS, IMAGES, PARTNERS_MARQUEE, type LocalTown } from '../data/beevracData';
import { useReveal, useSectionScrollEffect } from '../utils/useScrollMotion';

interface StoreAndLocalSectionsProps {
  onOpenProducts: () => void;
  onOpenPartners: () => void;
}

export function StoreAndLocalSections({
  onOpenProducts,
  onOpenPartners,
}: StoreAndLocalSectionsProps) {
  const [selectedTown, setSelectedTown] = useState<LocalTown>(ALSACE_TOWNS[2]); // Duntzenheim default
  const [storeImgErr, setStoreImgErr] = useState(false);

  const storeSectionRef = useRef<HTMLElement>(null);
  const storePhotoRef = useRef<HTMLImageElement>(null);
  const localSectionRef = useRef<HTMLElement>(null);
  const localColRefs = useRef<Array<HTMLDivElement | null>>([]);
  const mapCircleRef = useRef<HTMLDivElement>(null);

  const storeCopyReveal = useReveal(0.2);
  const partnersCopyReveal = useReveal(0.2);

  // Subtle scroll-linked parallax zoom on the store interior photograph
  useSectionScrollEffect(storeSectionRef, (progress) => {
    if (storePhotoRef.current) {
      const scale = 1.0 + progress * 0.08;
      const y = (progress - 0.5) * 28;
      storePhotoRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    }
  });

  // Scroll-linked vertical kinetic columns + gentle map lift in the Local Products showcase
  useSectionScrollEffect(localSectionRef, (progress) => {
    localColRefs.current.forEach((col, idx) => {
      if (!col) return;
      const dir = idx % 2 === 0 ? -1 : 1;
      const shift = (progress - 0.5) * 140 * dir;
      col.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) rotate(180deg)`;
    });
    if (mapCircleRef.current) {
      const lift = (0.5 - progress) * 26;
      mapCircleRef.current.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0)`;
    }
  });

  return (
    <>
      {/* SECTION 2: Store Showcase ("RAW OR PREPARED / And so much more!") */}
      <section
        ref={storeSectionRef}
        className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-12 py-16 sm:py-24"
      >
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Unified Desktop Dark Headline spanning across the seam (visible on right paper canvas) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[210px] xl:top-[245px] left-[92px] whitespace-nowrap pointer-events-none select-none z-10"
          >
            <span className="font-display-beevrac text-[clamp(3.3rem,5.0vw,4.9rem)] text-[#262322]">
              RAW OR PREPARED
            </span>
          </div>

          {/* Left rounded store photograph with pixel-aligned white overlay headline */}
          <div className="lg:col-span-6 relative z-20">
            <div className="relative overflow-hidden rounded-[26px] aspect-[4/4.3] bg-[#362E29] shadow-[0_24px_60px_rgba(38,35,34,0.14)]">
              {!storeImgErr ? (
                <img
                  ref={storePhotoRef}
                  src={IMAGES.storeInterior}
                  alt="BeeVrac Zero-Waste Bulk Grocery Store interior in Cronenbourg, Strasbourg"
                  referrerPolicy="no-referrer"
                  onError={() => setStoreImgErr(true)}
                  className="w-full h-full object-cover will-change-transform"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#4A3B31] to-[#262322] flex items-center justify-center p-8 text-[#FAF7F4]">
                  <span className="font-display-beevrac text-3xl text-center">
                    BeeVrac Grocery · Cronenbourg
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 pointer-events-none" />

              {/* Exact pixel-locked coordinates matching parent grid dark layer */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-[210px] xl:top-[245px] left-[92px] whitespace-nowrap pointer-events-none select-none z-20"
              >
                <span className="font-display-beevrac text-[clamp(3.3rem,5.0vw,4.9rem)] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
                  RAW OR PREPARED
                </span>
              </div>
            </div>
          </div>

          {/* Right column: amber script + editorial manifesto positioned cleanly beneath the overlapping headline */}
          <div
            ref={storeCopyReveal.ref}
            className={`lg:col-span-6 lg:pt-[295px] xl:pt-[340px] relative z-20 transition-all duration-700 ease-out ${
              storeCopyReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-90 translate-y-6'
            }`}
          >
            <h2 className="font-display-beevrac text-[clamp(2.5rem,5.2vw,4.8rem)] text-[#262322] lg:sr-only leading-[0.98] text-balance">
              Raw or prepared
            </h2>

            <p className="font-script-beevrac text-[36px] sm:text-[44px] font-bold text-[#F6A01A] -rotate-2 mb-6">
              And so much more!
            </p>

            <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#262322]/90 max-w-[540px]">
              <p>
                Far more than a grocery shop, <strong className="font-bold text-[#262322]">BeeVrac</strong>{' '}
                is your everyday destination for responsible living in Cronenbourg — Strasbourg. From
                pantry staples to ready-to-enjoy dishes, discover a complete food selection: grains,
                legumes, dried fruits, condiments, beverages, fresh produce, and savory deli specialties.
              </p>
              <p>
                Pick up your seasonal fruit and vegetable baskets each week while stocking up on solid
                or refillable liquid household cleaners and natural cosmetics.{' '}
                <strong className="font-bold text-[#262322]">
                  At BeeVrac, every daily essential has a zero-waste answer — practical, short-chain,
                  and deeply committed to the planet.
                </strong>
              </p>

              <div className="pt-5">
                <ZigzagButton onClick={onOpenProducts}>Our products</ZigzagButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Local Products Apricot Showcase + Interactive Alsace 50km Map */}
      <section
        ref={localSectionRef}
        className="relative z-10 bg-[#FED6A2] rounded-[28px] sm:rounded-[36px] mx-2 sm:mx-5 overflow-hidden py-16 sm:py-24 px-5 sm:px-10"
      >
        {/* Background vertical repeating scroll-scrubbed kinetic outlined "LOCAL PRODUCTS" columns */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-4 sm:left-10 hidden lg:flex items-center gap-2.5 opacity-65 select-none"
        >
          {[0, 1, 2].map((col) => (
            <div
              key={col}
              ref={(el) => {
                localColRefs.current[col] = el;
              }}
              className="font-display-beevrac text-[34px] xl:text-[42px] text-stroke-soft tracking-wider [writing-mode:vertical-rl] rotate-180 whitespace-nowrap will-change-transform"
            >
              LOCAL PRODUCTS · LOCAL PRODUCTS · LOCAL PRODUCTS
            </div>
          ))}
        </div>

        <div className="relative z-10 max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Centerpiece: Interactive Circular Alsace 50km Map */}
          <div
            ref={mapCircleRef}
            className="lg:col-span-7 lg:pl-20 flex flex-col items-center justify-center relative will-change-transform"
          >
            <div className="relative w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] flex items-center justify-center">
              {/* Outer circular rotating text ring "LOCAL PRODUCTS" */}
              <svg
                viewBox="0 0 460 460"
                className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="localRingPath"
                    d="M 230, 230 m -198, 0 a 198,198 0 1,1 396,0 a 198,198 0 1,1 -396,0"
                  />
                </defs>
                <text
                  fill="#262322"
                  fontFamily="Bowlby One, sans-serif"
                  fontSize="21"
                  letterSpacing="3.8"
                >
                  <textPath href="#localRingPath" startOffset="0%">
                    LOCAL PRODUCTS · SHORT SUPPLY CHAIN · LOCAL PRODUCTS · ALSACE ·
                  </textPath>
                </text>
              </svg>

              {/* Circular Honey-Amber Alsace Map */}
              <div className="relative w-[256px] h-[256px] sm:w-[348px] sm:h-[348px] rounded-full bg-gradient-to-br from-[#F7A41E] via-[#EE920D] to-[#E28108] shadow-[0_22px_50px_rgba(162,88,0,0.28)] border-2 border-[#262322]/15 overflow-hidden">
                <svg viewBox="0 0 380 380" className="w-full h-full">
                  <path
                    d="M 248 16 C 254 78, 224 128, 212 184 C 202 232, 198 292, 180 368"
                    stroke="#B46200"
                    strokeWidth="2.4"
                    fill="none"
                    opacity="0.55"
                  />
                  <path
                    d="M 140 24 C 156 62, 194 84, 234 94"
                    stroke="#B46200"
                    strokeWidth="1.4"
                    fill="none"
                    opacity="0.4"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="192"
                    cy="204"
                    r="110"
                    stroke="#262322"
                    strokeWidth="1"
                    strokeDasharray="5 6"
                    fill="none"
                    opacity="0.28"
                  />

                  {ALSACE_TOWNS.map((town) => {
                    const isSelected = selectedTown.id === town.id;
                    return (
                      <g key={town.id}>
                        <path
                          d={town.arrowPath}
                          fill="none"
                          stroke="#262322"
                          strokeWidth={isSelected ? '2.5' : '1.6'}
                          strokeLinecap="round"
                          opacity={isSelected ? 1 : 0.72}
                        />
                        <circle
                          cx={town.x}
                          cy={town.y}
                          r={isSelected ? 5.5 : 3.5}
                          fill={isSelected ? '#FAF7F4' : '#262322'}
                          stroke="#262322"
                          strokeWidth="1.8"
                        />
                      </g>
                    );
                  })}

                  <circle cx="192" cy="204" r="19" fill="#FED6A2" stroke="#262322" strokeWidth="1.6" />
                  <circle cx="192" cy="204" r="12" fill="#262322" />
                </svg>

                {ALSACE_TOWNS.map((town) => {
                  const isSelected = selectedTown.id === town.id;
                  return (
                    <button
                      key={town.id}
                      type="button"
                      onClick={() => setSelectedTown(town)}
                      style={{
                        left: `${(town.x / 380) * 100}%`,
                        top: `${(town.y / 380) * 100}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-full -mt-1.5 font-script-beevrac text-[18px] sm:text-[22px] font-bold leading-none px-1.5 py-0.5 rounded transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#262322] ${
                        isSelected
                          ? 'bg-[#262322] text-[#FED6A2] scale-110 shadow-sm'
                          : 'text-[#262322] hover:scale-110'
                      }`}
                    >
                      {town.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Signature centered bottom orange pin stem directly below circle */}
            <div aria-hidden="true" className="w-2.5 h-11 rounded-full bg-[#F6A01A] -mt-3" />
          </div>

          {/* Right interactive local producer spotlight card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-[#FAF7F4] rounded-[22px] p-6 sm:p-7 border border-[#262322]/15 shadow-[0_14px_34px_rgba(38,35,34,0.08)]">
              <div className="flex items-center justify-between gap-3 text-[12px] font-semibold uppercase tracking-wider text-[#262322]/65 mb-2">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F6A01A]" aria-hidden="true" />
                  Selected producer
                </span>
                <span className="tabular-nums font-bold text-[#262322]">
                  {selectedTown.distanceKm} km from Strasbourg
                </span>
              </div>
              <h3 className="font-display-beevrac text-[26px] sm:text-[30px] text-[#262322]">
                {selectedTown.name}
              </h3>
              <p className="font-script-beevrac text-[25px] font-bold text-[#F6A01A] leading-tight mt-0.5">
                {selectedTown.producer}
              </p>
              <p className="text-[15px] leading-relaxed text-[#262322]/85 mt-3">
                {selectedTown.specialties}
              </p>

              <div className="mt-5 pt-4 border-t border-[#262322]/10 flex flex-wrap gap-2">
                {ALSACE_TOWNS.map((town) => (
                  <button
                    key={town.id}
                    type="button"
                    onClick={() => setSelectedTown(town)}
                    className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selectedTown.id === town.id
                        ? 'bg-[#262322] text-[#FAF7F4]'
                        : 'bg-[#FED6A2]/55 text-[#262322] hover:bg-[#F6A01A]/40'
                    }`}
                  >
                    {town.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Partners Manifesto ("WITHIN A 50KM RADIUS WHENEVER POSSIBLE") */}
      <section className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-14 border-x border-[#262322]/25 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left sticky heading + zigzag CTA with looping apricot SVG trail */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 relative">
            <h2 className="font-display-beevrac text-[clamp(2.4rem,4.6vw,4.25rem)] text-[#262322] leading-[0.95] text-balance">
              Within a 50km radius whenever possible
            </h2>

            {/* Looping apricot ribbon behind Our partners button */}
            <div className="relative mt-9 inline-block">
              <svg
                viewBox="0 0 320 220"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -left-8 -top-6 w-[310px] h-[215px] -z-10 opacity-90"
              >
                <path
                  d="M 270 -30 C 260 95, 220 195, 120 195 C 40 195, 16 120, 48 64 C 78 12, 168 16, 206 54"
                  stroke="#FED6A2"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
              </svg>
              <ZigzagButton onClick={onOpenPartners}>Our partners</ZigzagButton>
            </div>
          </div>

          {/* Right manifesto paragraphs + handwritten quote */}
          <div
            ref={partnersCopyReveal.ref}
            className={`lg:col-span-6 lg:pt-20 space-y-6 text-[15px] sm:text-[16px] leading-[1.75] text-[#262322]/90 max-w-[520px] transition-all duration-700 ease-out ${
              partnersCopyReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-90 translate-y-6'
            }`}
          >
            <p>
              <strong className="font-bold text-[#262322]">
                At BeeVrac, every product has a face.
              </strong>{' '}
              Our priority? Uncovering the finest gems of our region by consistently favoring a{' '}
              <strong className="font-bold text-[#262322]">short supply chain</strong> that supports
              Alsatian artisans and lowers our carbon footprint.
            </p>
            <p>
              For distant essentials — coffee, tea, or chocolate — we remain uncompromising. We
              carefully select{' '}
              <strong className="font-bold text-[#262322]">
                fair-trade and eco-responsible supply chains
              </strong>
              , ensuring fair farmer pay and genuine respect for biodiversity.
            </p>
            <p className="font-script-beevrac text-[30px] sm:text-[34px] font-bold leading-[1.2] text-[#E69116] pt-2">
              Shopping with us means supporting an economy that cares for people here, and for the
              planet everywhere.
            </p>
          </div>
        </div>

        {/* Continuous horizontal Partner Strip */}
        <div className="mt-20 pt-8 border-t border-[#262322]/15 overflow-hidden">
          <div className="flex w-max animate-marquee-left gap-10 items-center">
            {[...PARTNERS_MARQUEE, ...PARTNERS_MARQUEE].map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="flex items-center gap-4 shrink-0 text-[#262322]"
              >
                <span className="font-display-beevrac text-[20px] sm:text-[24px] tracking-tight">
                  {partner.name}
                </span>
                <span className="text-[12px] font-medium text-[#262322]/60 whitespace-nowrap">
                  {partner.town}
                </span>
                <span aria-hidden="true" className="text-[#F6A01A] font-script-beevrac text-2xl font-bold">
                  ·
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
