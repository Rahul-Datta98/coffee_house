import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import { BeeVracCrest } from './BrandElements';
import type { PageRoute } from './HeaderAndMenu';

interface FooterSectionProps {
  onNavigate: (page: PageRoute) => void;
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  return (
    <footer className="relative lg:sticky lg:bottom-0 z-0 bg-[#FED6A2] rounded-t-[28px] sm:rounded-t-[36px] px-4 sm:px-8 pt-6 pb-8 sm:pb-10">
      {/* Architectural 3-column black hairline grid matching beevrac.fr */}
      <div className="max-w-[1380px] mx-auto rounded-[20px] border border-[#262322] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Column 1 (Left): Circular BeeVrac Seal + lower architectural cell */}
        <div className="lg:col-span-3 flex flex-col border-b lg:border-b-0 lg:border-r border-[#262322]">
          <div className="flex items-center justify-center py-12 lg:py-16 border-b border-[#262322]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="BeeVrac – back to home"
              className="transition-transform duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#262322] rounded-full"
            >
              <BeeVracCrest variant="circle" />
            </button>
          </div>
          <div className="flex-1 min-h-[90px] lg:min-h-[240px] flex flex-col justify-end p-6 text-[12px] text-[#262322]/75">
            <p className="font-medium">Cronenbourg · Strasbourg</p>
            <p className="mt-0.5">Bulk · Organic · Short Chain · Deposit</p>
          </div>
        </div>

        {/* Column 2 (Center): Tagline, Opening Hours, Address */}
        <div className="lg:col-span-3 p-8 sm:p-10 flex flex-col justify-between gap-10 border-b lg:border-b-0 lg:border-r border-[#262322]">
          <p className="text-[15px] leading-[1.6] font-medium text-[#262322] max-w-[240px]">
            Independent &amp; committed zero-waste grocery store for all your everyday shopping.
          </p>

          <dl className="space-y-8">
            <div className="flex items-start gap-3">
              <span className="mt-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F6A01A] border border-[#262322] shrink-0">
                <Clock className="w-3.5 h-3.5 text-[#262322]" aria-hidden="true" />
              </span>
              <div className="space-y-5 text-[14px] text-[#262322]">
                <div>
                  <dt className="font-script-beevrac text-[26px] font-bold leading-none text-[#262322]">
                    Tue. to Fri.
                  </dt>
                  <dd className="mt-1.5 tabular-nums leading-snug">
                    9:30 AM – 1:00 PM | 2:30 PM – 7:30 PM
                  </dd>
                </div>
                <div>
                  <dt className="font-script-beevrac text-[26px] font-bold leading-none text-[#262322]">
                    Saturday
                  </dt>
                  <dd className="mt-1.5 tabular-nums leading-snug">
                    9:30 AM – 1:00 PM | 2:30 PM – 6:00 PM
                  </dd>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F6A01A] border border-[#262322] shrink-0">
                <MapPin className="w-3.5 h-3.5 text-[#262322]" aria-hidden="true" />
              </span>
              <div className="text-[14px] text-[#262322]">
                <dt className="font-script-beevrac text-[26px] font-bold leading-none text-[#262322]">
                  Find us
                </dt>
                <dd className="mt-1.5 leading-relaxed">
                  36 route de Mittelhausbergen
                  <br />
                  67200 Strasbourg, France
                  <br />
                  <span className="tabular-nums font-medium">T. +33 9 81 36 26 24</span>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Column 3 (Right): Massive Stacked Display Nav + Bottom Legal & Social */}
        <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between gap-12">
          <nav aria-label="Footer navigation">
            <ul className="space-y-1">
              {[
                { label: 'Products', page: 'products' as PageRoute },
                { label: 'Brands', page: 'partners' as PageRoute },
                { label: 'News', page: 'news' as PageRoute },
                { label: 'About', page: 'about' as PageRoute },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page)}
                    className="font-display-beevrac text-[clamp(2.6rem,5.4vw,4.7rem)] text-[#262322] hover:text-[#FAF7F4] transition-colors leading-[0.94] text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <button
              type="button"
              onClick={() => onNavigate('legal')}
              className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#262322] hover:underline cursor-pointer"
            >
              Legal Notice
            </button>

            <div className="flex items-center gap-4 text-[#262322]">
              <a
                href="https://www.facebook.com/BeeVrac/"
                target="_blank"
                rel="noreferrer"
                aria-label="BeeVrac on Facebook"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#262322] hover:text-[#FED6A2] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12c0-5.52-4.48-10-10-10z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/beevrac/"
                target="_blank"
                rel="noreferrer"
                aria-label="BeeVrac on Instagram"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#262322] hover:text-[#FED6A2] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <span className="font-display-beevrac text-[13px] tracking-tight border-l border-[#262322]/35 pl-3">
                BEEVRAC STRASBOURG
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
