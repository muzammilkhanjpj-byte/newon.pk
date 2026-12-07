import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { LandmarkProject, ProductItem } from '../data/newonData';
import { SAMARA_EASE, SmartImage } from './MotionPrimitives';

export interface BagLineItem {
  product: ProductItem;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagLineItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearBag,
}: BagDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Bank Transfer' | 'JazzCash'>('COD');
  const [orderId, setOrderId] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const qualifiesFreeShipping = subtotal >= 50000;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setError('Please complete your name, phone number, and delivery address.');
      return;
    }
    setError(null);
    const id = `NW-${Math.floor(10000 + Math.random() * 89999)}`;
    setOrderId(id);
    setCheckoutStep('confirmed');
    onClearBag();
  };

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      if (checkoutStep === 'confirmed') setCheckoutStep('bag');
    }, 250);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Order and Quote Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: SAMARA_EASE }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[460px] bg-[#fdfdf7] text-[#000000] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
              <div>
                <h2 className="text-[20px] font-light tracking-[-0.025em] text-[#000000]">
                  {checkoutStep === 'bag' && 'Your Lighting Bag'}
                  {checkoutStep === 'checkout' && 'Delivery & Payment Details'}
                  {checkoutStep === 'confirmed' && 'Order Confirmed'}
                </h2>
                <p className="samara-caption-sm text-[#666666]">
                  Nationwide delivery · Cash on Delivery, Bank &amp; JazzCash
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="w-10 h-10 rounded-[12px] bg-black/[0.04] hover:bg-black/[0.08] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {checkoutStep === 'confirmed' ? (
                <div className="samara-warm-card p-7">
                  <div className="flex items-center gap-2.5 text-[#375033] mb-3">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-[15px] font-medium">
                      Order {orderId} Confirmed
                    </span>
                  </div>
                  <p className="samara-body-sm text-[#666666] mb-5">
                    Thank you, {customerName}. Your lighting order has been
                    logged with payment method <strong>{paymentMethod}</strong>.
                    Our Islamabad dispatch desk will confirm delivery on{' '}
                    {customerPhone}.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full py-3.5 rounded-[12px] bg-[#179b46] hover:bg-[#128039] text-[#ffffff] text-[14px] transition-colors cursor-pointer"
                  >
                    Return to Homepage
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-[18px] font-light text-[#000000] mb-2">
                    Your bag is currently empty.
                  </p>
                  <p className="samara-caption text-[#666666] mb-6">
                    Add architectural fixtures or stretch ceiling systems to build
                    an instant PKR estimate or order.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-[12px] bg-[#179b46] hover:bg-[#128039] text-[#ffffff] text-[14px] px-5 py-3 transition-colors cursor-pointer"
                  >
                    Browse Fixtures
                  </button>
                </div>
              ) : checkoutStep === 'bag' ? (
                <div className="space-y-5">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex gap-4 pb-5 border-b border-black/8"
                    >
                      <div className="w-20 h-20 rounded-[12px] overflow-hidden bg-[#f7f7f0] shrink-0">
                        <SmartImage
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[15px] leading-[1.3] text-[#000000]">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#999999] hover:text-[#ff4000] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="mt-1 text-[13px] text-[#666666] tabular-nums">
                          PKR {(product.price * quantity).toLocaleString()}
                        </p>

                        <div className="mt-3 inline-flex items-center gap-2 rounded-[10px] bg-black/[0.04] p-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-[8px] hover:bg-white flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-[13px] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-[8px] hover:bg-white flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="bag-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <div>
                    <label className="block text-[13px] text-[#666666] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="samara-input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] text-[#666666] mb-1.5">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="samara-input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] text-[#666666] mb-1.5">
                      Delivery Address &amp; City
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="House / Office, Sector, City"
                      className="samara-input w-full resize-none"
                    />
                  </div>

                  <div>
                    <span className="block text-[13px] text-[#666666] mb-2">
                      Payment Method
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(['COD', 'Bank Transfer', 'JazzCash'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`py-2.5 px-2 rounded-[10px] text-[13px] border transition-colors cursor-pointer ${
                            paymentMethod === method
                              ? 'border-[#179b46] bg-[#179b46]/10 text-[#000000]'
                              : 'border-black/10 text-[#666666] hover:border-black/25'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="text-[13px] text-[#ff4000]">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && checkoutStep !== 'confirmed' && (
              <div className="px-6 py-5 border-t border-black/10 bg-[#f7f7f0]">
                <div className="flex items-center justify-between text-[14px] text-[#666666] mb-1.5">
                  <span>Estimated Shipping</span>
                  <span className="text-[#375033]">
                    {qualifiesFreeShipping ? 'Free Bulk Shipping' : 'Calculated by city'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[18px] text-[#000000] mb-4">
                  <span>Estimated Subtotal</span>
                  <span className="tabular-nums">
                    PKR {subtotal.toLocaleString()}
                  </span>
                </div>

                {checkoutStep === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full py-3.5 rounded-[12px] bg-[#179b46] hover:bg-[#128039] text-[#ffffff] text-[15px] transition-colors cursor-pointer"
                  >
                    Proceed to Order / Quote
                  </button>
                ) : (
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('bag')}
                      className="px-4 py-3.5 rounded-[12px] bg-[#e7e3e1] text-[#000000] text-[14px] cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="bag-checkout-form"
                      className="flex-1 py-3.5 rounded-[12px] bg-[#179b46] hover:bg-[#128039] text-[#ffffff] text-[15px] transition-colors cursor-pointer"
                    >
                      Confirm Order
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

interface ProductSpecModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToBag: (product: ProductItem) => void;
}

export function ProductSpecModal({
  product,
  onClose,
  onAddToBag,
}: ProductSpecModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: SAMARA_EASE }}
            className="relative z-10 w-full max-w-[860px] max-h-[90vh] overflow-y-auto rounded-[18px] bg-[#fdfdf7] text-[#000000] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close specifications"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-[12px] bg-[#fdfdf7]/90 hover:bg-[#e7e3e1] flex items-center justify-center cursor-pointer shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 bg-[#f5f2de] flex items-center justify-center p-6 min-h-[280px]">
                <SmartImage
                  src={product.image}
                  alt={product.name}
                  className={`w-full max-h-[380px] rounded-[12px] ${
                    product.id === 'palm-tree-ring-light'
                      ? 'object-contain mix-blend-multiply'
                      : 'object-cover'
                  }`}
                />
              </div>

              <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="samara-caption text-[#666666] mb-2">
                    {product.categoryLabel}
                  </p>
                  <h3 className="samara-subheading text-[#000000] mb-3">
                    {product.name}
                  </h3>
                  <p className="text-[20px] text-[#000000] tabular-nums mb-5">
                    {product.priceDisplay}
                  </p>
                  <p className="samara-body-sm text-[#666666] mb-6">
                    {product.description}
                  </p>

                  <dl className="divide-y divide-black/10 border-t border-b border-black/10 mb-7">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-2.5 flex items-center justify-between gap-4 text-[14px]"
                      >
                        <dt className="text-[#666666]">{spec.label}</dt>
                        <dd className="text-[#000000] text-right tabular-nums">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(product);
                      onClose();
                    }}
                    className="flex-1 py-3.5 px-5 rounded-[12px] bg-[#179b46] hover:bg-[#128039] text-[#ffffff] text-[15px] transition-colors cursor-pointer"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="py-3.5 px-5 rounded-[12px] bg-[#e7e3e1] hover:bg-[#dcd7d4] text-[#000000] text-[14px] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface ProjectModalProps {
  project: LandmarkProject | null;
  onClose: () => void;
  onRequestConsultation: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestConsultation,
}: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: SAMARA_EASE }}
            className="relative z-10 w-full max-w-[760px] max-h-[90vh] overflow-y-auto rounded-[18px] bg-[#fdfdf7] text-[#000000] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project case study"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-[12px] bg-[#fdfdf7]/90 hover:bg-[#e7e3e1] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full bg-[#121212] overflow-hidden">
              <SmartImage
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#666666] mb-3">
                <span>{project.location}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.date}</span>
              </div>

              <h3 className="samara-heading-sm text-[#000000] mb-4">
                {project.title}
              </h3>

              <p className="samara-body text-[#666666] mb-7">{project.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-black/10 mb-7">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-[16px] text-[#000000] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="samara-caption-sm text-[#666666] mt-0.5">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-8">
                <p className="text-[14px] text-[#000000]">
                  Architectural &amp; Technical Execution
                </p>
                <ul className="space-y-2.5 text-[15px] leading-[1.5] text-[#666666]">
                  {project.details.map((line, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-[#999999] tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestConsultation();
                  }}
                  className="rounded-[12px] bg-[#179b46] hover:bg-[#128039] text-[#ffffff] text-[15px] px-6 py-3.5 transition-colors cursor-pointer"
                >
                  Commission a Similar Project
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-[12px] bg-[#e7e3e1] hover:bg-[#dcd7d4] text-[#000000] text-[14px] px-5 py-3.5 transition-colors cursor-pointer"
                >
                  Close Study
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
