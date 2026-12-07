import React from 'react';
import { CONTACT_INFO, ProductCategory } from '../data/newonData';
import { Reveal } from './MotionPrimitives';

interface FooterProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#fdfdf7] text-[#000000] border-t border-black/10 pt-14 sm:pt-16 md:pt-20 pb-10 sm:pb-12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        <Reveal yOffset={16}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 sm:pb-14 border-b border-black/10">
            {/* Brand Summary with Newon Logo */}
            <div className="sm:col-span-2 lg:col-span-5">
              <a
                href="#top"
                aria-label="Newon Home"
                className="inline-block mb-5"
              >
                <img
                  src="/assets/aistudio/image_e40d4489.png"
                  alt="Newon"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </a>
              <p className="samara-body-sm text-[#666666] max-w-[380px] mb-5">
                Pakistan&apos;s architectural, commercial, and smart LED lighting
                studio—engineering luminous interiors, stretch ceilings, and facade
                systems nationwide.
              </p>
              <p className="samara-caption-sm text-[#999999]">
                {CONTACT_INFO.region}
              </p>
            </div>

            {/* Collections Column */}
            <div className="lg:col-span-2">
              <p className="text-[14px] text-[#000000] mb-4">Collections</p>
              <ul className="space-y-2.5 text-[14px] text-[#666666]">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('stretch')}
                    className="hover:text-[#179b46] transition-colors cursor-pointer"
                  >
                    Stretch Ceilings
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('outdoor')}
                    className="hover:text-[#179b46] transition-colors cursor-pointer"
                  >
                    Outdoor &amp; Facade
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('indoor')}
                    className="hover:text-[#179b46] transition-colors cursor-pointer"
                  >
                    Linear &amp; Profiles
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('all')}
                    className="hover:text-[#179b46] transition-colors cursor-pointer"
                  >
                    All Fixtures
                  </button>
                </li>
              </ul>
            </div>

            {/* Studio Column */}
            <div className="lg:col-span-2">
              <p className="text-[14px] text-[#000000] mb-4">Studio</p>
              <ul className="space-y-2.5 text-[14px] text-[#666666]">
                <li>
                  <a href="#projects" className="hover:text-[#179b46] transition-colors">
                    Landmark Projects
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#179b46] transition-colors">
                    Turnkey Services
                  </a>
                </li>
                <li>
                  <a href="#support" className="hover:text-[#179b46] transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="#consultation"
                    className="hover:text-[#179b46] transition-colors"
                  >
                    Book Consultation
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="sm:col-span-2 lg:col-span-3">
              <p className="text-[14px] text-[#000000] mb-4">Contact</p>
              <ul className="space-y-2.5 text-[14px] text-[#666666]">
                <li>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#179b46] transition-colors tabular-nums"
                  >
                    Studio: {CONTACT_INFO.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${CONTACT_INFO.whatsapp.replace(/\s+/g, '')}`}
                    className="hover:text-[#179b46] transition-colors tabular-nums"
                  >
                    WhatsApp: {CONTACT_INFO.whatsapp}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-[#179b46] transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#999999]">
          <p>© {year} Newon.pk. All rights reserved.</p>
          <p>Cash on Delivery · Bank Transfer · JazzCash · 10-Day Returns</p>
        </div>
      </div>
    </footer>
  );
}
