import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO, FAQS, SERVICE_PILLARS } from '../data/newonData';
import {
  Reveal,
  SAMARA_EASE,
  StaggerGrid,
  staggerItemVariants,
  TextReveal,
} from './MotionPrimitives';

export function ServicesFaqContactSection() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Islamabad / Rawalpindi',
    projectType: 'Residential Lighting',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError('Please provide your name and phone or WhatsApp number.');
      return;
    }
    setFormError(null);
    const refNumber = `NW-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refNumber);
  };

  return (
    <>
      {/* Part 1: The Newon Standard — 5 Editorial Service Pillars */}
      <section
        id="services"
        className="bg-[#fdfdf7] text-[#000000] py-16 sm:py-20 md:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Narrative Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal yOffset={10}>
                <p className="samara-caption text-[#666666] mb-3">
                  End-to-End Execution
                </p>
              </Reveal>
              <TextReveal as="h2" delay={0.05} className="samara-heading text-[#000000] mb-5 sm:mb-6">
                From luminaire specification to turnkey installation.
              </TextReveal>
              <Reveal delay={0.1}>
                <p className="samara-body-sm sm:samara-body text-[#666666] max-w-[420px]">
                  Every Newon order is backed by our engineering advisory,
                  flexible Pakistani payment methods, and dedicated commissioning
                  teams in the twin cities.
                </p>
              </Reveal>
            </div>

            {/* Right Numbered Editorial List (Whitespace + Hairlines, Zero Nested Boxes) */}
            <StaggerGrid
              staggerDelay={0.07}
              className="lg:col-span-7 divide-y divide-black/10 border-t border-b border-black/10"
            >
              {SERVICE_PILLARS.map((pillar) => (
                <motion.div
                  key={pillar.number}
                  variants={staggerItemVariants}
                  className="py-6 sm:py-7 md:py-8 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 text-[14px] text-[#999999] tabular-nums">
                    {pillar.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-[20px] sm:text-[22px] leading-[1.2] tracking-[-0.025em] font-light text-[#000000] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="samara-body-sm text-[#666666]">
                      {pillar.description}
                    </p>
                    {pillar.note && (
                      <p className="mt-2.5 text-[13px] text-[#375033]">
                        {pillar.note} · {CONTACT_INFO.whatsapp}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Part 2: Frequently Asked Questions + Consultation Form */}
      <section
        id="support"
        className="bg-[#fdfdf7] text-[#000000] py-16 sm:py-20 md:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: FAQ Accordion */}
            <div className="lg:col-span-6">
              <Reveal yOffset={10}>
                <p className="samara-caption text-[#666666] mb-3">Support</p>
              </Reveal>
              <TextReveal as="h2" delay={0.05} className="samara-heading text-[#000000] mb-8 sm:mb-10">
                Frequently asked questions.
              </TextReveal>

              <StaggerGrid
                staggerDelay={0.05}
                className="divide-y divide-black/10 border-t border-b border-black/10"
              >
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <motion.div key={faq.question} variants={staggerItemVariants}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="text-[17px] sm:text-[18px] leading-[1.32] tracking-[-0.015em] font-normal text-[#000000] group-hover:text-[#179b46] transition-colors">
                          {faq.question}
                        </span>
                        <span className="shrink-0 w-9 h-9 rounded-[12px] bg-black/[0.04] flex items-center justify-center text-[#000000] transition-colors group-hover:bg-black/[0.08]">
                          {isOpen ? (
                            <Minus className="w-4 h-4" strokeWidth={1.75} />
                          ) : (
                            <Plus className="w-4 h-4" strokeWidth={1.75} />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: SAMARA_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pr-4 sm:pr-8 samara-body-sm text-[#666666]">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </StaggerGrid>
            </div>

            {/* Right: Samara Warm Sand Consultation Card (#f5f2de, 18px radius) */}
            <div id="consultation" className="lg:col-span-6">
              <Reveal delay={0.08}>
                <div className="samara-warm-card p-6 sm:p-9 md:p-10">
                  <p className="samara-caption text-[#666666] mb-2">
                    Project Advisory · Available 6 Days a Week
                  </p>
                  <TextReveal as="h3" delay={0.06} className="samara-heading-sm text-[#000000] mb-3">
                    Still have questions? Request a lighting consultation.
                  </TextReveal>
                  <p className="samara-body-sm text-[#666666] mb-7 sm:mb-8">
                    Share your room dimensions, facade elevation, or fixture list.
                    Our specialists will respond with recommendations and PKR pricing.
                  </p>

                  {submittedRef ? (
                    <div className="rounded-[12px] bg-[#fdfdf7] p-6 sm:p-7 shadow-[rgba(0,0,0,0.12)_0px_0.5px_2px_0px]">
                      <div className="flex items-center gap-2.5 text-[#375033] mb-3">
                        <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />
                        <span className="text-[15px] font-medium">
                          Consultation Request Received ({submittedRef})
                        </span>
                      </div>
                      <p className="samara-body-sm text-[#666666] mb-6">
                        Thank you, {formData.name}. A Newon lighting engineer will
                        reach out on {formData.phone} within one business day for
                        your {formData.projectType.toLowerCase()} brief in{' '}
                        {formData.city}.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRef(null);
                          setFormData({
                            name: '',
                            phone: '',
                            city: 'Islamabad / Rawalpindi',
                            projectType: 'Residential Lighting',
                            message: '',
                          });
                        }}
                        className="rounded-[12px] bg-[#e7e3e1] hover:bg-[#dcd7d4] text-[#000000] text-[14px] px-5 py-2.5 transition-colors cursor-pointer"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="consult-name"
                            className="block text-[13px] text-[#666666] mb-1.5"
                          >
                            Full Name
                          </label>
                          <input
                            id="consult-name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Ahmed Raza"
                            className="samara-input w-full min-h-[48px]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="consult-phone"
                            className="block text-[13px] text-[#666666] mb-1.5"
                          >
                            Phone / WhatsApp
                          </label>
                          <input
                            id="consult-phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            placeholder="+92 300 0000000"
                            className="samara-input w-full min-h-[48px]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="consult-city"
                            className="block text-[13px] text-[#666666] mb-1.5"
                          >
                            City
                          </label>
                          <select
                            id="consult-city"
                            value={formData.city}
                            onChange={(e) =>
                              setFormData({ ...formData, city: e.target.value })
                            }
                            className="samara-input w-full min-h-[48px]"
                          >
                            <option>Islamabad / Rawalpindi</option>
                            <option>Lahore</option>
                            <option>Karachi</option>
                            <option>Peshawar</option>
                            <option>Muzaffarabad / AJK</option>
                            <option>Other City in Pakistan</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="consult-scope"
                            className="block text-[13px] text-[#666666] mb-1.5"
                          >
                            Lighting Scope
                          </label>
                          <select
                            id="consult-scope"
                            value={formData.projectType}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                projectType: e.target.value,
                              })
                            }
                            className="samara-input w-full min-h-[48px]"
                          >
                            <option>Residential Lighting</option>
                            <option>Stretch Fabric / Sky Ceiling</option>
                            <option>Commercial &amp; Facade Lighting</option>
                            <option>Outdoor Poles &amp; Landscape</option>
                            <option>Custom Turnkey MEP Project</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="consult-msg"
                          className="block text-[13px] text-[#666666] mb-1.5"
                        >
                          Project Notes (Optional)
                        </label>
                        <textarea
                          id="consult-msg"
                          rows={3}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Area size in sq ft, indoor or facade scope, preferred timeline..."
                          className="samara-input w-full resize-none"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-[13px] text-[#ff4000]">
                          {formError}
                        </p>
                      )}

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <button
                          type="submit"
                          className="rounded-[12px] bg-[#179b46] hover:bg-[#128039] active:scale-[0.98] text-[#ffffff] text-[15px] font-normal px-6 py-[14px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Request Consultation
                        </button>

                        <div className="text-[13px] text-[#666666] leading-[1.5]">
                          <span>Direct: </span>
                          <a
                            href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                            className="text-[#000000] hover:text-[#179b46] transition-colors tabular-nums"
                          >
                            {CONTACT_INFO.phone}
                          </a>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <a
                            href={`mailto:${CONTACT_INFO.email}`}
                            className="text-[#000000] hover:text-[#179b46] transition-colors"
                          >
                            {CONTACT_INFO.email}
                          </a>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
