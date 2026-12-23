/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Car } from './types';
import { LUXURY_EASE } from './MotionPrimitives';

interface PriceAlertModalProps {
  car: Car | null;
  onClose: () => void;
}

export default function PriceAlertModal({ car, onClose }: PriceAlertModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!car) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] bg-[#07080A]/85 backdrop-blur-md flex items-center justify-center p-4"
      id="price-alert-modal-overlay"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.35, ease: LUXURY_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B0D10] border border-[rgba(218,210,196,0.16)] w-full max-w-lg p-7 sm:p-9 relative"
        id="price-alert-modal-box"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#B8B2A7] hover:text-[#F3EFE8] border border-[rgba(218,210,196,0.16)] hover:border-[#C8B28A] transition-colors cursor-pointer"
          id="close-price-alert-modal-btn"
          aria-label="Close"
        >
          <X className="w-4 h-4 stroke-[1.5]" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5 pr-10 pb-5 border-b border-[rgba(218,210,196,0.12)]">
              <span className="font-mono text-[10px] text-[#C8B28A] uppercase tracking-[0.24em] block">
                Valuation Notice
              </span>
              <h3 className="font-display text-3xl text-[#F3EFE8] font-normal">
                Request Price Alert
              </h3>
            </div>

            <div className="pb-4 border-b border-[rgba(218,210,196,0.1)] space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A756C]">
                {car.year ? `${car.year} · ` : ''}{car.make} · Stock {car.stockNumber || car.id}
              </p>
              <p className="font-display text-2xl text-[#F3EFE8] font-normal">{car.model}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="alert-name"
                  className="block font-mono text-[9.5px] text-[#B8B2A7] uppercase tracking-[0.18em] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="alert-name"
                  type="text"
                  required
                  placeholder="Your full name"
                  className="w-full py-2 bg-transparent border-b border-[rgba(218,210,196,0.2)] text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none focus:border-[#C8B28A]"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="alert-email"
                  className="block font-mono text-[9.5px] text-[#B8B2A7] uppercase tracking-[0.18em] mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="alert-email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full py-2 bg-transparent border-b border-[rgba(218,210,196,0.2)] text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none focus:border-[#C8B28A]"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="alert-phone"
                  className="block font-mono text-[9.5px] text-[#B8B2A7] uppercase tracking-[0.18em] mb-1.5"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="alert-phone"
                  type="tel"
                  required
                  placeholder="0816 733 2017"
                  className="w-full py-2 bg-transparent border-b border-[rgba(218,210,196,0.2)] text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none focus:border-[#C8B28A] font-tabular"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] text-[10.5px] font-semibold tracking-[0.22em] uppercase transition-colors cursor-pointer"
              id="subscribe-price-alert-submit-btn"
            >
              Notify Me
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-7 h-7 text-[#8AB09E] mx-auto stroke-[1.5]" />
            <h3 className="font-display text-3xl text-[#F3EFE8] font-normal">Alert Registered</h3>
            <p className="text-[13.5px] text-[#B8B2A7] font-light max-w-sm mx-auto leading-relaxed">
              We will notify {email} and {phone} once official pricing is published for the {car.make} {car.model}.
            </p>
            <button
              onClick={onClose}
              className="px-7 py-3 border border-[rgba(218,210,196,0.25)] hover:border-[#F3EFE8] text-[#F3EFE8] font-mono text-[10px] uppercase tracking-[0.2em] cursor-pointer transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
