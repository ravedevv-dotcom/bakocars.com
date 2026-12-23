/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function TrustSection() {
  const trustPillars = [
    {
      number: '01',
      title: '150-Point Technical Audit',
      description:
        'Every vehicle undergoes mechanical, electronic, and structural verification before presentation on our Abuja showroom floor.',
    },
    {
      number: '02',
      title: 'Full Customs Duty Paid',
      description:
        'Authenticated Nigeria Customs duty certificates, mileage verification, and clean title documentation accompany every acquisition.',
    },
    {
      number: '03',
      title: 'Global Import Allocation',
      description:
        'Source specific trims directly from auctions and dealers across the USA, Europe, Canada, and Dubai — with 40% off handling.',
    },
    {
      number: '04',
      title: 'Nationwide Enclosed Delivery',
      description:
        'Insured flatbed transport directly from behind Tsukunda House, Abuja to Lagos, Port Harcourt, and nationwide.',
    },
    {
      number: '05',
      title: 'Precision Auto Spa Stand',
      description:
        'On-site executive hand wash, paint correction, ceramic protection, and leather rejuvenation at our Abuja showroom.',
    },
    {
      number: '06',
      title: 'Same-Day Trade-In Equity',
      description:
        'Transparent market appraisals allowing you to roll your current vehicle equity seamlessly into your next acquisition.',
    },
  ];

  return (
    <div className="bg-[#0B0D10] border border-[rgba(218,210,196,0.12)] p-6 sm:p-10 lg:p-12">
      <div className="max-w-2xl mb-12 space-y-3">
        <p className="font-mono text-[10.5px] text-[#C8B28A] uppercase tracking-[0.28em]">
          The Bako Standard
        </p>
        <h3 className="font-display text-3xl sm:text-4xl font-normal text-[#F3EFE8] leading-tight">
          Every handover backed by verified documentation.
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[rgba(218,210,196,0.12)]">
        {trustPillars.map((pillar) => (
          <div
            key={pillar.number}
            className="py-8 md:pr-8 border-b border-[rgba(218,210,196,0.1)] space-y-3"
          >
            <span className="font-mono text-[11px] text-[#C8B28A] tracking-[0.2em] font-tabular">
              {pillar.number}.
            </span>
            <h4 className="font-display text-2xl font-normal text-[#F3EFE8]">
              {pillar.title}
            </h4>
            <p className="text-[13.5px] text-[#B8B2A7] font-light leading-relaxed">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
