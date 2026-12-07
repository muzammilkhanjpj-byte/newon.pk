import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SAMARA_EASE } from './MotionPrimitives';

interface ScreenLoaderProps {
  onComplete?: () => void;
}

const SHUTTER_EASE = [0.76, 0, 0.24, 1] as const;

export function ScreenLoader({ onComplete }: ScreenLoaderProps) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<'charging' | 'parting' | 'done'>('charging');

  useEffect(() => {
    if (prefersReduced) {
      setProgress(100);
      setStage('done');
      onComplete?.();
      return;
    }

    const duration = 1350;
    const start = performance.now();
    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth architectural ease-in-out curve
      const eased =
        ratio < 0.5
          ? 4 * ratio * ratio * ratio
          : 1 - Math.pow(-2 * ratio + 2, 3) / 2;
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setStage('parting');
          doneTimer = window.setTimeout(() => {
            setStage('done');
            onComplete?.();
          }, 780);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReduced, onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setStage('parting');
    window.setTimeout(() => {
      setStage('done');
      onComplete?.();
    }, 520);
  };

  if (stage === 'done') return null;

  const isParting = stage === 'parting';
  const radius = 112;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      <div
        role="status"
        aria-label="Loading Newon architectural lighting studio"
        className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden select-none"
      >
        {/* Dual Split Architectural Shutter Curtains (reveal the sunlit Parchment page beneath) */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isParting ? '-100%' : '0%' }}
          transition={{ duration: 0.78, ease: SHUTTER_EASE }}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#0c0e0c] will-change-transform"
        >
          {/* Subtle Architectural Grid Lines */}
          <div
            aria-hidden="true"
            className="max-w-[1280px] mx-auto h-full px-6 md:px-10 grid grid-cols-4 opacity-[0.06] pointer-events-none"
          >
            <div className="border-l border-white h-full" />
            <div className="border-l border-white h-full" />
            <div className="border-l border-white h-full" />
            <div className="border-x border-white h-full" />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isParting ? '100%' : '0%' }}
          transition={{ duration: 0.78, ease: SHUTTER_EASE }}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0c0e0c] will-change-transform"
        >
          <div
            aria-hidden="true"
            className="max-w-[1280px] mx-auto h-full px-6 md:px-10 grid grid-cols-4 opacity-[0.06] pointer-events-none"
          >
            <div className="border-l border-white h-full" />
            <div className="border-l border-white h-full" />
            <div className="border-l border-white h-full" />
            <div className="border-x border-white h-full" />
          </div>
        </motion.div>

        {/* Center Horizon Seam Line — draws across and parts with the shutters */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0.4 }}
          animate={{
            scaleX: progress / 100,
            opacity: isParting ? 0 : 0.35,
          }}
          transition={{ duration: 0.15, ease: 'linear' }}
          className="absolute top-1/2 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#179b46] to-transparent origin-center pointer-events-none"
        />

        {/* Foreground Studio Stage */}
        <motion.div
          animate={{
            opacity: isParting ? 0 : 1,
            scale: isParting ? 1.04 : 1,
          }}
          transition={{ duration: 0.42, ease: SAMARA_EASE }}
          className="relative z-10 h-full w-full flex flex-col justify-between px-6 sm:px-10 py-7 sm:py-9 text-[#ffffff]"
        >
          {/* Top Editorial Bar */}
          <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between text-[13px] text-white/60">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: SAMARA_EASE }}
              className="tracking-[-0.01em]"
            >
              Newon Studio · Pakistan
            </motion.span>
            <motion.button
              type="button"
              onClick={handleSkip}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-white/60 hover:text-[#ffffff] transition-colors cursor-pointer py-1 px-2 -mr-2"
            >
              Skip
            </motion.button>
          </div>

          {/* Centerpiece: Luminous Optical Aperture + Raised Parchment Plinth */}
          <div className="relative flex flex-col items-center justify-center">
            {/* Warm Radial Architectural Filament Wash */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: 0.18 + (progress / 100) * 0.28,
                scale: 0.85 + (progress / 100) * 0.25,
              }}
              transition={{ duration: 0.2, ease: 'linear' }}
              className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full blur-3xl pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(247,118,32,0.55) 0%, rgba(23,155,70,0.28) 45%, rgba(12,14,12,0) 75%)',
              }}
            />

            {/* Precision Rotating Concentric Aperture Rings */}
            <div className="relative w-[248px] h-[248px] sm:w-[290px] sm:h-[290px] flex items-center justify-center">
              <svg
                viewBox="0 0 260 260"
                className="absolute inset-0 w-full h-full -rotate-90"
                aria-hidden="true"
              >
                {/* Outer faint datum track */}
                <circle
                  cx="130"
                  cy="130"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                {/* Sweeping Brand Green Optical Arc */}
                <circle
                  cx="130"
                  cy="130"
                  r={radius}
                  fill="none"
                  stroke="#179b46"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
                {/* Inner fine dashed architectural dial */}
                <circle
                  cx="130"
                  cy="130"
                  r={92}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1"
                  strokeDasharray="2 8"
                />
              </svg>

              {/* Subtle counter-rotating inner tick ring */}
              <motion.svg
                viewBox="0 0 260 260"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <circle cx="130" cy="18" r="2.5" fill="#f77620" />
                <circle cx="130" cy="242" r="2" fill="#179b46" />
              </motion.svg>

              {/* Raised Warm Parchment Logo Plinth */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: SAMARA_EASE }}
                className="relative z-10 px-6 py-4 sm:px-7 sm:py-5 rounded-[18px] bg-[#fdfdf7] shadow-[0_18px_50px_rgba(0,0,0,0.45)] flex items-center justify-center"
              >
                <img
                  src="/assets/aistudio/image_e40d4489.png"
                  alt="Newon"
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </motion.div>
            </div>

            {/* Editorial Subtitle */}
            <div className="overflow-hidden mt-7 sm:mt-8">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: SAMARA_EASE }}
                className="text-[15px] sm:text-[17px] font-light tracking-[-0.015em] text-white/80 text-center"
              >
                Architectural, Commercial &amp; Smart Illumination
              </motion.p>
            </div>
          </div>

          {/* Bottom Oversized Editorial Counter + Capabilities */}
          <div className="max-w-[1280px] w-full mx-auto flex items-end justify-between gap-6">
            <div className="hidden sm:flex items-center gap-6 text-[13px] text-white/50">
              <span>Stretch Ceilings</span>
              <span aria-hidden="true">·</span>
              <span>Linear Profiles</span>
              <span aria-hidden="true">·</span>
              <span>Facade Luminaires</span>
            </div>

            <div className="ml-auto flex items-baseline gap-1.5">
              <span className="text-[44px] sm:text-[64px] md:text-[76px] leading-[0.88] tracking-[-0.045em] font-light text-[#ffffff] tabular-nums">
                {String(progress).padStart(2, '0')}
              </span>
              <span className="text-[16px] sm:text-[20px] font-light text-[#179b46]">
                %
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
