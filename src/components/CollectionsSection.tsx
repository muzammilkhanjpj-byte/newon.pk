import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, ProductCategory } from '../data/newonData';
import {
  Reveal,
  SmartImage,
  StaggerGrid,
  staggerItemVariants,
  TextReveal,
} from './MotionPrimitives';

interface CollectionsSectionProps {
  onSelectCollection: (filterKey: ProductCategory) => void;
}

export function CollectionsSection({ onSelectCollection }: CollectionsSectionProps) {
  const tallCard = COLLECTIONS.find((c) => c.tall);
  const gridCards = COLLECTIONS.filter((c) => !c.tall);

  return (
    <section
      id="collections"
      className="bg-[#fdfdf7] text-[#000000] py-16 sm:py-20 md:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 md:mb-16">
          <div className="max-w-[640px]">
            <Reveal yOffset={10}>
              <p className="samara-caption text-[#666666] mb-3">
                Explore Collections
              </p>
            </Reveal>
            <TextReveal as="h2" delay={0.05} className="samara-heading text-[#000000]">
              Modern, timeless, and smart architectural lighting systems.
            </TextReveal>
          </div>

          <Reveal delay={0.1} yOffset={12}>
            <button
              type="button"
              onClick={() => onSelectCollection('all')}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-[24px] bg-black/[0.04] hover:bg-black/[0.08] active:scale-[0.98] text-[#000000] text-[14px] px-5 py-2.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Browse all systems</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </Reveal>
        </div>

        {/* Asymmetric Bento: Responsive across Mobile (1 col), Tablet (stacked 2x2), and Desktop (5+7 split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Tall Left Anchor Card */}
          {tallCard && (
            <Reveal className="lg:col-span-5 flex" delay={0.05}>
              <button
                type="button"
                onClick={() => onSelectCollection(tallCard.filterKey)}
                className="group relative w-full min-h-[340px] sm:min-h-[400px] lg:min-h-[580px] rounded-[12px] overflow-hidden text-left bg-[#121212] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px] cursor-pointer flex flex-col justify-end"
              >
                <SmartImage
                  src={tallCard.image}
                  alt={tallCard.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/30 to-transparent"
                />
                <div className="relative z-10 p-6 sm:p-8 lg:p-9 text-[#ffffff]">
                  <p className="text-[13px] text-white/75 tracking-[-0.01em] mb-2">
                    {tallCard.category}
                  </p>
                  <h3 className="samara-subheading text-[#ffffff] mb-2.5">
                    {tallCard.title}
                  </h3>
                  <p className="samara-caption text-white/78 max-w-[360px] mb-5">
                    {tallCard.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[14px] text-[#ffffff] border-b border-white/40 pb-0.5 group-hover:border-white transition-colors">
                    <span>Explore system</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            </Reveal>
          )}

          {/* Right 2x2 Staggered Grid */}
          <StaggerGrid
            staggerDelay={0.07}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6"
          >
            {gridCards.map((item) => (
              <motion.div
                key={item.id}
                variants={staggerItemVariants}
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => onSelectCollection(item.filterKey)}
                  className="group relative w-full min-h-[250px] sm:min-h-[278px] rounded-[12px] overflow-hidden text-left bg-[#121212] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px] cursor-pointer flex flex-col justify-end"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-[1.045]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/84 via-black/32 to-transparent"
                  />
                  <div className="relative z-10 p-6 text-[#ffffff]">
                    <p className="text-[12px] text-white/75 mb-1.5">
                      {item.category}
                    </p>
                    <h3 className="text-[20px] sm:text-[21px] leading-[1.18] tracking-[-0.025em] font-light text-[#ffffff] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-[1.45] text-white/75 line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              </motion.div>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
