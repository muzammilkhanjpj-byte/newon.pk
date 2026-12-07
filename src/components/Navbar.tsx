import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SAMARA_EASE } from './MotionPrimitives';

interface NavbarProps {
  onOpenConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Products', href: '#products' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Support', href: '#support' },
];

export function Navbar({ onOpenConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#fdfdf7]/95 backdrop-blur-md border-b border-black/8 shadow-[rgba(0,0,0,0.04)_0px_2px_10px_0px]'
          : 'bg-[#fdfdf7]/90 backdrop-blur-sm border-b border-black/5'
      } text-[#000000]`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 h-16 md:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Newon Brand Logo */}
        <a
          href="#top"
          aria-label="Newon Home"
          className="inline-flex items-center shrink-0 py-1"
        >
          <img
            src="/assets/aistudio/image_e40d4489.png"
            alt="Newon"
            className="h-8 sm:h-9 md:h-10 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Clean single-line text nav links (Desktop & Landscape Tablet) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-[15px] tracking-[-0.01em]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 text-[#000000] hover:text-[#179b46] transition-colors duration-150 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Consistent Brand Green Primary Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden sm:inline-flex items-center justify-center rounded-[12px] bg-[#179b46] hover:bg-[#128039] active:scale-[0.98] text-[#ffffff] text-[14px] font-normal tracking-[-0.01em] px-4 md:px-5 py-2.5 shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[12px] text-[#000000] hover:bg-black/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Portrait Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: SAMARA_EASE }}
            className="md:hidden bg-[#fdfdf7] text-[#000000] border-b border-black/10 px-6 py-6 shadow-md"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[18px] font-light tracking-[-0.02em] py-2.5 text-[#000000] hover:text-[#179b46] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation();
                }}
                className="mt-3 w-full py-3.5 px-5 rounded-[12px] bg-[#179b46] hover:bg-[#128039] text-[#ffffff] text-[15px] font-normal cursor-pointer transition-colors"
              >
                Book Consultation
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
