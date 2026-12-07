import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ProductCategory } from '../data/newonData';
import { SAMARA_EASE, SmartImage, TextReveal } from './MotionPrimitives';

interface HeroSectionProps {
  onSelectCategory: (category: ProductCategory) => void;
  loaderFinished?: boolean;
}

const CORE_PILLARS: {
  label: string;
  category: ProductCategory;
}[] = [
  { label: 'Stretch Ceilings', category: 'stretch' },
  { label: 'Linear & Indoor', category: 'indoor' },
  { label: 'Facade & Landscape', category: 'outdoor' },
];

export function HeroSection({ onSelectCategory, loaderFinished = true }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const baseDelay = loaderFinished ? 0.05 : 0.95;

  return (
    <section
      id="top"
      className="bg-[#fdfdf7] text-[#000000] pt-[88px] sm:pt-[108px] md:pt-[124px] pb-14 sm:pb-16 md:pb-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: Concise Masked Text Animations, Balanced Category Hierarchy & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <TextReveal
              as="h1"
              immediate
              delay={baseDelay}
              className="samara-heading-lg text-[#000000] mb-4 sm:mb-5"
            >
              Modern spaces, thoughtfully illuminated.
            </TextReveal>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: baseDelay + 0.12, ease: SAMARA_EASE }}
              className="samara-body-sm text-[#666666] max-w-[440px] mb-7 sm:mb-8"
            >
              Architectural stretch ceilings, linear profiles, and facade lighting
              designed and installed across Pakistan.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: baseDelay + 0.2, ease: SAMARA_EASE }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-10"
            >
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="inline-flex items-center justify-center rounded-[12px] bg-[#179b46] hover:bg-[#128039] active:scale-[0.98] text-[#ffffff] text-[15px] font-normal px-5 sm:px-6 py-[13px] sm:py-[14px] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Collection
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-[24px] bg-black/[0.04] hover:bg-black/[0.08] active:scale-[0.98] text-[#000000] text-[14px] font-normal px-5 py-[13px] transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </a>
            </motion.div>

            {/* Balanced Category Hierarchy Links */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: baseDelay + 0.28, ease: SAMARA_EASE }}
              className="pt-5 sm:pt-6 border-t border-black/10"
            >
              <div className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2.5">
                {CORE_PILLARS.map((pillar, idx) => (
                  <button
                    key={pillar.category}
                    type="button"
                    onClick={() => onSelectCategory(pillar.category)}
                    className="group inline-flex items-center gap-2 text-[14px] text-[#666666] hover:text-[#179b46] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1"
                  >
                    <span className="text-[12px] text-[#999999] tabular-nums group-hover:text-[#179b46] transition-colors">
                      0{idx + 1}
                    </span>
                    <span className="text-[#000000] group-hover:text-[#179b46] transition-colors">
                      {pillar.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Single Real Architectural Installation Image */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.78, delay: baseDelay + 0.14, ease: SAMARA_EASE }}
            className="lg:col-span-7"
          >
            <div className="group relative aspect-[16/10] w-full rounded-[12px] overflow-hidden bg-[#f5f2de] shadow-[rgba(0,0,0,0.12)_0px_2px_4px_0px]">
              <SmartImage
                src="/src/assets/newon/ig-7.jpg"
                alt="Newon circular backlit stretch ceiling, linear cove lighting, and architectural track spotlights"
                loading="eager"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
