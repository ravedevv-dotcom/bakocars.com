/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { Car, getImageUrl, handleImageFallback } from './types';
import { SHOWROOM_VEHICLES } from './data';
import { ArrowUpRight, Bell, Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryTiltFrame, MaskedReveal } from './MotionPrimitives';

interface NewInventoryProps {
  vehicles: Car[];
  onViewDetails: (car: Car) => void;
  onGetApproved: (car: Car) => void;
  onOpenPriceAlert?: (car: Car) => void;
}

interface PopularListingCardProps {
  car: Car;
  idx: number;
  onViewDetails: (car: Car) => void;
  onOpenPriceAlert?: (car: Car) => void;
}

const PopularListingCard: React.FC<PopularListingCardProps> = ({
  car,
  idx,
  onViewDetails,
  onOpenPriceAlert,
}) => {
  const hasPhotos = car.images && car.images.length > 0;
  const hasSecondaryPhoto = car.images && car.images.length > 1;
  const isInquireOnly = !car.price || car.price <= 0;

  const formatCurrency = (val: number) => {
    if (!val || val <= 0) return 'Inquire for Price';
    return (
      '₦' +
      new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 0,
      }).format(val)
    );
  };

  return (
    <div className="shrink-0 w-[300px] sm:w-[360px] snap-start py-2">
      <GalleryTiltFrame
        onClick={() => {
          const selection = window.getSelection()?.toString().trim();
          if (selection && selection.length > 0) return;
          onViewDetails(car);
        }}
        className="group h-full bg-[#0B0D10] border border-[rgba(218,210,196,0.12)] hover:border-[rgba(200,178,138,0.48)] flex flex-col justify-between cursor-pointer select-text overflow-hidden"
      >
        {/* Ambient Champagne Sheen */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-20">
          <div className="bako-sheen absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#F3EFE8]/[0.06] to-transparent" />
        </div>

        <div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1116]">
            {hasPhotos ? (
              <>
                <img
                  src={getImageUrl(car.images[0], 720)}
                  alt={`${car.year ? `${car.year} ` : ''}${car.make} ${car.model}`}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                    hasSecondaryPhoto
                      ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
                      : 'group-hover:scale-[1.04]'
                  }`}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageFallback(e, car.images[0])}
                />
                {hasSecondaryPhoto && (
                  <img
                    src={getImageUrl(car.images[1], 720)}
                    alt={`${car.year ? `${car.year} ` : ''}${car.make} ${car.model} alternate view`}
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-0 scale-[1.04] transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => handleImageFallback(e, car.images[1])}
                  />
                )}
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#0F1116] p-6 text-center space-y-2">
                <Camera className="w-5 h-5 text-[#C8B28A]/65 stroke-[1.5]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8B2A7]">
                  Photos Coming Soon
                </span>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/65 via-transparent to-transparent pointer-events-none" />
          </div>

          <div className="p-6 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8B2A7] font-tabular">
                <span className="truncate">
                  {car.year ? `${car.year} · ` : ''}{car.make}
                </span>
                <span className="shrink-0 text-[#7A756C]">{car.bodyType}</span>
              </div>
              <h3 className="font-display text-2xl font-normal text-[#F3EFE8] group-hover:text-[#C8B28A] transition-colors truncate select-text">
                {car.model}
              </h3>
            </div>

            <div className="pt-4 border-t border-[rgba(218,210,196,0.1)] flex items-baseline justify-between gap-2">
              <span
                className={`font-mono font-tabular tracking-tight ${
                  isInquireOnly
                    ? 'text-[12px] uppercase tracking-[0.16em] text-[#C8B28A]'
                    : 'text-[17px] font-medium text-[#F3EFE8]'
                }`}
              >
                {formatCurrency(car.price)}
              </span>

              <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#8AB09E] shrink-0">
                Duty Paid
              </span>
            </div>
          </div>
        </div>

        <div className="px-6 pb-5 pt-3 border-t border-[rgba(218,210,196,0.08)] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(car);
            }}
            className="inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#F3EFE8] group-hover:text-[#C8B28A] transition-colors cursor-pointer"
          >
            <span>Inspect &amp; Inquire</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {isInquireOnly && onOpenPriceAlert && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPriceAlert(car);
              }}
              className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#C8B28A] hover:text-[#F3EFE8] transition-colors cursor-pointer"
            >
              <Bell className="w-3 h-3" />
              <span>Alert</span>
            </button>
          )}
        </div>
      </GalleryTiltFrame>
    </div>
  );
};

// Popular Listings - strictly the 5 original showroom vehicles in exact order
const TARGET_INVENTORY_IDS = [
  'mercedes-g63-2020',
  'range-rover-velar-black-2020',
  'mercedes-gle53-2022',
  'mercedes-s63-2015',
  'range-rover-velar-2020',
];

export default function NewInventory({
  vehicles,
  onViewDetails,
  onOpenPriceAlert,
}: NewInventoryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const newCars: Car[] = TARGET_INVENTORY_IDS
    .map((id) => vehicles.find((car) => car.id === id) || SHOWROOM_VEHICLES.find((car) => car.id === id))
    .filter((car): car is Car => car !== undefined);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -384 : 384,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      className="py-20 sm:py-28 bg-[#07080A] border-b border-[rgba(218,210,196,0.1)] select-text"
      id="new-inventory-section"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-end justify-between mb-10 pb-6 border-b border-[rgba(218,210,196,0.12)] gap-4">
          <div className="space-y-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#C8B28A]">
              Featured Selection
            </p>
            <MaskedReveal as="h2" className="font-display text-4xl sm:text-5xl font-normal text-[#F3EFE8] leading-none">
              Popular Listings
            </MaskedReveal>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              className="p-3 border border-[rgba(218,210,196,0.16)] hover:border-[#C8B28A] text-[#F3EFE8]/75 hover:text-[#F3EFE8] transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              className="p-3 border border-[rgba(218,210,196,0.16)] hover:border-[#C8B28A] text-[#F3EFE8]/75 hover:text-[#F3EFE8] transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex flex-nowrap gap-6 overflow-x-auto pb-4 bako-horizontal-scroll snap-x snap-mandatory no-scrollbar"
        >
          {newCars.map((car, idx) => (
            <PopularListingCard
              key={car.id}
              car={car}
              idx={idx}
              onViewDetails={onViewDetails}
              onOpenPriceAlert={onOpenPriceAlert}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
