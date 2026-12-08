import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  MapPin,
  Clock,
  Leaf,
  Recycle,
  ShoppingBasket,
} from 'lucide-react';
import type { PageRoute } from './HeaderAndMenu';
import {
  IMAGES,
  LARGE_BASKET_ITEMS,
  NEWS_ARTICLES,
  PARTNER_DIRECTORY,
  PRODUCTS,
  SMALL_BASKET_ITEMS,
} from '../data/beevracData';
import {
  computeShoppingListStats,
  filterProducts,
  validateBasketReservation,
  type BasketReservationInput,
  type ProductBadge,
  type ProductItem,
  type ShoppingListEntry,
} from '../utils/storeLogic';
import {
  PageMarqueeHero,
  ProductVisual,
  SplitScriptText,
  WavyUnderline,
  ZigzagButton,
} from './BrandElements';

const CATEGORIES = [
  'All',
  'Drinks',
  'Coffee, Tea & Co.',
  'Dried Fruits & Snacks',
  'Breakfast',
  'Savory Pantry',
  'Makeup',
  'Cosmetics & Home',
];

const BADGE_FILTERS: Array<ProductBadge | 'ALL'> = ['ALL', 'ORGANIC', 'VEGAN', 'LOCAL', 'DEPOSIT'];

const BADGE_PILL_STYLES: Record<ProductBadge, string> = {
  ORGANIC: 'bg-[#2E7D32] text-white',
  VEGAN: 'bg-[#F2E205] text-[#262322]',
  LOCAL: 'bg-[#F6A01A] text-[#262322]',
  DEPOSIT: 'bg-[#262322] text-[#FED6A2]',
};

/* ============================================================================
 * 1. OUR PRODUCTS PAGE (Exact match to beevrac.fr/nos-produits/ split apricot hero)
 * ========================================================================== */
export function OurProductsPage({
  initialShowList,
  shoppingList,
  onUpdateQuantity,
  onClearList,
  onSelectProduct,
}: {
  initialShowList?: boolean;
  shoppingList: ShoppingListEntry[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onClearList: () => void;
  onSelectProduct: (product: ProductItem) => void;
}) {
  const [department, setDepartment] = useState<'All' | 'Food' | 'Non-Food'>('All');
  const [category, setCategory] = useState<string>('All');
  const [badgeFilter, setBadgeFilter] = useState<ProductBadge | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showListTab, setShowListTab] = useState<boolean>(Boolean(initialShowList));

  const catalogAnchorRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        department,
        category,
        badge: badgeFilter,
        query: searchQuery,
      }),
    [department, category, badgeFilter, searchQuery]
  );

  const listStats = useMemo(
    () => computeShoppingListStats(shoppingList, PRODUCTS),
    [shoppingList]
  );

  const quantityMap = useMemo(
    () => new Map(shoppingList.map((e) => [e.productId, e.quantity])),
    [shoppingList]
  );

  const handleSelectDepartment = (dept: 'Food' | 'Non-Food') => {
    setShowListTab(false);
    setDepartment((prev) => (prev === dept ? 'All' : dept));
    setCategory('All');
    catalogAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="animate-page-enter">
      {/* Split Apricot Hero matching beevrac.fr/nos-produits/ */}
      <section className="relative bg-[#FED6A2] border-b border-[#262322] overflow-hidden min-h-[62vh] sm:min-h-[72vh] flex flex-col justify-between">
        {/* Continuous center vertical hairline dropping from the hanging BeeVrac crest */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-[#262322] z-10"
        />

        {/* Tilted Repeating OUR PRODUCTS Marquee + Eco-friendly Script */}
        <div className="relative z-20 pt-8 sm:pt-12 pb-6">
          <PageMarqueeHero
            scriptKicker="Eco-friendly"
            rows={['OUR PRODUCTS']}
            showRibbon={false}
            apricotBg={false}
          />
        </div>

        {/* Interactive Split FOOD | (+) | NON-FOOD stage */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-12 pb-16 sm:pb-24 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-0 items-center">
          {/* Center circular (+) emblem on the vertical hairline */}
          <div
            aria-hidden="true"
            className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#262322] text-[#FED6A2] items-center justify-center shadow-sm z-30"
          >
            <Plus className="w-5 h-5 stroke-[2.8]" />
          </div>

          <div className="flex flex-col items-center justify-center text-center sm:pr-12">
            <button
              type="button"
              onClick={() => handleSelectDepartment('Food')}
              className={`group cursor-pointer transition-transform duration-200 hover:-translate-y-1 ${
                department === 'Food' ? 'scale-105' : ''
              }`}
            >
              <span className="block font-display-beevrac text-[clamp(2rem,3.6vw,3.1rem)] text-[#262322] group-hover:text-[#FAF7F4] transition-colors">
                FOOD
              </span>
              <span className="block text-[13px] font-semibold text-[#262322]/75 mt-2">
                {department === 'Food' ? 'Showing Food aisle · Click to show all' : 'Bulk pantry, tea, snacks & deposit drinks'}
              </span>
            </button>
          </div>

          <div className="flex flex-col items-center justify-center text-center sm:pl-12">
            <button
              type="button"
              onClick={() => handleSelectDepartment('Non-Food')}
              className={`group cursor-pointer transition-transform duration-200 hover:-translate-y-1 ${
                department === 'Non-Food' ? 'scale-105' : ''
              }`}
            >
              <span className="block font-display-beevrac text-[clamp(2rem,3.6vw,3.1rem)] text-[#262322] group-hover:text-[#FAF7F4] transition-colors">
                NON-FOOD
              </span>
              <span className="block text-[13px] font-semibold text-[#262322]/75 mt-2">
                {department === 'Non-Food' ? 'Showing Non-Food aisle · Click to show all' : 'Refillable makeup, soaps & home care'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Catalog & Persistent My Bulk List */}
      <section
        ref={catalogAnchorRef}
        className="max-w-[1360px] mx-auto px-5 sm:px-12 py-14 sm:py-20 space-y-8"
      >
        {/* Top Switcher: Catalog vs My Bulk List */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#262322]/20">
          <div className="inline-flex p-1 rounded-xl bg-[#FED6A2]/60 border border-[#262322]/25">
            <button
              type="button"
              onClick={() => setShowListTab(false)}
              className={`px-4 py-2 rounded-lg text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                !showListTab
                  ? 'bg-[#262322] text-[#FAF7F4]'
                  : 'text-[#262322] hover:bg-[#FAF7F4]/60'
              }`}
            >
              Catalog ({PRODUCTS.length})
            </button>
            <button
              type="button"
              onClick={() => setShowListTab(true)}
              className={`px-4 py-2 rounded-lg text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                showListTab
                  ? 'bg-[#262322] text-[#FAF7F4]'
                  : 'text-[#262322] hover:bg-[#FAF7F4]/60'
              }`}
            >
              My Bulk List ({listStats.totalUnits})
            </button>
          </div>

          {listStats.totalUnits > 0 && (
            <div className="flex items-center gap-4 text-[13px] font-semibold text-[#262322] tabular-nums">
              <span>Estimate: €{listStats.estimatedTotalEur.toFixed(2)}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#2E7D32] inline-flex items-center gap-1">
                <Recycle className="w-4 h-4" aria-hidden="true" />
                {listStats.packagingSaved} package{listStats.packagingSaved > 1 ? 's' : ''} saved
              </span>
            </div>
          )}
        </div>

        {!showListTab ? (
          <>
            {/* Search + Label Filters */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-5 relative">
                <label htmlFor="catalog-search" className="sr-only">
                  Search for a product or producer
                </label>
                <Search
                  className="w-4 h-4 text-[#262322]/50 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="catalog-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search a product, producer, or town..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#262322]/25 text-[14px] text-[#262322] focus:outline-none focus:border-[#262322]"
                />
              </div>

              <div className="md:col-span-7 flex flex-wrap gap-2">
                {BADGE_FILTERS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBadgeFilter(b)}
                    className={`px-3 py-1.5 rounded-lg text-[12px] font-bold uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                      badgeFilter === b
                        ? 'bg-[#262322] text-[#FAF7F4] border-[#262322]'
                        : 'bg-white text-[#262322] border-[#262322]/20 hover:border-[#262322]'
                    }`}
                  >
                    {b === 'ALL' ? 'All Labels' : b}
                  </button>
                ))}
              </div>
            </div>

            {/* Department + Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Food', 'Non-Food'] as const).map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartment(dept)}
                  className={`px-3.5 py-1.5 rounded-lg text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap border ${
                    department === dept
                      ? 'bg-[#F6A01A] text-[#262322] border-[#262322]'
                      : 'bg-white text-[#262322]/80 border-[#262322]/20 hover:border-[#262322]'
                  }`}
                >
                  {dept === 'All' ? 'All Aisles' : dept}
                </button>
              ))}
              <span aria-hidden="true" className="text-[#262322]/30 px-1">
                |
              </span>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#FED6A2] text-[#262322] font-bold border border-[#262322]'
                      : 'bg-[#262322]/5 text-[#262322]/80 hover:bg-[#FED6A2]/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-16 text-center border border-dashed border-[#262322]/25 rounded-2xl bg-white/60">
                <p className="font-display-beevrac text-[24px] text-[#262322]">No products found</p>
                <p className="text-[14px] text-[#262322]/70 mt-1">
                  Try another filter or reset your search query.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDepartment('All');
                    setCategory('All');
                    setBadgeFilter('ALL');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-5 py-2.5 rounded-lg bg-[#262322] text-[#FAF7F4] text-[13px] font-semibold cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProducts.map((product) => {
                  const qty = quantityMap.get(product.id) ?? 0;
                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col rounded-[22px] border border-[#FED6A2] bg-white overflow-hidden shadow-[0_6px_24px_rgba(38,35,34,0.05)]"
                    >
                      <div className="relative aspect-square overflow-hidden bg-[#FAF7F4]">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          aria-label={`View details for ${product.name}`}
                          className="block w-full h-full text-left cursor-pointer"
                        >
                          <ProductVisual product={product} />
                        </button>
                        <div className="pointer-events-none absolute top-3.5 left-3.5 flex flex-col items-start gap-1">
                          {product.badges.map((badge) => (
                            <span
                              key={badge}
                              className={`px-2 py-0.5 text-[10px] font-extrabold tracking-wider uppercase leading-tight ${BADGE_PILL_STYLES[badge]}`}
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                        <div>
                          <div className="inline-flex flex-col mb-2">
                            <span className="text-[13px] font-semibold text-[#F6A01A]">
                              {product.category}
                            </span>
                            <WavyUnderline className="mt-0.5" />
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="block text-left cursor-pointer"
                          >
                            <h3 className="font-display-beevrac text-[22px] text-[#262322] leading-[1.04] group-hover:text-[#D9820B] transition-colors">
                              {product.name}
                            </h3>
                          </button>
                          <p className="text-[12px] text-[#262322]/65 mt-1.5">
                            {product.producer} · {product.origin}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-[#262322]/10">
                          <div>
                            <span className="block text-[16px] font-extrabold text-[#262322] tabular-nums">
                              {product.priceLabel}
                            </span>
                            <span className="block text-[11px] text-[#262322]/60">
                              {product.unitLabel}
                            </span>
                          </div>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, 1)}
                              className="px-3.5 py-2 rounded-lg bg-[#FED6A2] border border-[#262322] text-[12px] font-bold text-[#262322] hover:bg-[#F6A01A] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              + My List
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 bg-[#262322] text-[#FAF7F4] rounded-lg px-1.5 py-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                aria-label={`Remove one unit of ${product.name}`}
                                className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-[13px] font-bold px-1 tabular-nums">{qty}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                aria-label={`Add one unit of ${product.name}`}
                                className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          /* MY BULK LIST TAB */
          <div className="space-y-6 max-w-3xl mx-auto">
            {shoppingList.length === 0 ? (
              <div className="py-16 text-center border border-dashed border-[#262322]/25 rounded-2xl bg-white/70">
                <ShoppingBasket className="w-10 h-10 mx-auto text-[#F6A01A] mb-3" />
                <p className="font-display-beevrac text-[24px] text-[#262322]">
                  Your bulk list is empty
                </p>
                <p className="text-[14px] text-[#262322]/70 mt-1 max-w-md mx-auto">
                  Plan your zero-waste trip ahead of time so you know exactly how many jars and cloth bags to bring.
                </p>
                <button
                  type="button"
                  onClick={() => setShowListTab(false)}
                  className="mt-5 px-5 py-2.5 rounded-xl bg-[#262322] text-[#FAF7F4] text-[13px] font-bold cursor-pointer"
                >
                  Browse catalog
                </button>
              </div>
            ) : (
              <>
                <div className="divide-y divide-[#262322]/10 border border-[#262322]/20 rounded-2xl bg-white overflow-hidden">
                  {shoppingList.map((entry) => {
                    const prod = PRODUCTS.find((p) => p.id === entry.productId);
                    if (!prod) return null;
                    return (
                      <div
                        key={entry.productId}
                        className="p-5 flex items-center justify-between gap-4"
                      >
                        <div>
                          <h3 className="font-bold text-[16px] text-[#262322]">{prod.name}</h3>
                          <p className="text-[12px] text-[#262322]/65">
                            {prod.unitLabel} · {prod.priceLabel}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="inline-flex items-center gap-2 border border-[#262322]/25 rounded-lg px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(prod.id, -1)}
                              aria-label={`Decrease ${prod.name}`}
                              className="p-0.5 hover:text-[#F6A01A] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-[13px] font-bold tabular-nums w-5 text-center">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(prod.id, 1)}
                              aria-label={`Increase ${prod.name}`}
                              className="p-0.5 hover:text-[#F6A01A] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="font-bold text-[15px] tabular-nums w-16 text-right">
                            €{(prod.priceNumeric * entry.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-[#FED6A2] border border-[#262322]">
                  <div className="space-y-1">
                    <p className="text-[13px] font-semibold text-[#262322]/80">
                      Remember to bring {listStats.packagingSaved} clean &amp; dry container
                      {listStats.packagingSaved > 1 ? 's' : ''}!
                    </p>
                    <p className="font-display-beevrac text-[26px] text-[#262322] tabular-nums">
                      Estimated Total: €{listStats.estimatedTotalEur.toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClearList}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#262322] text-[13px] font-bold text-[#262322] hover:bg-[#262322] hover:text-[#FAF7F4] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear list
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. PRODUCT DETAIL PAGE (Full page slide destination for any product card)
 * ========================================================================== */
export function ProductDetailPage({
  product,
  quantity,
  onUpdateQuantity,
  onBackToProducts,
  onSelectProduct,
}: {
  product: ProductItem;
  quantity: number;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onBackToProducts: () => void;
  onSelectProduct: (product: ProductItem) => void;
}) {
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="animate-page-enter max-w-[1320px] mx-auto px-5 sm:px-12 py-10 sm:py-16">
      <button
        type="button"
        onClick={onBackToProducts}
        className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-[#262322] hover:text-[#F6A01A] transition-colors cursor-pointer mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to all products
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-6">
          <div className="relative aspect-square rounded-[26px] overflow-hidden border border-[#FED6A2] bg-white shadow-[0_20px_50px_rgba(38,35,34,0.1)]">
            <ProductVisual product={product} />
            <div className="pointer-events-none absolute top-5 left-5 flex flex-col items-start gap-1.5">
              {product.badges.map((badge) => (
                <span
                  key={badge}
                  className={`px-2.5 py-1 text-[11px] font-extrabold tracking-wider uppercase ${BADGE_PILL_STYLES[badge]}`}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6 pt-2">
          <div className="inline-flex flex-col">
            <span className="text-[14px] font-semibold text-[#F6A01A]">{product.category}</span>
            <WavyUnderline className="mt-0.5" />
          </div>

          <h1 className="font-display-beevrac text-[clamp(2.2rem,4.2vw,3.6rem)] text-[#262322] leading-[0.98] text-balance">
            {product.name}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-[13px] font-semibold text-[#262322]/75">
            <span>{product.producer}</span>
            <span aria-hidden="true">·</span>
            <span>{product.origin}</span>
            <span aria-hidden="true">·</span>
            <span>{product.department}</span>
          </div>

          <p className="text-[16px] leading-[1.75] text-[#262322]/90">{product.description}</p>

          <div className="p-5 rounded-2xl bg-[#FED6A2]/60 border border-[#262322]/25">
            <p className="font-script-beevrac text-[26px] font-bold text-[#262322] leading-none">
              BeeVrac Zero-Waste Tip
            </p>
            <p className="text-[14px] text-[#262322]/85 mt-2 leading-relaxed">
              {product.zeroWasteTip}
            </p>
          </div>

          <div className="pt-4 border-t border-[#262322]/15 flex flex-wrap items-center justify-between gap-5">
            <div>
              <span className="block font-display-beevrac text-[32px] text-[#262322] tabular-nums">
                {product.priceLabel}
              </span>
              <span className="block text-[13px] text-[#262322]/70">{product.unitLabel}</span>
            </div>

            {quantity === 0 ? (
              <ZigzagButton onClick={() => onUpdateQuantity(product.id, 1)}>
                Add to bulk list
              </ZigzagButton>
            ) : (
              <div className="inline-flex items-center gap-3 bg-[#262322] text-[#FAF7F4] rounded-xl px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(product.id, -1)}
                  aria-label={`Remove one unit of ${product.name}`}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/15 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-[16px] font-bold tabular-nums px-2">{quantity} in list</span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(product.id, 1)}
                  aria-label={`Add one unit of ${product.name}`}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/15 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Selection Strip */}
      <div className="mt-20 pt-12 border-t border-[#262322]/20">
        <h2 className="font-display-beevrac text-[28px] text-[#262322] mb-8">
          You might also like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProduct(item)}
              className="group text-left flex flex-col cursor-pointer"
            >
              <div className="aspect-square rounded-[20px] overflow-hidden border border-[#FED6A2] bg-white">
                <ProductVisual product={item} />
              </div>
              <span className="font-display-beevrac text-[20px] text-[#262322] group-hover:text-[#D9820B] transition-colors mt-3">
                {item.name}
              </span>
              <span className="text-[13px] font-semibold text-[#F6A01A] mt-1">{item.category}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. PARTNERS PAGE (Exact match to beevrac.fr/partenaires/ hairline brand list)
 * ========================================================================== */
export function PartnersPage({ onOpenProducts }: { onOpenProducts: () => void }) {
  return (
    <div className="animate-page-enter pb-16">
      <PageMarqueeHero scriptKicker="Suppliers" rows={['PARTNERS']} />

      {/* Full-width hairline-divided partner rows matching ref-partners.png */}
      <section aria-label="Our partner directory" className="mt-6 border-b border-[#262322]">
        {PARTNER_DIRECTORY.map((partner) => (
          <article
            key={partner.id}
            className="border-t border-[#262322] transition-colors duration-200 hover:bg-[#FED6A2]/45"
          >
            <div className="max-w-[1320px] mx-auto px-5 sm:px-14 py-8 sm:py-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
              {/* Square brand emblem tile */}
              <div
                style={{
                  backgroundColor: partner.accentBg,
                  color: partner.accentText,
                }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-[16px] border border-[#262322]/20 shadow-xs flex items-center justify-center shrink-0 font-display-beevrac text-[26px] select-none"
              >
                {partner.monogram}
              </div>

              <div className="flex-1 min-w-0">
                {/* Wavy-underlined amber categories exactly like beevrac.fr/partenaires/ */}
                <div className="inline-flex flex-col max-w-full mb-2">
                  <span className="text-[14px] font-semibold text-[#F6A01A] leading-snug">
                    {partner.categories}
                  </span>
                  <WavyUnderline className="mt-0.5" />
                </div>

                <h2 className="font-display-beevrac text-[clamp(1.65rem,2.6vw,2.2rem)] text-[#262322] leading-tight">
                  {partner.name}
                </h2>

                <p className="text-[14px] text-[#262322]/80 mt-2 max-w-2xl leading-relaxed">
                  {partner.description}
                </p>
              </div>

              <div className="sm:text-right shrink-0 text-[13px] font-semibold text-[#262322]/70 space-y-1">
                <p className="inline-flex sm:justify-end items-center gap-1.5 text-[#262322]">
                  <MapPin className="w-3.5 h-3.5 text-[#F6A01A]" aria-hidden="true" />
                  {partner.location}
                </p>
                <p className="tabular-nums text-[#262322]/65">{partner.distance}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className="mt-14 flex justify-center">
        <ZigzagButton onClick={onOpenProducts}>Explore our products</ZigzagButton>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. WEEKLY BASKET PAGE (Exact match to beevrac.fr/panier-de-la-semaine/)
 * ========================================================================== */
export function WeeklyBasketPage() {
  const [basketForm, setBasketForm] = useState<BasketReservationInput>({
    fullName: '',
    email: '',
    phone: '',
    basketSize: 'small',
    pickupDay: 'thursday',
  });
  const [basketErrors, setBasketErrors] = useState<
    Partial<Record<keyof BasketReservationInput, string>>
  >({});
  const [reservationCode, setReservationCode] = useState<string | null>(null);

  const handleBasketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateBasketReservation(basketForm);
    if (!result.valid) {
      setBasketErrors(result.errors);
      return;
    }
    setBasketErrors({});
    const code = `BV-${Math.floor(1000 + Math.random() * 9000)}`;
    setReservationCode(code);
  };

  return (
    <div className="animate-page-enter pb-20">
      <PageMarqueeHero scriptKicker="Direct from the farm!" rows={['WEEKLY', 'BASKET']} />

      {/* Centered Single-Line Date Heading matching beevrac.fr */}
      <section className="max-w-[1220px] mx-auto px-5 sm:px-10 pt-4 pb-12">
        <h2 className="font-display-beevrac text-[clamp(1.65rem,3.4vw,3.05rem)] text-[#262322] text-center leading-tight mb-12 text-balance">
          THURSDAY DEC 10 &amp; FRIDAY DEC 11
        </h2>

        {/* Dual Column Small Basket & Large Basket Composition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 max-w-[820px] mx-auto mb-16">
          <div>
            <h3 className="font-display-beevrac text-[26px] sm:text-[30px] text-[#262322] mb-1">
              SMALL BASKET
            </h3>
            <p className="font-script-beevrac text-[24px] font-bold text-[#F6A01A] mb-5">
              1–2 people · €15
            </p>
            <ul className="space-y-3 text-[15px] text-[#262322]/90">
              {SMALL_BASKET_ITEMS.map((item) => (
                <li key={item.name} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-2 h-2 rounded-full bg-[#F6A01A] shrink-0"
                  />
                  <span>
                    <strong className="font-semibold text-[#262322]">{item.name}</strong>{' '}
                    <span className="text-[#262322]/65">({item.meta})</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display-beevrac text-[26px] sm:text-[30px] text-[#262322] mb-1">
              LARGE BASKET
            </h3>
            <p className="font-script-beevrac text-[24px] font-bold text-[#F6A01A] mb-5">
              3–4 people · €24
            </p>
            <ul className="space-y-3 text-[15px] text-[#262322]/90">
              {LARGE_BASKET_ITEMS.map((item) => (
                <li key={item.name} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-2 h-2 rounded-full bg-[#F6A01A] shrink-0"
                  />
                  <span>
                    <strong className="font-semibold text-[#262322]">{item.name}</strong>{' '}
                    <span className="text-[#262322]/65">({item.meta})</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Reservation Form Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#FED6A2]/45 border border-[#262322] rounded-[26px] p-6 sm:p-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#262322]/20">
              <img
                src={IMAGES.biologique}
                alt="Fresh seasonal organic farm produce for BeeVrac weekly basket"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-script-beevrac text-[30px] font-bold text-[#262322] leading-tight">
              100% organic, local, and subscription-free.
            </p>
            <p className="text-[14px] text-[#262322]/85 leading-relaxed">
              Reserve by Wednesday at 6:00 PM and pay in store at pickup. Don’t forget to bring your
              reusable tote bag to 36 route de Mittelhausbergen!
            </p>
          </div>

          <div className="lg:col-span-7">
            {reservationCode ? (
              <div className="p-7 rounded-2xl bg-[#FAF7F4] border-2 border-[#262322] space-y-4">
                <CheckCircle2 className="w-11 h-11 text-[#2E7D32]" />
                <h3 className="font-display-beevrac text-[28px] text-[#262322]">
                  Basket Reserved!
                </h3>
                <p className="text-[15px] text-[#262322]/90 leading-relaxed">
                  Thank you, <strong>{basketForm.fullName}</strong>! Your{' '}
                  <strong>
                    {basketForm.basketSize === 'small' ? 'Small Basket (€15)' : 'Large Basket (€24)'}
                  </strong>{' '}
                  will be waiting for you on{' '}
                  <strong>
                    {basketForm.pickupDay === 'thursday'
                      ? 'Thursday from 2:30 PM'
                      : 'Friday from 9:30 AM'}
                  </strong>{' '}
                  at 36 route de Mittelhausbergen, Cronenbourg.
                </p>
                <p className="text-[13px] font-bold text-[#262322] tabular-nums">
                  Reference: {reservationCode} · Pay in store with no commitment.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setReservationCode(null);
                    setBasketForm({
                      fullName: '',
                      email: '',
                      phone: '',
                      basketSize: 'small',
                      pickupDay: 'thursday',
                    });
                  }}
                  className="mt-2 px-4 py-2 rounded-lg bg-[#262322] text-[#FAF7F4] text-[13px] font-bold cursor-pointer"
                >
                  Reserve another basket
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleBasketSubmit}
                noValidate
                className="p-6 sm:p-7 rounded-2xl bg-[#FAF7F4] border border-[#262322]/25 space-y-5"
              >
                <div>
                  <h3 className="font-display-beevrac text-[24px] text-[#262322]">
                    Reserve your basket
                  </h3>
                  <p className="text-[13px] text-[#262322]/70 mt-1">
                    No subscription required — choose your basket size and preferred pickup day.
                  </p>
                </div>

                {/* Basket Size Selector */}
                <fieldset className="space-y-2">
                  <legend className="text-[13px] font-bold text-[#262322]">Basket size</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'small' as const, label: 'Small Basket', sub: '1–2 people · €15' },
                      { id: 'large' as const, label: 'Large Basket', sub: '3–4 people · €24' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBasketForm((f) => ({ ...f, basketSize: opt.id }))}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          basketForm.basketSize === opt.id
                            ? 'bg-[#FED6A2] border-[#262322] font-bold'
                            : 'bg-white border-[#262322]/20 hover:border-[#262322]'
                        }`}
                      >
                        <span className="block text-[14px] text-[#262322]">{opt.label}</span>
                        <span className="block text-[12px] text-[#262322]/75 tabular-nums">
                          {opt.sub}
                        </span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Pickup Day */}
                <fieldset className="space-y-2">
                  <legend className="text-[13px] font-bold text-[#262322]">
                    In-store pickup day
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'thursday' as const, label: 'Thursday (2:30 – 7:30 PM)' },
                      { id: 'friday' as const, label: 'Friday (9:30 AM – 7:30 PM)' },
                    ].map((day) => (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => setBasketForm((f) => ({ ...f, pickupDay: day.id }))}
                        className={`px-3 py-2.5 rounded-xl border text-[13px] transition-colors cursor-pointer ${
                          basketForm.pickupDay === day.id
                            ? 'bg-[#262322] text-[#FAF7F4] border-[#262322] font-bold'
                            : 'bg-white text-[#262322] border-[#262322]/20'
                        }`}
                      >
                        {day.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="basket-name"
                      className="block text-[13px] font-bold text-[#262322] mb-1"
                    >
                      Full name
                    </label>
                    <input
                      id="basket-name"
                      type="text"
                      value={basketForm.fullName}
                      onChange={(e) => setBasketForm((f) => ({ ...f, fullName: e.target.value }))}
                      placeholder="e.g. Claire Muller"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#262322]/25 text-[14px] focus:outline-none focus:border-[#262322]"
                    />
                    {basketErrors.fullName && (
                      <p role="alert" className="text-[12px] font-semibold text-[#B91C1C] mt-1">
                        {basketErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="basket-email"
                      className="block text-[13px] font-bold text-[#262322] mb-1"
                    >
                      Email address
                    </label>
                    <input
                      id="basket-email"
                      type="email"
                      value={basketForm.email}
                      onChange={(e) => setBasketForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="claire@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#262322]/25 text-[14px] focus:outline-none focus:border-[#262322]"
                    />
                    {basketErrors.email && (
                      <p role="alert" className="text-[12px] font-semibold text-[#B91C1C] mt-1">
                        {basketErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="basket-phone"
                      className="block text-[13px] font-bold text-[#262322] mb-1"
                    >
                      Phone number
                    </label>
                    <input
                      id="basket-phone"
                      type="tel"
                      value={basketForm.phone}
                      onChange={(e) => setBasketForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="+33 6 12 34 56 78"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#262322]/25 text-[14px] focus:outline-none focus:border-[#262322]"
                    />
                    {basketErrors.phone && (
                      <p role="alert" className="text-[12px] font-semibold text-[#B91C1C] mt-1">
                        {basketErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex justify-center">
                  <ZigzagButton type="submit">Confirm my basket</ZigzagButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 5. NEWS & WORKSHOPS PAGE
 * ========================================================================== */
export function NewsPage({ onNavigate }: { onNavigate: (page: PageRoute) => void }) {
  return (
    <div className="animate-page-enter pb-20">
      <PageMarqueeHero scriptKicker="Life in the shop" rows={['NEWS & EVENTS']} />

      <section className="max-w-[1040px] mx-auto px-5 sm:px-10 pt-6 space-y-6">
        {NEWS_ARTICLES.map((item) => (
          <article
            key={item.id}
            className="p-7 sm:p-9 rounded-[24px] bg-white border border-[#262322]/20 space-y-3 shadow-[0_8px_24px_rgba(38,35,34,0.04)]"
          >
            <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#262322]/65">
              <span className="text-[#F6A01A] font-bold uppercase tracking-wider">{item.tag}</span>
              <span aria-hidden="true">·</span>
              <span>{item.date}</span>
            </div>
            <h2 className="font-display-beevrac text-[24px] sm:text-[30px] text-[#262322] leading-[1.06]">
              {item.title}
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#262322]/85 leading-relaxed max-w-2xl">
              {item.excerpt}
            </p>
          </article>
        ))}

        <div className="pt-8 flex justify-center">
          <ZigzagButton onClick={() => onNavigate('basket')}>Weekly basket</ZigzagButton>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 6. ABOUT BEEVRAC PAGE
 * ========================================================================== */
export function AboutPage({ onNavigate }: { onNavigate: (page: PageRoute) => void }) {
  return (
    <div className="animate-page-enter pb-20">
      <PageMarqueeHero scriptKicker="Cronenbourg · Strasbourg" rows={['ABOUT BEEVRAC']} />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-12 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-6">
          <p className="font-script-beevrac text-[36px] font-bold text-[#F6A01A] leading-none">
            <SplitScriptText text="How bulk shopping works in 3 simple steps" delayBaseMs={120} />
          </p>
          <ol className="space-y-4">
            {[
              {
                step: '01. Bring your containers',
                text: 'Bring clean, dry glass jars, cloth produce bags, or airtight tins (returnable deposit jars and compostable kraft bags are also available at the counter).',
              },
              {
                step: '02. Weigh the tare at the entrance',
                text: 'Place your empty jar on our tare scale and stick the weight label on the lid so you only ever pay for the net weight of your food.',
              },
              {
                step: '03. Scoop the exact amount you need',
                text: 'Take 50 g of organic spices or 2 kg of heirloom pasta — zero plastic wrappers and zero pantry food waste!',
              },
            ].map((s) => (
              <li
                key={s.step}
                className="p-6 rounded-2xl bg-white border border-[#262322]/20 space-y-1.5"
              >
                <p className="font-display-beevrac text-[20px] text-[#262322]">{s.step}</p>
                <p className="text-[15px] text-[#262322]/85 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="pt-4">
            <ZigzagButton onClick={() => onNavigate('products')}>Explore our products</ZigzagButton>
          </div>
        </div>

        <div className="lg:col-span-5 p-7 sm:p-8 rounded-[24px] bg-[#FED6A2] border border-[#262322] space-y-6">
          <div className="rounded-xl overflow-hidden aspect-[16/10] border border-[#262322]/20">
            <img
              src={IMAGES.storeInterior}
              alt="BeeVrac Cronenbourg bulk dispensers and glass jars"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#262322] mt-0.5 shrink-0" />
            <div className="text-[14px]">
              <p className="font-bold text-[#262322]">Opening Hours</p>
              <p className="mt-1 tabular-nums">Tue. to Fri.: 9:30 AM – 1:00 PM | 2:30 PM – 7:30 PM</p>
              <p className="tabular-nums">Saturday: 9:30 AM – 1:00 PM | 2:30 PM – 6:00 PM</p>
              <p className="text-[#262322]/75 mt-1">Closed Sunday &amp; Monday</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#262322] mt-0.5 shrink-0" />
            <div className="text-[14px]">
              <p className="font-bold text-[#262322]">Store Location</p>
              <p className="mt-1">36 route de Mittelhausbergen</p>
              <p>67200 Strasbourg — Cronenbourg, France</p>
              <p className="mt-1 font-semibold tabular-nums">T. +33 9 81 36 26 24</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Leaf className="w-5 h-5 text-[#2E7D32] mt-0.5 shrink-0" />
            <p className="text-[13px] text-[#262322]/85 leading-relaxed">
              Easy access via Tram A / D (Saint-Florent stop) with dedicated bicycle racks directly outside the shop.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 7. LEGAL NOTICE PAGE
 * ========================================================================== */
export function LegalPage({ onNavigate }: { onNavigate: (page: PageRoute) => void }) {
  return (
    <div className="animate-page-enter pb-20">
      <PageMarqueeHero scriptKicker="Store information" rows={['LEGAL NOTICE']} />

      <section className="max-w-[820px] mx-auto px-5 sm:px-10 pt-6 space-y-5 text-[15px] leading-relaxed text-[#262322]/85">
        <div className="p-7 rounded-2xl bg-white border border-[#262322]/20 space-y-4">
          <p>
            <strong className="text-[#262322]">Publisher:</strong> BeeVrac — Independent Zero-Waste
            &amp; Bulk Grocery Store, 36 route de Mittelhausbergen, 67200 Strasbourg, France. Phone:
            +33 9 81 36 26 24.
          </p>
          <p>
            <strong className="text-[#262322]">Privacy &amp; Data:</strong> Weekly basket
            reservations and bulk shopping lists are used solely to prepare your in-store visit.
            Your shopping list is saved locally in your browser and is never shared with third
            parties.
          </p>
          <p>
            <strong className="text-[#262322]">Intellectual Property:</strong> All editorial copy,
            brand identity, and illustrations presented on BeeVrac are protected under applicable
            copyright law.
          </p>
        </div>

        <div className="pt-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-[#262322] hover:text-[#F6A01A] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Home
          </button>
        </div>
      </section>
    </div>
  );
}
