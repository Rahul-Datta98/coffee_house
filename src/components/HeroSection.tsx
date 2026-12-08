import React, { useRef } from 'react';
import {
  ZigzagButton,
  SplitScriptText,
  HeroSoapCutout,
  HeroBiscuitCutout,
  HeroChocolateCutout,
} from './BrandElements';
import { useWindowScrollEffect } from '../utils/useScrollMotion';

interface HeroSectionProps {
  onOpenProducts: () => void;
}

export function HeroSection({ onOpenProducts }: HeroSectionProps) {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);
  const soapRef = useRef<HTMLDivElement>(null);
  const biscuitRef = useRef<HTMLDivElement>(null);
  const chocRef = useRef<HTMLDivElement>(null);

  useWindowScrollEffect((_progress, scrollY) => {
    const t = Math.min(1, scrollY / 900);
    if (row1Ref.current) row1Ref.current.style.transform = `translate3d(${(-t * 115).toFixed(1)}px, 0, 0)`;
    if (row2Ref.current) row2Ref.current.style.transform = `translate3d(${(t * 115).toFixed(1)}px, 0, 0)`;
    if (row3Ref.current) row3Ref.current.style.transform = `translate3d(${(-t * 95).toFixed(1)}px, 0, 0)`;
    if (soapRef.current) soapRef.current.style.transform = `translate3d(0, ${(-t * 78).toFixed(1)}px, 0)`;
    if (biscuitRef.current) biscuitRef.current.style.transform = `translate3d(0, ${(-t * 105).toFixed(1)}px, 0)`;
    if (chocRef.current) chocRef.current.style.transform = `translate3d(0, ${(-t * 64).toFixed(1)}px, 0)`;
  });

  return (
    <section
      id="top"
      className="relative z-10 min-h-[calc(100vh-92px)] flex flex-col items-center justify-center pt-6 pb-16 sm:pb-24 overflow-x-clip"
    >
      {/* Handwritten amber script kicker with staggered letter-by-letter reveal */}
      <p className="relative z-20 font-script-beevrac text-[44px] sm:text-[58px] font-bold text-[#F6A01A] leading-none -rotate-4 mb-[-16px] sm:mb-[-22px] select-none">
        <SplitScriptText text="Our concept" />
      </p>

      {/* Main kinetic 3-row outlined + solid display headline */}
      <div className="relative w-full py-4 sm:py-6 select-none">
        <h1 className="sr-only">Zero-Waste Bulk Grocery</h1>

        {/* Tilted kinetic rows */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center gap-2 sm:gap-3.5 -rotate-[1.5deg] scale-[1.03]"
        >
          {/* Row 1: ZERO-WASTE */}
          <div
            ref={row1Ref}
            className="flex items-center justify-center gap-6 sm:gap-9 whitespace-nowrap font-display-beevrac text-[clamp(3.1rem,9.4vw,8.3rem)] will-change-transform"
          >
            <span className="text-stroke-ink">ZERO-WASTE</span>
            <span className="text-stroke-ink">ZERO-WASTE</span>
            <span className="text-[#262322]">ZERO-WASTE</span>
            <span className="text-stroke-ink">ZERO-WASTE</span>
            <span className="text-stroke-ink">ZERO-WASTE</span>
          </div>

          {/* Row 2: BULK */}
          <div
            ref={row2Ref}
            className="flex items-center justify-center gap-6 sm:gap-9 whitespace-nowrap font-display-beevrac text-[clamp(3.1rem,9.4vw,8.3rem)] will-change-transform"
          >
            <span className="text-stroke-ink">BULK</span>
            <span className="text-stroke-ink">BULK</span>
            <span className="text-[#262322]">BULK</span>
            <span className="text-stroke-ink">BULK</span>
            <span className="text-stroke-ink">BULK</span>
          </div>

          {/* Row 3: GROCERY */}
          <div
            ref={row3Ref}
            className="flex items-center justify-center gap-6 sm:gap-9 whitespace-nowrap font-display-beevrac text-[clamp(3.1rem,9.4vw,8.3rem)] will-change-transform"
          >
            <span className="text-stroke-ink">GROCERY</span>
            <span className="text-stroke-ink">GROCERY</span>
            <span className="text-[#262322]">GROCERY</span>
            <span className="text-stroke-ink">GROCERY</span>
            <span className="text-stroke-ink">GROCERY</span>
          </div>
        </div>

        {/* Floating Cutout 1: Rosemary & Oat Soap (Left) */}
        <div
          ref={soapRef}
          className="hidden sm:block pointer-events-none absolute left-[10%] md:left-[15%] top-[24%] w-[135px] md:w-[175px] aspect-[180/145] z-20 will-change-transform"
        >
          <div className="w-full h-full animate-float-gentle">
            <HeroSoapCutout />
          </div>
        </div>

        {/* Floating Cutout 2: Golden Oat Cookie & Cashew (Top-Right) */}
        <div
          ref={biscuitRef}
          className="hidden sm:block pointer-events-none absolute right-[12%] md:right-[16%] -top-[14%] md:-top-[18%] w-[125px] md:w-[162px] aspect-square z-20 will-change-transform"
        >
          <div className="w-full h-full animate-float-gentle-alt">
            <HeroBiscuitCutout />
          </div>
        </div>

        {/* Floating Cutout 3: Dark Chocolate & Coffee Beans (Bottom-Right) */}
        <div
          ref={chocRef}
          className="hidden sm:block pointer-events-none absolute right-[12%] md:right-[16%] bottom-[-6%] w-[130px] md:w-[168px] aspect-[175/155] z-20 will-change-transform"
        >
          <div className="w-full h-full animate-float-gentle">
            <HeroChocolateCutout />
          </div>
        </div>
      </div>

      {/* Primary Zigzag CTA */}
      <div className="relative z-20 mt-8 sm:mt-10">
        <ZigzagButton onClick={onOpenProducts}>Our products</ZigzagButton>
      </div>
    </section>
  );
}
