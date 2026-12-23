/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { Car } from './types';
import { SHOWROOM_VEHICLES } from './data';
import CarCard from './CarCard';

interface FavoritesSectionProps {
  vehicles?: Car[];
  favoriteCarIds: string[];
  onToggleFavorite: (carId: string) => void;
  onViewDetails: (car: Car) => void;
  onOpenPriceAlert?: (car: Car) => void;
  onExploreInventory: () => void;
}

export default function FavoritesSection({
  vehicles = SHOWROOM_VEHICLES,
  favoriteCarIds,
  onToggleFavorite,
  onViewDetails,
  onOpenPriceAlert,
  onExploreInventory,
}: FavoritesSectionProps) {
  const favoriteCars = vehicles.filter((car) => favoriteCarIds.includes(car.id));

  const handleClearAll = () => {
    favoriteCarIds.forEach((id) => onToggleFavorite(id));
  };

  return (
    <div className="space-y-12" id="favorites-section-container">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[rgba(218,210,196,0.12)] pb-8">
        <div className="space-y-3">
          <p className="font-mono text-[10.5px] text-[#C8B28A] tracking-[0.28em] uppercase font-tabular">
            Private Garage · {favoriteCars.length} Saved
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-normal text-[#F3EFE8] leading-none">
            Saved Collection
          </h2>
          <p className="text-[#B8B2A7] text-[14px] font-light max-w-xl">
            Shortlist vehicles for private inspection behind Tsukunda House, Abuja.
          </p>
        </div>

        {favoriteCars.length > 0 && (
          <button
            onClick={handleClearAll}
            className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B8B2A7] hover:text-[#F3EFE8] border-b border-[rgba(218,210,196,0.2)] hover:border-[#F3EFE8] pb-1 transition-colors cursor-pointer self-start md:self-auto"
            id="clear-all-favorites-btn"
          >
            <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {favoriteCars.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" id="favorites-grid">
          {favoriteCars.map((car, index) => (
            <CarCard
              key={car.id}
              car={car}
              index={index}
              onViewDetails={onViewDetails}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onOpenPriceAlert={onOpenPriceAlert}
            />
          ))}
        </div>
      ) : (
        <div
          className="text-center py-24 bg-[#0B0D10] border border-[rgba(218,210,196,0.12)] space-y-6 max-w-xl mx-auto px-8"
          id="favorites-empty-state"
        >
          <Heart className="w-7 h-7 text-[#C8B28A]/65 mx-auto stroke-[1.25]" />
          <div className="space-y-2">
            <h3 className="font-display text-3xl text-[#F3EFE8] font-normal">
              Your garage is empty.
            </h3>
            <p className="text-[13.5px] text-[#B8B2A7] font-light max-w-sm mx-auto leading-relaxed">
              Save any vehicle from our showroom fleet to compare specifications or schedule a viewing.
            </p>
          </div>
          <button
            onClick={onExploreInventory}
            className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
            id="fav-explore-inventory-btn"
          >
            <span>Explore Fleet</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
