/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import heroShowroomImg from './src/assets/images/hero_obsidian_showroom_1798029752194.jpg';
import showroomLoungeImg from './src/assets/images/editorial_showroom_lounge_1798029751758.jpg';
import importAllocationImg from './src/assets/images/editorial_import_allocation_1798029751086.jpg';
import autoSpaImg from './src/assets/images/editorial_auto_spa_1798029750541.jpg';
import { LUXURY_EASE, MaskedReveal } from './MotionPrimitives';

const PILLARS = [
  {
    number: '01',
    title: 'Verified Duty-Paid Fleet',
    subtitle: 'Authenticated Titles & Customs Clearance',
    description:
      'Every vehicle on our Abuja floor is hand-selected for provenance, mileage integrity, and full Nigeria Customs duty documentation before presentation.',
    image: heroShowroomImg,
    alt: 'Verified duty-paid luxury fleet in Bako Cars Abuja showroom',
  },
  {
    number: '02',
    title: 'Trade-In Equity',
    subtitle: 'Transparent Appraisals & Same-Day Transfer',
    description:
      'Roll the market value of your current vehicle seamlessly into your next acquisition with discreet, rapid valuations handled behind Tsukunda House.',
    image: showroomLoungeImg,
    alt: 'Private client lounge for Bako Cars trade-in valuations',
  },
  {
    number: '03',
    title: 'Global Import Allocation',
    subtitle: 'USA · Europe · Dubai · Canada — 40% Off Promo',
    description:
      'Direct auction and dealer sourcing tailored to your exact specification, delivered to Abuja with express customs clearance and enclosed transport.',
    image: importAllocationImg,
    alt: 'Global vehicle importation allocation pavilion',
  },
  {
    number: '04',
    title: 'Auto Spa',
    subtitle: 'On-Site Detailing Stand Behind Tsukunda House',
    description:
      'Precision hand washing, paint correction, leather rejuvenation, and ceramic coating conducted inside our dedicated Abuja detailing bay.',
    image: autoSpaImg,
    alt: 'Bako Cars on-site precision auto spa detailing bay',
  },
];

export default function WhyChoose() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PILLARS[activeIndex];

  return (
    <section
      className="w-full bg-[#0B0D10] py-20 sm:py-28 border-b border-[rgba(218,210,196,0.1)]"
      id="why-bako-grid"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Frame */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#C8B28A]">
                Why Bako
              </p>
              <MaskedReveal as="h2" className="font-display text-4xl sm:text-5xl font-normal text-[#F3EFE8] leading-[1.05]">
                Four pillars of quiet assurance.
              </MaskedReveal>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1116] border border-[rgba(218,210,196,0.12)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.number}
                  src={current.image}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-6 right-6 flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                <span className="text-[#C8B28A] font-tabular">{current.number} / 04</span>
                <span className="text-[#F3EFE8]/80">{current.title}</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Numbered Narrative */}
          <div className="lg:col-span-6 lg:pt-16 divide-y divide-[rgba(218,210,196,0.12)] border-t border-b border-[rgba(218,210,196,0.12)]">
            {PILLARS.map((pillar, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={pillar.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="w-full text-left py-8 sm:py-10 flex items-start gap-6 sm:gap-8 group cursor-pointer focus:outline-none relative"
                >
                  {/* Animated active hairline rail on top */}
                  {isActive && (
                    <motion.span
                      layoutId="why-bako-active-rail"
                      transition={{ duration: 0.4, ease: LUXURY_EASE }}
                      className="absolute top-0 left-0 right-0 h-[1px] bg-[#C8B28A]"
                    />
                  )}

                  <span
                    className={`font-mono text-[12px] tracking-[0.2em] font-tabular pt-1.5 shrink-0 transition-colors duration-300 ${
                      isActive ? 'text-[#C8B28A]' : 'text-[#7A756C] group-hover:text-[#B8B2A7]'
                    }`}
                  >
                    {pillar.number}.
                  </span>

                  <div className="space-y-2.5">
                    <h3
                      className={`font-display text-2xl sm:text-3xl font-normal transition-colors duration-300 ${
                        isActive ? 'text-[#F3EFE8]' : 'text-[#F3EFE8]/58 group-hover:text-[#F3EFE8]'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B28A]/85">
                      {pillar.subtitle}
                    </p>
                    <p
                      className={`text-[14px] leading-relaxed font-light max-w-lg transition-colors duration-300 ${
                        isActive ? 'text-[#B8B2A7]' : 'text-[#7A756C]'
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
