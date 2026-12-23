/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { LUXURY_SPRING, MaskedReveal } from './MotionPrimitives';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'Where do your vehicles come from?',
    answer:
      'Every vehicle is sourced through trusted private collectors, authorized dealers, and verified auctions across the USA, Europe, Canada, and Dubai. Each undergoes pedigree authentication and condition inspection before entering our Abuja inventory.',
  },
  {
    question: 'Are all showroom vehicles duty paid?',
    answer:
      'Yes. Vehicles listed on our Abuja showroom floor come with paid Nigeria Customs duty certificates, verified VIN documentation, and clean ownership papers ready for transfer.',
  },
  {
    question: 'Can I trade in my current vehicle?',
    answer:
      'Yes. Bring your current vehicle behind Tsukunda House or message our WhatsApp desk with photos and mileage for a transparent same-day valuation applied directly toward your next acquisition.',
  },
  {
    question: 'Do you handle direct importation to Nigeria?',
    answer:
      'Yes. Our Global Import Allocation desk procures specific trims directly from international auctions and dealers, including customs clearance and enclosed delivery to Abuja. Ask our concierge about our current 40% off handling promo.',
  },
  {
    question: 'Do you ship vehicles nationwide?',
    answer:
      'We arrange insured flatbed and enclosed delivery directly from our Abuja gallery to Lagos, Port Harcourt, Kano, Enugu, and nationwide.',
  },
  {
    question: 'Can I book detailing or a wash at the showroom?',
    answer:
      'Our Precision Auto Spa & Detailing Stand operates Monday through Saturday behind Tsukunda House, offering pH-neutral hand washes, interior leather rejuvenation, paint correction, and ceramic coating.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="w-full bg-[#07080A] py-20 sm:py-28 border-b border-[rgba(218,210,196,0.1)]"
      id="faq-section"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-14 space-y-3">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#C8B28A]">
            Client Guidance
          </p>
          <MaskedReveal as="h2" className="font-display text-4xl sm:text-5xl font-normal text-[#F3EFE8] leading-none">
            Frequently Asked Questions
          </MaskedReveal>
        </div>

        <div className="border-t border-[rgba(218,210,196,0.12)] divide-y divide-[rgba(218,210,196,0.12)]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-5 min-w-0">
                    <span className="font-mono text-[10.5px] text-[#7A756C] font-tabular shrink-0">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-xl sm:text-2xl font-normal transition-colors duration-300 ${
                        isOpen ? 'text-[#C8B28A]' : 'text-[#F3EFE8] group-hover:text-[#C8B28A]'
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <span className="shrink-0 text-[#C8B28A]/80">
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[1.5]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[1.5]" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={LUXURY_SPRING}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 pl-9 pr-8">
                        <p className="text-[14.5px] text-[#B8B2A7] leading-relaxed font-light max-w-2xl">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
