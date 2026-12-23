/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Heart, ArrowUpRight, Scale, Bell, Camera } from 'lucide-react';
import { Car, getImageUrl, handleImageFallback } from './types';

interface CarCardProps {
  car: Car;
  onViewDetails: (car: Car) => void;
  index: number;
  isCompared?: boolean;
  onToggleCompare?: (carId: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (carId: string) => void;
  onOpenPriceAlert?: (car: Car) => void;
  onUploadPhotos?: (carId: string) => void;
}

const CarCard: React.FC<CarCardProps> = ({
  car,
  onViewDetails,
  isCompared = false,
  onToggleCompare,
  isFavorite = false,
  onToggleFavorite,
  onOpenPriceAlert,
}) => {
  const [heartPop, setHeartPop] = useState(0);
  const carImages = car.images && car.images.length > 0 ? car.images : [];
  const hasPhotos = carImages.length > 0;
  const hasSecondaryPhoto = carImages.length > 1;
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

  const handleToggleFavorite = (e: MouseEvent) => {
    e.stopPropagation();
    setHeartPop((c) => c + 1);
    if (onToggleFavorite) {
      onToggleFavorite(car.id);
    }
  };

  const handleCompareClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (onToggleCompare) {
      onToggleCompare(car.id);
    }
  };

  const handlePriceAlertClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (onOpenPriceAlert) {
      onOpenPriceAlert(car);
    }
  };

  return (
    <article
      onClick={() => {
        const selection = window.getSelection()?.toString().trim();
        if (selection && selection.length > 0) return;
        onViewDetails(car);
      }}
      className="group relative bg-[#0B0D10] border border-[rgba(218,210,196,0.12)] hover:border-[rgba(200,178,138,0.48)] transition-all duration-500 ease-out hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer select-text overflow-hidden"
      id={`car-card-${car.id}`}
    >
      {/* Subtle Ambient Champagne Sheen on Hover */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-20">
        <div className="bako-sheen absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#F3EFE8]/[0.06] to-transparent" />
      </div>

      <div>
        {/* Gallery Image Frame (Uniform 16:10 ratio with hover cross-fade) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1116]">
          {hasPhotos ? (
            <>
              <img
                src={getImageUrl(carImages[0], 680)}
                alt={`${car.year ? `${car.year} ` : ''}${car.make} ${car.model}`}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                  hasSecondaryPhoto
                    ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
                    : 'group-hover:scale-[1.04]'
                }`}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageFallback(e, carImages[0])}
              />
              {hasSecondaryPhoto && (
                <img
                  src={getImageUrl(carImages[1], 680)}
                  alt={`${car.year ? `${car.year} ` : ''}${car.make} ${car.model} alternate view`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-0 scale-[1.04] transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageFallback(e, carImages[1])}
                />
              )}
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#0F1116] p-6 text-center space-y-2">
              <Camera className="w-5 h-5 text-[#C8B28A]/65 stroke-[1.5]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8B2A7]">
                Photography In Progress
              </span>
            </div>
          )}

          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/65 via-transparent to-[#07080A]/25 pointer-events-none" />

          {/* Save-to-Favourites Heart with Spring Pop */}
          <button
            type="button"
            onClick={handleToggleFavorite}
            aria-label={isFavorite ? 'Remove from favourites' : 'Save to favourites'}
            className="absolute top-3.5 right-3.5 z-20 p-2 bg-[#07080A]/60 hover:bg-[#07080A]/90 backdrop-blur-sm border border-[rgba(218,210,196,0.2)] transition-colors cursor-pointer"
            id={`fav-btn-${car.id}`}
          >
            <motion.span
              key={heartPop}
              initial={heartPop > 0 ? { scale: 0.72 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 18 }}
              className="block"
            >
              <Heart
                className={`w-3.5 h-3.5 stroke-[1.75] transition-colors ${
                  isFavorite ? 'text-[#C8B28A] fill-[#C8B28A]' : 'text-[#F3EFE8]/85'
                }`}
              />
            </motion.span>
          </button>

          {/* Subtle unboxed status marker (only if Reserved / Incoming) */}
          {car.status && car.status !== 'In Stock' && (
            <span className="absolute top-3.5 left-3.5 z-10 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#F3EFE8] bg-[#07080A]/75 backdrop-blur-sm px-2.5 py-1">
              {car.status}
            </span>
          )}
        </div>

        {/* Gallery Plate Content */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8B2A7] font-tabular">
              <span className="truncate">
                {car.year ? `${car.year} · ` : ''}{car.make}
              </span>
              <span className="shrink-0 text-[#7A756C]">{car.bodyType}</span>
            </div>

            <h3 className="font-display text-[22px] sm:text-[24px] font-normal leading-tight text-[#F3EFE8] group-hover:text-[#C8B28A] transition-colors duration-300 truncate select-text">
              {car.model}
            </h3>
          </div>

          {/* Unboxed Price & Duty Status */}
          <div className="pt-4 border-t border-[rgba(218,210,196,0.1)] flex items-baseline justify-between gap-3">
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

          {/* Minimal Spec Line (unboxed) */}
          <p className="font-mono text-[10.5px] text-[#7A756C] tracking-[0.06em] truncate font-tabular">
            {[
              car.mileage ? `${car.mileage.toLocaleString()} mi` : null,
              car.engine || null,
              car.transmission || null,
            ]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </div>
      </div>

      {/* Single Crisp Drawer Trigger + Subtle Secondary Text Links */}
      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[rgba(218,210,196,0.08)] flex items-center justify-between gap-3">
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

        <div className="flex items-center gap-3.5">
          {onToggleCompare && (
            <button
              type="button"
              onClick={handleCompareClick}
              className={`inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                isCompared ? 'text-[#C8B28A]' : 'text-[#7A756C] hover:text-[#F3EFE8]'
              }`}
              id={`compare-btn-${car.id}`}
            >
              <Scale className="w-3 h-3" />
              <span>{isCompared ? 'Added' : 'Compare'}</span>
            </button>
          )}

          {isInquireOnly && onOpenPriceAlert && (
            <button
              type="button"
              onClick={handlePriceAlertClick}
              className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#C8B28A] hover:text-[#F3EFE8] transition-colors cursor-pointer"
              id={`price-alert-btn-${car.id}`}
            >
              <Bell className="w-3 h-3" />
              <span>Alert</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default CarCard;
