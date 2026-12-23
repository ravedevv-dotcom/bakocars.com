/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';
import autoSpaImg from './src/assets/images/editorial_auto_spa_1798029750541.jpg';
import importAllocationImg from './src/assets/images/editorial_import_allocation_1798029751086.jpg';
import { MaskedReveal, SubtleFadeUp } from './MotionPrimitives';

interface AboutServicesMiniSectionProps {
  onExploreInventory?: () => void;
  onTradeInClick?: () => void;
  onContactClick?: () => void;
}

export default function AboutServicesMiniSection({
  onExploreInventory,
  onTradeInClick,
  onContactClick,
}: AboutServicesMiniSectionProps) {
  const waUrl =
    'https://wa.me/message/JCOUM7I4Z2XVB1?text=' +
    encodeURIComponent(
      'Hello Bako Cars, I want to inquire about your vehicle sales, trade-in, 40% discount vehicle importation, or on-stand car wash & detailing services.'
    );

  const pillars = [
    {
      id: 'sales',
      number: '01',
      label: 'Duty Paid · Abuja Floor',
      title: 'Verified Showroom Fleet',
      description:
        'Handpicked Mercedes-Benz, Range Rover, Porsche, Lexus, and executive Toyota models with authenticated customs papers and clean titles.',
      actionText: 'Browse Fleet',
      onClick: onExploreInventory,
    },
    {
      id: 'trade',
      number: '02',
      label: 'Same-Day Valuation',
      title: 'Trade-In Equity',
      description:
        'Upgrade smoothly with transparent market appraisals, fair vehicle exchanges, and rapid ownership documentation.',
      actionText: 'Request Appraisal',
      onClick: onTradeInClick,
    },
    {
      id: 'import',
      number: '03',
      label: 'USA · Europe · Dubai · Canada — 40% Off Promo',
      title: 'Global Import Allocation',
      description:
        'Direct procurement from international auctions and authorized dealers straight to Abuja with express customs clearance and enclosed delivery.',
      actionText: 'Claim 40% Import Rate',
      onClick: onContactClick,
    },
    {
      id: 'carwash',
      number: '04',
      label: 'On-Site Behind Tsukunda House',
      title: 'Precision Auto Spa',
      description:
        'Executive hand wash, interior leather rejuvenation, paint correction, and ceramic armor protection right at our showroom stand.',
      actionText: 'Book Detailing Bay',
      onClick: onContactClick,
    },
  ];

  return (
    <section
      className="w-full bg-[#0B0D10] py-20 sm:py-28 border-b border-[rgba(218,210,196,0.1)]"
      id="about-bako-services-mini"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(218,210,196,0.12)]">
          <div className="space-y-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#C8B28A]">
              Abuja Automotive House
            </p>
            <MaskedReveal as="h2" className="font-display text-4xl sm:text-5xl font-normal text-[#F3EFE8] leading-[1.05]">
              Ownership, end to end.
            </MaskedReveal>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 self-start md:self-auto pb-1.5 border-b border-[rgba(200,178,138,0.45)] hover:border-[#F3EFE8] text-[11px] font-medium uppercase tracking-[0.22em] text-[#F3EFE8] hover:text-[#C8B28A] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Speak With Concierge</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Asymmetric Editorial Showcase for Import & Auto Spa */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <SubtleFadeUp delay={0.05} className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1116] border border-[rgba(218,210,196,0.12)] group">
              <img
                src={importAllocationImg}
                alt="Direct luxury vehicle importation allocation"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/85 via-[#07080A]/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8B28A]">
                  03 · Limited Import Allocation — 40% Off Handling
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F3EFE8] font-normal">
                  Global Sourcing to Abuja
                </h3>
              </div>
            </div>
          </SubtleFadeUp>

          <SubtleFadeUp delay={0.14} className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1116] border border-[rgba(218,210,196,0.12)] group">
              <img
                src={autoSpaImg}
                alt="Bako Cars Precision Auto Spa and Ceramic Detailing Bay"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/85 via-[#07080A]/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8B28A]">
                  04 · On-Site Behind Tsukunda House
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F3EFE8] font-normal">
                  Precision Auto Spa &amp; Detailing
                </h3>
              </div>
            </div>
          </SubtleFadeUp>
        </div>

        {/* Hairline 4-Column Service Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[rgba(218,210,196,0.12)]">
          {pillars.map((pillar, idx) => (
            <SubtleFadeUp
              key={pillar.id}
              delay={idx * 0.06}
              className="py-8 md:pr-8 lg:px-6 lg:first:pl-0 lg:last:pr-0 border-b lg:border-b-0 lg:border-r lg:last:border-r-0 border-[rgba(218,210,196,0.1)] flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#C8B28A] tracking-[0.2em] font-tabular">
                    {pillar.number}.
                  </span>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A756C] mb-2">
                    {pillar.label}
                  </p>
                  <h3 className="font-display text-2xl text-[#F3EFE8] group-hover:text-[#C8B28A] transition-colors font-normal">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-[13.5px] text-[#B8B2A7] leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>

              <button
                onClick={() => {
                  if (pillar.onClick) pillar.onClick();
                  else window.open(waUrl, '_blank', 'noopener,noreferrer');
                }}
                className="mt-8 inline-flex items-center justify-between w-full text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#F3EFE8]/80 group-hover:text-[#C8B28A] transition-colors cursor-pointer pt-4 border-t border-[rgba(218,210,196,0.08)]"
              >
                <span>{pillar.actionText}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </SubtleFadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
