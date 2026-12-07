import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  INLINE_RENDER_ASSETS,
  TRUST_METRICS,
  TRUSTED_PARTNERS,
} from '../data/newonData';
import {
  AnimatedMetricValue,
  Reveal,
  SAMARA_EASE,
  SmartImage,
  StaggerGrid,
  staggerItemVariants,
  TextReveal,
} from './MotionPrimitives';

export function InlineStatementAndTrust() {
  const prefersReduced = useReducedMotion();
  const repeatedPartners = [...TRUSTED_PARTNERS, ...TRUSTED_PARTNERS];

  return (
    <section
      id="statement"
      className="bg-[#fdfdf7] text-[#000000] pt-16 sm:pt-20 md:pt-28 pb-16 sm:pb-20 md:pb-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Signature Samara Inline-Render Headline */}
        <Reveal yOffset={16}>
          <p className="samara-caption text-[#666666] mb-5 sm:mb-7">
            Newon Pakistan · Architectural, Commercial &amp; Smart LED Studio
          </p>

          <TextReveal
            as="h2"
            delay={0.05}
            className="text-[28px] sm:text-[40px] md:text-[52px] lg:text-[60px] leading-[1.28] sm:leading-[1.18] lg:leading-[1.12] tracking-[-0.038em] font-light text-[#000000] max-w-[1080px]"
          >
            <span>Lighting that transforms </span>
            <motion.span
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.05 }}
              transition={{ duration: 0.22, ease: SAMARA_EASE }}
              className="inline-flex align-middle mx-1.5 sm:mx-2.5 -mt-1 w-[60px] h-[38px] sm:w-[88px] sm:h-[52px] rounded-[10px] sm:rounded-[12px] overflow-hidden bg-[#f5f2de] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px]"
            >
              <SmartImage
                src={INLINE_RENDER_ASSETS.stretchCeiling}
                alt="Stretch fabric luminous ceiling"
                className="w-full h-full object-cover"
              />
            </motion.span>
            <span> the way you experience every space — from </span>
            <span className="text-[#375033]">luminous ceilings</span>
            <span> and interiors to </span>
            <motion.span
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.05 }}
              transition={{ duration: 0.22, ease: SAMARA_EASE }}
              className="inline-flex align-middle mx-1.5 sm:mx-2.5 -mt-1 w-[60px] h-[38px] sm:w-[88px] sm:h-[52px] rounded-[10px] sm:rounded-[12px] overflow-hidden bg-[#f5f2de] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px] p-1"
            >
              <SmartImage
                src={INLINE_RENDER_ASSETS.palmRing}
                alt="Palm tree architectural COB ring light"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </motion.span>
            <span> architectural facades </span>
            <motion.span
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.05 }}
              transition={{ duration: 0.22, ease: SAMARA_EASE }}
              className="inline-flex align-middle mx-1.5 sm:mx-2.5 -mt-1 w-[56px] h-[38px] sm:w-[82px] sm:h-[52px] rounded-[10px] sm:rounded-[12px] overflow-hidden bg-[#f7f7f0] shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px]"
            >
              <SmartImage
                src={INLINE_RENDER_ASSETS.beamFixture}
                alt="18W LED architectural beam light"
                className="w-full h-full object-cover"
              />
            </motion.span>
            <span> built to endure.</span>
          </TextReveal>
        </Reveal>

        {/* Sub-copy + Adjacent Proof Metrics with Smooth Count-Up */}
        <div className="mt-12 sm:mt-16 md:mt-20 pt-8 sm:pt-10 border-t border-black/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <Reveal className="lg:col-span-5" delay={0.08}>
            <p className="samara-body-sm sm:samara-body text-[#666666] max-w-[440px]">
              We partner with homeowners, architects, MEP consultants, and developers
              across Pakistan—supplying high-CRI luminaires alongside site surveys,
              photometric design, and turnkey installation.
            </p>
          </Reveal>

          <StaggerGrid
            staggerDelay={0.07}
            className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8"
          >
            {TRUST_METRICS.map((metric) => (
              <motion.div
                key={metric.label}
                variants={staggerItemVariants}
                className="flex flex-col"
              >
                <AnimatedMetricValue
                  value={metric.value}
                  className="text-[32px] sm:text-[40px] md:text-[48px] leading-none tracking-[-0.027em] font-light text-[#000000] tabular-nums"
                />
                <span className="mt-2.5 text-[14px] sm:text-[15px] text-[#000000] tracking-[-0.01em]">
                  {metric.label}
                </span>
                <span className="mt-1 samara-caption-sm text-[#666666]">
                  {metric.detail}
                </span>
              </motion.div>
            ))}
          </StaggerGrid>
        </div>

        {/* Quiet Trusted Builders & Architects Marquee */}
        <Reveal delay={0.14}>
          <div className="mt-14 sm:mt-16 md:mt-20 pt-8 sm:pt-10 border-t border-black/8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-7 sm:mb-8">
              <p className="samara-caption text-[#666666]">
                Trusted by Pakistan&apos;s leading builders, institutions &amp; hospitality brands
              </p>
              <p className="samara-caption-sm text-[#999999]">
                Islamabad · Rawalpindi · Lahore · Karachi · Muzaffarabad
              </p>
            </div>

            <div className="relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-[#fdfdf7] to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-[#fdfdf7] to-transparent z-10"
              />

              <div className="flex items-center gap-10 sm:gap-14 w-max animate-samara-marquee">
                {repeatedPartners.map((partner, idx) => (
                  <div
                    key={`${partner.id}-${idx}`}
                    title={partner.name}
                    className="h-10 sm:h-11 w-24 sm:w-28 flex items-center justify-center shrink-0 opacity-65 hover:opacity-100 transition-opacity duration-200"
                  >
                    <SmartImage
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-8 sm:max-h-9 max-w-full object-contain grayscale mix-blend-multiply"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
