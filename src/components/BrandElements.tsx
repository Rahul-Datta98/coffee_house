import React, { useEffect, useRef, useState } from 'react';
import type { ProductItem } from '../utils/storeLogic';
import { useWindowScrollEffect } from '../utils/useScrollMotion';

export function BeeVracCrest({
  variant = 'hanging',
  className = '',
}: {
  variant?: 'hanging' | 'circle';
  className?: string;
}) {
  if (variant === 'circle') {
    return (
      <div
        className={`relative inline-flex items-center justify-center w-28 h-28 rounded-full bg-[#262322] text-[#FAF7F4] border-[2px] border-[#262322] shadow-sm select-none ${className}`}
      >
        <div className="absolute inset-1.5 rounded-full border border-[#FAF7F4]/75 pointer-events-none" />
        <div className="flex flex-col items-center leading-none -mt-0.5">
          <div className="flex items-center gap-0.5">
            <svg width="16" height="14" viewBox="0 0 20 18" fill="none" aria-hidden="true" className="-mr-0.5">
              <ellipse cx="7" cy="6" rx="4.5" ry="2.6" transform="rotate(-25 7 6)" stroke="#FAF7F4" strokeWidth="1.2" />
              <ellipse cx="13" cy="5.5" rx="4" ry="2.3" transform="rotate(22 13 5.5)" stroke="#FAF7F4" strokeWidth="1.2" />
              <ellipse cx="10" cy="11.5" rx="3.2" ry="4" fill="#FED6A2" stroke="#FAF7F4" strokeWidth="1" />
              <line x1="7.5" y1="11" x2="12.5" y2="11" stroke="#262322" strokeWidth="1.2" />
              <line x1="7.8" y1="13.2" x2="12.2" y2="13.2" stroke="#262322" strokeWidth="1.2" />
            </svg>
            <span className="font-script-beevrac text-[30px] font-bold tracking-tight text-[#FAF7F4]">
              Bee
            </span>
          </div>
          <span className="font-script-beevrac text-[32px] font-bold tracking-tight text-[#FAF7F4] -mt-2.5">
            Vrac
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center w-[98px] h-[106px] bg-[#262322] text-[#FAF7F4] rounded-b-[49px] pt-2 pb-4 shadow-[0_6px_18px_rgba(38,35,34,0.16)] transition-transform duration-200 hover:translate-y-0.5 select-none ${className}`}
    >
      <div className="absolute inset-x-1.5 top-0 bottom-1.5 rounded-b-[44px] border-x border-b border-[#FAF7F4]/80 pointer-events-none" />
      <div className="flex items-center gap-0.5 -ml-1">
        <svg width="16" height="14" viewBox="0 0 20 18" fill="none" aria-hidden="true">
          <ellipse cx="7" cy="6" rx="4.5" ry="2.6" transform="rotate(-25 7 6)" stroke="#FAF7F4" strokeWidth="1.2" />
          <ellipse cx="13" cy="5.5" rx="4" ry="2.3" transform="rotate(22 13 5.5)" stroke="#FAF7F4" strokeWidth="1.2" />
          <ellipse cx="10" cy="11.5" rx="3.2" ry="4" fill="#FED6A2" stroke="#FAF7F4" strokeWidth="1" />
          <line x1="7.5" y1="11" x2="12.5" y2="11" stroke="#262322" strokeWidth="1.2" />
          <line x1="7.8" y1="13.2" x2="12.2" y2="13.2" stroke="#262322" strokeWidth="1.2" />
        </svg>
        <span className="font-script-beevrac text-[28px] font-bold leading-none text-[#FAF7F4]">
          Bee
        </span>
      </div>
      <span className="font-script-beevrac text-[30px] font-bold leading-none text-[#FAF7F4] -mt-1.5">
        Vrac
      </span>
    </div>
  );
}

/**
 * Replicates beevrac.fr's GSAP SplitText staggered handwritten script reveal
 * with full screen-reader accessibility.
 */
export function SplitScriptText({
  text,
  className = '',
  delayBaseMs = 60,
}: {
  text: string;
  className?: string;
  delayBaseMs?: number;
}) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            className="animate-split-char"
            style={{ animationDelay: `${delayBaseMs + idx * 28}ms` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
}

export function ZigzagButton({
  children,
  onClick,
  className = '',
  ariaLabel,
  type = 'button',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit';
}) {
  const zigzagPath =
    'M 6 6 L 14 2 L 22 7 L 30 2 L 38 7 L 46 2 L 54 7 L 62 2 L 70 7 L 78 2 L 86 7 L 94 2 L 102 7 L 110 2 L 118 7 L 126 2 L 134 7 L 142 2 L 150 7 L 158 2 L 166 7 L 174 2 L 182 7 L 190 2 L 198 7 L 206 2 L 214 6 L 210 52 L 202 56 L 194 51 L 186 56 L 178 51 L 170 56 L 162 51 L 154 56 L 146 51 L 138 56 L 130 51 L 122 56 L 114 51 L 106 56 L 98 51 L 90 56 L 82 51 L 74 56 L 66 51 L 58 56 L 50 51 L 42 56 L 34 51 L 26 56 L 18 51 L 10 56 L 2 52 Z';

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`group relative inline-flex items-center justify-center min-w-[216px] h-[58px] px-9 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#262322] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0.5 ${className}`}
    >
      <svg
        viewBox="0 0 220 62"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
      >
        <path
          d={zigzagPath}
          transform="translate(3, 3.5)"
          fill="#262322"
          className="transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:translate-y-[2px]"
        />
        <path
          d={zigzagPath}
          fill="#F6A01A"
          stroke="#262322"
          strokeWidth="2"
          strokeLinejoin="round"
          className="transition-colors duration-200 group-hover:fill-[#FBB034]"
        />
      </svg>
      <span className="relative z-10 font-script-beevrac text-[24px] font-bold tracking-wide text-[#262322] whitespace-nowrap shrink-0">
        {children}
      </span>
    </button>
  );
}

export function WavyUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 8"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`h-[6px] w-full ${className}`}
    >
      <path
        d="M1 4.5 C6 1, 11 7.5, 16 4.5 C21 1, 26 7.5, 31 4.5 C36 1, 41 7.5, 46 4.5 C51 1, 56 7.5, 61 4.5 C66 1, 71 7.5, 76 4.5 C81 1, 86 7.5, 91 4.5 C96 1, 101 7.5, 106 4.5 C111 1, 116 7.5, 119 4.5"
        stroke="#F6A01A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ScrollFlightRibbon() {
  const pathRef = useRef<SVGPathElement>(null);
  const totalLenRef = useRef<number>(2400);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    totalLenRef.current = len;
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len * 0.72}`;
  }, []);

  useWindowScrollEffect((progress) => {
    const path = pathRef.current;
    if (!path) return;
    const len = totalLenRef.current;
    const drawFraction = Math.min(1, 0.28 + progress * 0.72);
    path.style.strokeDashoffset = `${(len * (1 - drawFraction)).toFixed(1)}`;
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-90"
    >
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <path
          ref={pathRef}
          d="M 1060 -60 C 1100 180, 1080 340, 920 440 C 740 550, 420 590, 320 470 C 230 360, 390 250, 560 320 C 760 400, 940 560, 880 960"
          stroke="#FED6A2"
          strokeWidth="16"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Reusable tilted kinetic page banner matching beevrac.fr inner pages
 * (Partners, Weekly Basket, News, About, Legal).
 */
export function PageMarqueeHero({
  scriptKicker,
  rows,
  showRibbon = true,
  apricotBg = false,
}: {
  scriptKicker: string;
  rows: string[];
  showRibbon?: boolean;
  apricotBg?: boolean;
}) {
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);

  useWindowScrollEffect((_progress, scrollY) => {
    const t = Math.min(1, scrollY / 700);
    rowRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dir = idx % 2 === 0 ? -1 : 1;
      el.style.transform = `translate3d(${(dir * t * 90).toFixed(1)}px, 0, 0)`;
    });
  });

  return (
    <div
      className={`relative pt-14 sm:pt-20 pb-12 sm:pb-16 overflow-x-clip flex flex-col items-center ${
        apricotBg ? 'bg-[#FED6A2]' : ''
      }`}
    >
      {showRibbon && !apricotBg && (
        <svg
          viewBox="0 0 1440 360"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 inset-x-0 w-full h-[360px] z-0 opacity-90"
        >
          <path
            d="M 340 -40 C 370 150, 470 250, 740 165 C 1020 80, 1180 150, 1100 245 C 1020 330, 760 220, 560 290 C 440 330, 380 350, 340 360"
            stroke="#FED6A2"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </svg>
      )}

      <div className="relative z-20 font-script-beevrac text-[42px] sm:text-[54px] font-bold text-[#F6A01A] leading-none -rotate-4 mb-[-18px] sm:mb-[-24px] select-none">
        <SplitScriptText text={scriptKicker} />
      </div>

      <h1 className="sr-only">{rows.join(' ')}</h1>

      <div
        aria-hidden="true"
        className="relative z-10 flex flex-col items-center gap-2 sm:gap-3 -rotate-[1.5deg] scale-[1.03] select-none w-full"
      >
        {rows.map((word, rIdx) => (
          <div
            key={`${word}-${rIdx}`}
            ref={(el) => {
              rowRefs.current[rIdx] = el;
            }}
            className="flex items-center justify-center gap-6 sm:gap-9 whitespace-nowrap font-display-beevrac text-[clamp(2.9rem,8.4vw,7.4rem)] will-change-transform"
          >
            <span className="text-stroke-ink">{word}</span>
            <span className="text-stroke-ink">{word}</span>
            <span className="text-[#262322]">{word}</span>
            <span className="text-stroke-ink">{word}</span>
            <span className="text-stroke-ink">{word}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSoapCutout() {
  return (
    <svg
      viewBox="0 0 180 145"
      fill="none"
      aria-hidden="true"
      className="w-full h-full drop-shadow-[0_14px_18px_rgba(38,35,34,0.22)]"
    >
      <defs>
        <linearGradient id="soapTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ECEAD9" />
          <stop offset="100%" stopColor="#D6D3BD" />
        </linearGradient>
        <linearGradient id="soapFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DFDCC8" />
          <stop offset="100%" stopColor="#C3BFAA" />
        </linearGradient>
      </defs>
      <path d="M 22 30 L 146 18 L 154 34 L 28 46 Z" fill="url(#soapTop)" />
      <path d="M 22 30 L 146 18 L 152 108 L 28 118 Z" fill="url(#soapFront)" stroke="#B0AC97" strokeWidth="1" />
      <g fill="#5C5848" opacity="0.55">
        <circle cx="48" cy="46" r="1.8" />
        <circle cx="72" cy="39" r="1.2" />
        <circle cx="96" cy="54" r="2.1" />
        <circle cx="122" cy="42" r="1.5" />
        <circle cx="62" cy="68" r="1.4" />
        <circle cx="110" cy="72" r="1.9" />
        <circle cx="134" cy="64" r="1.2" />
        <circle cx="84" cy="84" r="1.6" />
        <circle cx="46" cy="92" r="1.4" />
        <circle cx="126" cy="90" r="1.8" />
        <circle cx="102" cy="98" r="1.2" />
        <circle cx="66" cy="52" r="1.1" />
        <circle cx="140" cy="82" r="1.3" />
      </g>
      <path d="M 26 84 C 66 96, 114 114, 166 136" stroke="#3F5E2A" strokeWidth="2.4" strokeLinecap="round" />
      <g stroke="#4E7334" strokeWidth="2.2" strokeLinecap="round">
        <path d="M 46 90 L 34 74" />
        <path d="M 52 92 L 38 106" />
        <path d="M 68 97 L 56 79" />
        <path d="M 74 99 L 58 114" />
        <path d="M 92 106 L 82 86" />
        <path d="M 98 108 L 80 124" />
        <path d="M 116 115 L 108 95" />
        <path d="M 122 117 L 104 132" />
        <path d="M 138 124 L 134 106" />
        <path d="M 146 127 L 130 138" />
      </g>
      <g stroke="#6D9448" strokeWidth="1.6" strokeLinecap="round">
        <path d="M 60 94 L 54 81" />
        <path d="M 86 103 L 78 90" />
        <path d="M 112 113 L 105 99" />
        <path d="M 134 122 L 128 110" />
      </g>
    </svg>
  );
}

export function HeroBiscuitCutout() {
  return (
    <svg
      viewBox="0 0 165 160"
      fill="none"
      aria-hidden="true"
      className="w-full h-full drop-shadow-[0_14px_18px_rgba(38,35,34,0.22)]"
    >
      <defs>
        <radialGradient id="cookieGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#E4A84D" />
          <stop offset="70%" stopColor="#C7822B" />
          <stop offset="100%" stopColor="#9C5D18" />
        </radialGradient>
        <linearGradient id="cashewGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6E3AF" />
          <stop offset="100%" stopColor="#D7B26A" />
        </linearGradient>
      </defs>
      <circle cx="102" cy="64" r="50" fill="url(#cookieGrad)" />
      <circle cx="102" cy="64" r="46" stroke="#B26E1F" strokeWidth="1.5" strokeDasharray="3 5" opacity="0.6" />
      <g fill="#7A4410" opacity="0.55">
        <ellipse cx="82" cy="44" rx="4" ry="2.2" transform="rotate(20 82 44)" />
        <ellipse cx="114" cy="38" rx="3.5" ry="2" transform="rotate(-15 114 38)" />
        <ellipse cx="128" cy="64" rx="4.5" ry="2.4" transform="rotate(42 128 64)" />
        <ellipse cx="96" cy="70" rx="3.8" ry="2.1" transform="rotate(-25 96 70)" />
        <ellipse cx="114" cy="92" rx="4.2" ry="2" transform="rotate(12 114 92)" />
        <ellipse cx="78" cy="84" rx="3.4" ry="1.9" transform="rotate(35 78 84)" />
        <circle cx="106" cy="54" r="2.2" />
        <circle cx="88" cy="58" r="1.8" />
        <circle cx="122" cy="78" r="2" />
      </g>
      <path
        d="M 52 138 C 30 132, 24 104, 44 86 C 62 70, 92 70, 102 84 C 108 92, 98 105, 86 104 C 72 103, 62 110, 62 122 C 62 132, 60 140, 52 138 Z"
        fill="url(#cashewGrad)"
        stroke="#BA924B"
        strokeWidth="1.4"
      />
      <path
        d="M 48 118 C 50 100, 66 86, 86 88"
        stroke="#FAF1D4"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function HeroChocolateCutout() {
  return (
    <svg
      viewBox="0 0 175 155"
      fill="none"
      aria-hidden="true"
      className="w-full h-full drop-shadow-[0_14px_18px_rgba(38,35,34,0.28)]"
    >
      <defs>
        <linearGradient id="chocTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5C3422" />
          <stop offset="100%" stopColor="#351B10" />
        </linearGradient>
      </defs>
      <g transform="rotate(-14 82 76)">
        <rect x="26" y="24" width="104" height="96" rx="8" fill="#2A140B" />
        <rect x="26" y="20" width="104" height="92" rx="7" fill="url(#chocTop)" stroke="#6D3F2A" strokeWidth="1.5" />
        <rect x="38" y="32" width="80" height="68" rx="4" fill="#3D2014" stroke="#6B3D28" strokeWidth="1.2" />
        <line x1="44" y1="48" x2="112" y2="48" stroke="#5A3321" strokeWidth="3" strokeLinecap="round" />
        <line x1="44" y1="64" x2="112" y2="64" stroke="#5A3321" strokeWidth="3" strokeLinecap="round" />
        <line x1="44" y1="80" x2="112" y2="80" stroke="#5A3321" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="translate(114 70) rotate(18)">
        <ellipse cx="18" cy="14" rx="18" ry="13" fill="#4E2B19" stroke="#2D150A" strokeWidth="1.4" />
        <path d="M 3 14 C 12 10, 22 18, 33 14" stroke="#220F07" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="14" cy="9" rx="7" ry="3" fill="#78482F" opacity="0.45" />
      </g>
      <g transform="translate(96 104) rotate(-22)">
        <ellipse cx="16" cy="12" rx="16" ry="11.5" fill="#3C1F11" stroke="#220F07" strokeWidth="1.4" />
        <path d="M 3 12 C 11 8, 20 15, 29 12" stroke="#180903" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="12" cy="8" rx="6" ry="2.5" fill="#6A3C24" opacity="0.45" />
      </g>
    </svg>
  );
}

export function ProductVisual({ product, className = '' }: { product: ProductItem; className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.image && !imgFailed) {
    return (
      <img
        src={product.image}
        alt={`${product.name} - ${product.category}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
      />
    );
  }

  const variant = product.artworkVariant ?? 'granola';

  return (
    <div
      className={`w-full h-full flex items-center justify-center p-6 bg-gradient-to-br from-[#FBF5EC] via-[#F6EDE0] to-[#F2E2C9] transition-transform duration-500 group-hover:scale-105 ${className}`}
    >
      {variant === 'hopfield' && (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-[0_12px_18px_rgba(38,35,34,0.16)]" aria-hidden="true">
          <path d="M104 24 H136 V54 C136 74 156 84 156 108 V206 C156 216 148 222 138 222 H102 C92 222 84 216 84 206 V108 C84 84 104 74 104 54 Z" fill="#5A3316" stroke="#262322" strokeWidth="2.5" />
          <rect x="102" y="16" width="36" height="10" rx="3" fill="#F6A01A" stroke="#262322" strokeWidth="2" />
          <rect x="88" y="106" width="64" height="86" rx="4" fill="#FAF7F4" stroke="#262322" strokeWidth="2" />
          <circle cx="120" cy="134" r="16" fill="#2E7D32" opacity="0.16" />
          <path d="M120 120 C128 126, 130 138, 120 146 C110 138, 112 126, 120 120 Z" fill="#2E7D32" stroke="#262322" strokeWidth="1.5" />
          <text x="120" y="166" textAnchor="middle" fill="#262322" fontFamily="Bowlby One, sans-serif" fontSize="11">HOPFIELD</text>
          <text x="120" y="180" textAnchor="middle" fill="#F6A01A" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="7.2">ALSACE ORGANIC</text>
          <path d="M96 64 C96 86 92 94 92 104" stroke="#FAF7F4" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
        </svg>
      )}
      {variant === 'granola' && (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-[0_12px_18px_rgba(38,35,34,0.16)]" aria-hidden="true">
          <rect x="64" y="64" width="112" height="148" rx="22" fill="#EFE4D2" stroke="#262322" strokeWidth="2.5" />
          <rect x="70" y="96" width="100" height="108" rx="14" fill="#C78A3B" />
          <g fill="#4E2A17">
            <rect x="82" y="108" width="14" height="12" rx="3" transform="rotate(14 82 108)" />
            <rect x="132" y="116" width="16" height="12" rx="3" transform="rotate(-12 132 116)" />
            <rect x="104" y="142" width="14" height="13" rx="3" transform="rotate(20 104 142)" />
            <rect x="84" y="170" width="15" height="11" rx="3" transform="rotate(-8 84 170)" />
            <rect x="140" y="166" width="14" height="14" rx="3" transform="rotate(18 140 166)" />
          </g>
          <g fill="#E9C486">
            <ellipse cx="114" cy="112" rx="9" ry="5" />
            <ellipse cx="94" cy="134" rx="8" ry="4.5" />
            <ellipse cx="144" cy="146" rx="9" ry="5" />
            <ellipse cx="122" cy="176" rx="10" ry="5" />
          </g>
          <rect x="66" y="54" width="108" height="11" rx="5" fill="#F6A01A" stroke="#262322" strokeWidth="2" />
          <rect x="74" y="40" width="92" height="15" rx="6" fill="#FAF7F4" stroke="#262322" strokeWidth="2.5" />
          <rect x="78" y="128" width="84" height="44" rx="4" fill="#FAF7F4" stroke="#262322" strokeWidth="2" />
          <text x="120" y="148" textAnchor="middle" fill="#262322" fontFamily="Bowlby One, sans-serif" fontSize="10.5">CHOCO BOOST</text>
          <text x="120" y="162" textAnchor="middle" fill="#F6A01A" fontFamily="Caveat, cursive" fontWeight="700" fontSize="13">Bulk Granola</text>
        </svg>
      )}
      {variant === 'jus' && (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-[0_12px_18px_rgba(38,35,34,0.16)]" aria-hidden="true">
          <path d="M102 22 H138 V52 C138 72 162 84 162 112 V206 C162 216 154 222 144 222 H96 C86 222 78 216 78 206 V112 C78 84 102 72 102 52 Z" fill="#E39D28" stroke="#262322" strokeWidth="2.5" />
          <rect x="100" y="14" width="40" height="12" rx="3" fill="#262322" />
          <rect x="84" y="110" width="72" height="78" rx="4" fill="#FAF7F4" stroke="#262322" strokeWidth="2" />
          <circle cx="112" cy="134" r="11" fill="#E65100" stroke="#262322" strokeWidth="1.5" />
          <circle cx="128" cy="136" r="10" fill="#F2C94C" stroke="#262322" strokeWidth="1.5" />
          <path d="M118 122 C122 114, 130 114, 128 120" stroke="#2E7D32" strokeWidth="2.2" strokeLinecap="round" />
          <text x="120" y="164" textAnchor="middle" fill="#262322" fontFamily="Bowlby One, sans-serif" fontSize="9.2">APPLE-QUINCE</text>
          <text x="120" y="177" textAnchor="middle" fill="#2E7D32" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="7.2">DEPOSIT · WOERTH</text>
        </svg>
      )}
      {variant === 'savon' && (
        <div className="w-44 h-36">
          <HeroSoapCutout />
        </div>
      )}
      {variant === 'lentilles' && (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5" aria-hidden="true">
          <rect x="66" y="64" width="108" height="146" rx="20" fill="#E8E4D8" stroke="#262322" strokeWidth="2.5" />
          <rect x="72" y="92" width="96" height="110" rx="14" fill="#4F6B46" />
          <rect x="68" y="54" width="104" height="11" rx="5" fill="#F6A01A" stroke="#262322" strokeWidth="2" />
          <rect x="78" y="128" width="84" height="44" rx="4" fill="#FAF7F4" stroke="#262322" strokeWidth="2" />
          <text x="120" y="148" textAnchor="middle" fill="#262322" fontFamily="Bowlby One, sans-serif" fontSize="9.8">GREEN LENTILS</text>
          <text x="120" y="162" textAnchor="middle" fill="#2E7D32" fontFamily="Caveat, cursive" fontWeight="700" fontSize="12.5">Kochersberg Organic</text>
        </svg>
      )}
      {variant === 'cafe' && (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5" aria-hidden="true">
          <path d="M68 62 H172 L180 208 C180 216 174 220 166 220 H74 C66 220 60 216 60 208 Z" fill="#D4B48C" stroke="#262322" strokeWidth="2.5" />
          <path d="M68 62 L78 38 H162 L172 62 Z" fill="#C49F72" stroke="#262322" strokeWidth="2.5" />
          <rect x="78" y="108" width="84" height="72" rx="4" fill="#FAF7F4" stroke="#262322" strokeWidth="2" />
          <ellipse cx="120" cy="132" rx="14" ry="10" fill="#4E2B19" stroke="#262322" strokeWidth="1.5" />
          <text x="120" y="162" textAnchor="middle" fill="#262322" fontFamily="Bowlby One, sans-serif" fontSize="10">MOKA SIDAMO</text>
          <text x="120" y="174" textAnchor="middle" fill="#F6A01A" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="6.8">ROASTED IN STRASBOURG</text>
        </svg>
      )}
      {variant === 'chocolat' && (
        <div className="w-44 h-40">
          <HeroChocolateCutout />
        </div>
      )}
    </div>
  );
}
