/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface BrandMarqueeProps {
  activeMake?: string;
  onSelectMake?: (make: string) => void;
}

const BRANDS = [
  'Mercedes-Benz',
  'Range Rover',
  'Porsche',
  'Lexus',
  'Toyota',
  'BMW',
  'Audi',
  'Maybach',
  'Brabus',
  'Chevrolet',
  'Honda',
  'Volkswagen',
];

export default function BrandMarquee({ activeMake = 'All', onSelectMake }: BrandMarqueeProps) {
  const repeated = [...BRANDS, ...BRANDS];

  return (
    <section
      className="w-full bg-[#07080A] border-t border-b border-[rgba(218,210,196,0.1)] py-7 overflow-hidden relative select-none"
      id="luxury-brand-marquee"
    >
      {/* Edge Vignettes */}
      <div
        className="absolute inset-y-0 left-0 w-24 sm:w-36 bg-gradient-to-r from-[#07080A] via-[#07080A]/80 to-transparent z-10 pointer-events-none"
        id="marquee-mask-left"
      />
      <div
        className="absolute inset-y-0 right-0 w-24 sm:w-36 bg-gradient-to-l from-[#07080A] via-[#07080A]/80 to-transparent z-10 pointer-events-none"
        id="marquee-mask-right"
      />

      <div className="animate-marquee-track items-center">
        {repeated.map((brand, idx) => {
          const isActive =
            activeMake !== 'All' &&
            (brand.toLowerCase().includes(activeMake.toLowerCase()) ||
              activeMake.toLowerCase().includes(brand.toLowerCase()));

          return (
            <button
              key={`${brand}-${idx}`}
              type="button"
              onClick={() => onSelectMake && onSelectMake(brand)}
              className={`group relative mx-8 sm:mx-14 py-1 flex items-center whitespace-nowrap shrink-0 transition-colors duration-300 ${
                onSelectMake ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <span
                className={`font-display text-[17px] sm:text-[21px] tracking-[0.26em] uppercase font-normal transition-colors duration-300 ${
                  isActive
                    ? 'text-[#C8B28A]'
                    : 'text-[#F3EFE8]/52 group-hover:text-[#F3EFE8]'
                }`}
              >
                {brand}
              </span>
              <span
                className={`absolute bottom-0 left-0 right-0 h-[1px] bg-[#C8B28A] transition-transform duration-300 origin-left ${
                  isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
