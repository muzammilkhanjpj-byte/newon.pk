import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Check, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, ProductCategory, ProductItem } from '../data/newonData';
import { Reveal, SAMARA_EASE, SmartImage, TextReveal } from './MotionPrimitives';

interface ProductCatalogSectionProps {
  activeCategory: ProductCategory;
  onCategoryChange: (cat: ProductCategory) => void;
  onAddToBag: (product: ProductItem) => void;
  onInspectProduct: (product: ProductItem) => void;
  bagCount: number;
  onOpenBag: () => void;
}

const FILTER_TABS: { key: ProductCategory; label: string }[] = [
  { key: 'all', label: 'All Systems' },
  { key: 'stretch', label: 'Stretch & Ceilings' },
  { key: 'outdoor', label: 'Outdoor & Facade' },
  { key: 'indoor', label: 'Architectural Indoor' },
];

export function ProductCatalogSection({
  activeCategory,
  onCategoryChange,
  onAddToBag,
  onInspectProduct,
  bagCount,
  onOpenBag,
}: ProductCatalogSectionProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.filterKey === activeCategory);

  const visibleProducts =
    activeCategory === 'all' && !showAll
      ? filteredProducts.slice(0, 6)
      : filteredProducts;

  const handleQuickAdd = (product: ProductItem) => {
    onAddToBag(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <section
      id="products"
      className="bg-[#fdfdf7] text-[#000000] py-16 sm:py-20 md:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Section Header + Interactive Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-10 sm:mb-12">
          <div className="max-w-[580px]">
            <Reveal yOffset={10}>
              <p className="samara-caption text-[#666666] mb-3">
                Signature &amp; Trending Fixtures
              </p>
            </Reveal>
            <TextReveal as="h2" delay={0.05} className="samara-heading text-[#000000]">
              Precision luminaires built for residential and commercial spaces.
            </TextReveal>
          </div>

          <Reveal delay={0.1} className="w-full lg:w-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-3">
              {/* Interactive Segmented Filter Control (Horizontal scroll safe on 375px mobile) */}
              <div
                role="tablist"
                aria-label="Filter lighting products by category"
                className="flex items-center gap-1 p-1 rounded-[12px] bg-black/[0.04] overflow-x-auto no-scrollbar max-w-full"
              >
                {FILTER_TABS.map((tab) => {
                  const active = activeCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => {
                        onCategoryChange(tab.key);
                        setShowAll(false);
                      }}
                      className={`px-3.5 py-2 rounded-[9px] text-[13px] tracking-[-0.01em] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#fdfdf7] text-[#000000] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px]'
                          : 'text-[#666666] hover:text-[#000000]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Quote / Shopping Bag Drawer Trigger */}
              <button
                type="button"
                onClick={onOpenBag}
                className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-[12px] bg-[#e7e3e1] hover:bg-[#dcd7d4] active:scale-[0.98] text-[#000000] text-[13px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
                <span>Bag</span>
                <span className="tabular-nums text-[#666666]">({bagCount})</span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Product Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product, index) => {
              const isAdded = recentlyAddedId === product.id;

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.45,
                    delay: (index % 3) * 0.05,
                    ease: SAMARA_EASE,
                  }}
                  className="samara-card flex flex-col overflow-hidden"
                >
                  {/* 4:3 Uniform Image Viewport */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="group relative aspect-[4/3] w-full overflow-hidden bg-[#eeede6] cursor-pointer text-left"
                    aria-label={`Inspect ${product.name}`}
                  >
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                    />
                  </button>

                  {/* Uniform Card Body */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[12px] text-[#666666] mb-2">
                        <span>{product.categoryLabel}</span>
                        {product.featured && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#375033]">Signature</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-[18px] leading-[1.28] tracking-[-0.02em] font-normal text-[#000000] mb-2">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-left hover:text-[#179b46] transition-colors duration-150 cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="samara-caption text-[#666666] mb-5">
                        {product.specSummary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-black/8 flex items-center justify-between gap-3">
                      <span className="text-[15px] text-[#000000] tabular-nums tracking-[-0.01em] whitespace-nowrap">
                        {product.priceDisplay}
                      </span>

                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-[12px] text-[13px] text-[#666666] hover:text-[#000000] hover:bg-black/[0.04] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Specs</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] text-[13px] active:scale-[0.97] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            isAdded
                              ? 'bg-[#375033] text-[#ffffff]'
                              : 'bg-[#179b46] hover:bg-[#128039] text-[#ffffff]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" strokeWidth={2} />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Expand Remaining Catalog Button */}
        {activeCategory === 'all' && filteredProducts.length > 6 && (
          <Reveal delay={0.1}>
            <div className="mt-10 sm:mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-[24px] bg-black/[0.04] hover:bg-black/[0.08] active:scale-[0.98] text-[#000000] text-[14px] px-6 py-3 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {showAll
                  ? 'Show curated selection (6)'
                  : `View all ${filteredProducts.length} featured fixtures`}
              </button>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
