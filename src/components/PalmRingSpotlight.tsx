import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PALM_TREE_FEATURED, ProductItem } from '../data/newonData';
import { ParallaxFrame, Reveal, SmartImage, TextReveal } from './MotionPrimitives';

interface PalmRingSpotlightProps {
  onAddToBag: (product: ProductItem) => void;
  onInspectProduct: (product: ProductItem) => void;
}

export function PalmRingSpotlight({
  onAddToBag,
  onInspectProduct,
}: PalmRingSpotlightProps) {
  const [added, setAdded] = React.useState(false);

  const handleAdd = () => {
    onAddToBag(PALM_TREE_FEATURED);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <section className="bg-[#fdfdf7] text-[#000000] py-12 sm:py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        <Reveal>
          {/* Samara Warm Sand Specialty Card (#f5f2de, 18px radius) */}
          <div className="samara-warm-card p-6 sm:p-10 md:p-12 lg:p-16 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
              {/* Isolated Hardware Product Render */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <ParallaxFrame offset={18} className="w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[480px]">
                  <SmartImage
                    src={PALM_TREE_FEATURED.image}
                    alt="Palm Tree Ring Light — Architectural COB Ring"
                    className="w-full h-auto object-contain mix-blend-multiply"
                  />
                </ParallaxFrame>
              </div>

              {/* Architectural Copy & Tabular Specs */}
              <div className="lg:col-span-6">
                <Reveal yOffset={10}>
                  <p className="samara-caption text-[#375033] mb-3">
                    Featured Landscape Hardware · {PALM_TREE_FEATURED.categoryLabel}
                  </p>
                </Reveal>

                <TextReveal as="h2" delay={0.05} className="samara-heading text-[#000000] mb-4 sm:mb-5">
                  {PALM_TREE_FEATURED.name}
                </TextReveal>

                <Reveal delay={0.1}>
                  <p className="samara-body-sm sm:samara-body text-[#666666] mb-7 sm:mb-9 max-w-[500px]">
                    {PALM_TREE_FEATURED.description}
                  </p>
                </Reveal>

                {/* Tabular Specification Strip — responsive 2 cols on mobile, 3 cols on tablet+ */}
                <Reveal delay={0.14}>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-5 sm:gap-6 py-5 sm:py-6 border-y border-black/10 mb-7 sm:mb-9">
                    <div>
                      <p className="text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.1] tracking-[-0.03em] font-light text-[#000000] tabular-nums">
                        IP66
                      </p>
                      <p className="mt-1.5 samara-caption-sm text-[#666666]">
                        Weather Rating
                      </p>
                    </div>
                    <div>
                      <p className="text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.1] tracking-[-0.03em] font-light text-[#000000] tabular-nums whitespace-nowrap">
                        PKR 25,000
                      </p>
                      <p className="mt-1.5 samara-caption-sm text-[#666666]">
                        Starting Price
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <p className="text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.1] tracking-[-0.03em] font-light text-[#000000] tabular-nums whitespace-nowrap">
                        50,000+ Hr
                      </p>
                      <p className="mt-1.5 samara-caption-sm text-[#666666]">
                        Rated Lifespan
                      </p>
                    </div>
                  </div>
                </Reveal>

                {/* Primary Brand Green CTA + Secondary Spec Link */}
                <Reveal delay={0.18}>
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={handleAdd}
                      className={`inline-flex items-center justify-center gap-2 rounded-[12px] text-[#ffffff] text-[15px] font-normal px-6 py-[14px] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        added
                          ? 'bg-[#375033]'
                          : 'bg-[#179b46] hover:bg-[#128039]'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="w-4 h-4" strokeWidth={2} />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <span>Add to Bag</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onInspectProduct(PALM_TREE_FEATURED)}
                      className="inline-flex items-center gap-2 rounded-[24px] bg-black/[0.05] hover:bg-black/[0.09] active:scale-[0.98] text-[#000000] text-[14px] px-5 py-3 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Full Specifications</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
