/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';
import { Car, getImageUrl, handleImageFallback } from './types';
import showroomLoungeImg from './src/assets/images/editorial_showroom_lounge_1798029751758.jpg';
import { MaskedReveal, SubtleFadeUp } from './MotionPrimitives';

interface InstagramSectionProps {
  vehicles?: Car[];
  onViewCar?: (car: Car) => void;
}

export default function InstagramSection({ vehicles = [], onViewCar }: InstagramSectionProps) {
  const curatedArrivals = vehicles
    .filter((v) => v.images && v.images.length > 0 && v.status !== 'Sold')
    .slice(0, 2);

  return (
    <section
      className="w-full bg-[#07080A] py-20 sm:py-28 border-b border-[rgba(218,210,196,0.1)]"
      id="instagram-brand-section"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Headline + Lounge Visual + Profile Meta */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#C8B28A]">
                Curated Arrivals · @bakocars_
              </p>
              <MaskedReveal as="h2" className="font-display text-4xl sm:text-5xl font-normal tracking-[0.02em] text-[#F3EFE8] leading-[1.05]">
                Daily arrivals from our Abuja floor.
              </MaskedReveal>
              <SubtleFadeUp delay={0.12}>
                <p className="text-[14px] sm:text-[15px] text-[#B8B2A7] leading-relaxed font-light max-w-md">
                  Follow live walkarounds, interior reveals, and newly cleared duty-paid acquisitions posted straight from behind Tsukunda House.
                </p>
              </SubtleFadeUp>
            </div>

            {/* Minimal Unboxed Account Summary */}
            <SubtleFadeUp delay={0.2}>
              <div className="pt-6 border-t border-[rgba(218,210,196,0.12)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8B2A7] font-tabular">
                  <div>
                    <span className="block text-[#F3EFE8] text-sm font-medium">1,271</span>
                    <span className="text-[9.5px] text-[#7A756C]">Posts</span>
                  </div>
                  <div>
                    <span className="block text-[#F3EFE8] text-sm font-medium">14.5K</span>
                    <span className="text-[9.5px] text-[#7A756C]">Followers</span>
                  </div>
                  <div>
                    <span className="block text-[#F3EFE8] text-sm font-medium">155</span>
                    <span className="text-[9.5px] text-[#7A756C]">Following</span>
                  </div>
                </div>
              </div>
            </SubtleFadeUp>

            <SubtleFadeUp delay={0.28}>
              <a
                href="https://www.instagram.com/bakocars_/"
                target="_blank"
                rel="noopener noreferrer"
                id="instagram-profile-widget"
                className="group inline-flex items-center gap-3 pb-1.5 border-b border-[rgba(200,178,138,0.45)] hover:border-[#F3EFE8] text-[11px] font-medium uppercase tracking-[0.24em] text-[#F3EFE8] hover:text-[#C8B28A] transition-colors duration-300"
              >
                <span>Follow @bakocars_</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </SubtleFadeUp>

            {/* Showroom Lounge Plate */}
            <SubtleFadeUp delay={0.2} className="pt-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1116] border border-[rgba(218,210,196,0.12)]">
                <img
                  src={showroomLoungeImg}
                  alt="Bako Cars private viewing lounge in Abuja"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#F3EFE8]/80">
                  <span>Private Viewing Lounge</span>
                  <span className="text-[#C8B28A]">Abuja</span>
                </div>
              </div>
            </SubtleFadeUp>
          </div>

          {/* Right Column: Asymmetric Curated Showcase Plates */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start lg:pt-8">
            {curatedArrivals.map((car, index) => (
              <SubtleFadeUp
                key={car.id}
                delay={0.14 + index * 0.12}
                className={index === 0 ? 'sm:col-span-7' : 'sm:col-span-5 sm:mt-20'}
              >
                <div
                  onClick={() => onViewCar && onViewCar(car)}
                  className="group cursor-pointer select-text"
                >
                  <div
                    className={`relative overflow-hidden bg-[#0F1116] border border-[rgba(218,210,196,0.12)] group-hover:border-[rgba(200,178,138,0.45)] transition-colors duration-500 ${
                      index === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]'
                    }`}
                  >
                    <img
                      src={getImageUrl(car.images[0], 800)}
                      alt={`${car.year} ${car.make} ${car.model}`}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={(e) => handleImageFallback(e, car.images[0])}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/65 via-transparent to-transparent pointer-events-none" />
                  </div>
                  <div className="pt-4 flex items-baseline justify-between gap-4 border-b border-[rgba(218,210,196,0.1)] pb-3">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8B2A7] font-tabular">
                        {car.year ? `${car.year} · ` : ''}{car.make}
                      </span>
                      <h3 className="font-display text-xl text-[#F3EFE8] group-hover:text-[#C8B28A] transition-colors truncate mt-0.5">
                        {car.model}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#C8B28A] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </SubtleFadeUp>
            ))}

            {curatedArrivals.length === 0 && (
              <div className="sm:col-span-12 aspect-[16/10] bg-[#0F1116] border border-[rgba(218,210,196,0.12)] flex items-center justify-center p-10 text-center">
                <a
                  href="https://www.instagram.com/bakocars_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-2xl text-[#F3EFE8] hover:text-[#C8B28A] transition-colors"
                >
                  Explore @bakocars_ on Instagram
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
