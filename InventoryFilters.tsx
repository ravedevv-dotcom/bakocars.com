/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, RotateCcw, ArrowRight } from 'lucide-react';
import { FilterState } from './types';
import { LUXURY_EASE } from './MotionPrimitives';

interface InventoryFiltersProps {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  minInventoryPrice: number;
  maxInventoryPrice: number;
  resultsCount: number;
}

const MAX_BUDGET_CEILING = 500000000;

const QUICK_TAGS = [
  'All',
  'Mercedes',
  'Range Rover',
  'Lexus',
  'Toyota',
  'Porsche',
  'AMG',
  'G63',
  'GLE',
  'C300',
  'Corolla',
];

export default function InventoryFilters({
  filters,
  setFilters,
  minInventoryPrice,
  resultsCount,
}: InventoryFiltersProps) {
  const [, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bako_recent_searches');
      return saved ? JSON.parse(saved) : ['Mercedes', 'GLE 450', 'AMG'];
    } catch {
      return ['Mercedes', 'GLE 450', 'AMG'];
    }
  });

  const scrollToResults = () => {
    setTimeout(() => {
      const target =
        document.getElementById('inventory-grid') ||
        document.getElementById('inventory-filters-container');
      if (target) {
        const y = target.getBoundingClientRect().top + window.pageYOffset - 108;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 80);
  };

  const addRecentSearchAndTrigger = (query: string) => {
    const trimmed = query.trim();
    if (trimmed) {
      setRecentSearches((prev) => {
        const filtered = prev.filter((q) => q.toLowerCase() !== trimmed.toLowerCase());
        const updated = [trimmed, ...filtered].slice(0, 4);
        try {
          localStorage.setItem('bako_recent_searches', JSON.stringify(updated));
        } catch (e) {
          console.error(e);
        }
        return updated;
      });
    }
    scrollToResults();
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRecentSearchAndTrigger(filters.search);
  };

  const handleReset = () => {
    setFilters({
      search: '',
      make: 'All',
      bodyType: 'All',
      transmission: 'All',
      minPrice: minInventoryPrice,
      maxPrice: MAX_BUDGET_CEILING,
      minYear: 2000,
      sortBy: 'price-desc',
    });
  };

  return (
    <div
      className="bg-[#0B0D10] border border-[rgba(218,210,196,0.12)] p-5 sm:p-8 mb-12"
      id="inventory-filters-container"
    >
      <form onSubmit={handleSearchSubmit} className="space-y-6">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch gap-3 border-b border-[rgba(218,210,196,0.16)] pb-3 focus-within:border-[#C8B28A] transition-colors">
          <div className="relative flex-1 flex items-center">
            <label htmlFor="inventory-search-input" className="sr-only">
              Search Showroom Fleet
            </label>
            <Search className="h-4 w-4 text-[#C8B28A]/80 shrink-0 mr-3.5 stroke-[1.5]" />
            <input
              id="inventory-search-input"
              type="text"
              className="block w-full bg-transparent text-sm sm:text-base text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none font-light"
              placeholder="Search make, model, year, or trim (e.g. G63, Range Rover, ES350, Corolla)..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addRecentSearchAndTrigger(filters.search);
                }
              }}
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2.5 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] px-7 py-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            id="search-action-btn"
          >
            <span>Search</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Underline Make Tabs & Sort Selector */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div
            className="flex items-center gap-5 sm:gap-6 overflow-x-auto no-scrollbar pb-1"
            id="quick-search-tags"
          >
            {QUICK_TAGS.map((tag) => {
              const isAll = tag === 'All';
              const isSelected = isAll
                ? filters.search === '' && filters.make === 'All'
                : filters.search.toLowerCase() === tag.toLowerCase() ||
                  (filters.make !== 'All' && filters.make.toLowerCase().includes(tag.toLowerCase()));
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    const nextQuery = isAll ? '' : tag;
                    setFilters({ ...filters, search: nextQuery, make: 'All' });
                    if (nextQuery) addRecentSearchAndTrigger(nextQuery);
                  }}
                  className={`relative py-1.5 text-[10.5px] font-mono uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#F3EFE8]'
                      : 'text-[#7A756C] hover:text-[#F3EFE8]'
                  }`}
                  id={`quick-tag-${tag}`}
                >
                  {tag}
                  {isSelected && (
                    <motion.span
                      layoutId="filter-active-underline"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C8B28A]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label
              htmlFor="inventory-sort-select"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A756C]"
            >
              Sort
            </label>
            <select
              id="inventory-sort-select"
              className="bg-[#07080A] border border-[rgba(218,210,196,0.16)] focus:border-[#C8B28A] px-3.5 py-2 text-[10.5px] font-mono text-[#F3EFE8] uppercase tracking-[0.14em] cursor-pointer focus:outline-none"
              value={filters.sortBy}
              onChange={(e) => {
                setFilters({ ...filters, sortBy: e.target.value as FilterState['sortBy'] });
              }}
            >
              <option value="price-desc">Price: High to Low</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="year-desc">Year: Newest First</option>
            </select>
          </div>
        </div>
      </form>

      {/* Results Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-5 mt-6 border-t border-[rgba(218,210,196,0.1)] gap-3">
        <p className="font-mono text-[10.5px] text-[#B8B2A7] tracking-[0.16em] uppercase font-tabular">
          Showing <span className="text-[#F3EFE8] font-medium">{resultsCount}</span> duty-paid vehicles in Abuja
        </p>

        {(filters.search || filters.make !== 'All') && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#C8B28A] hover:text-[#F3EFE8] transition-colors cursor-pointer tracking-[0.18em] uppercase"
            id="filters-reset-btn"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset ({filters.search || filters.make})</span>
          </button>
        )}
      </div>
    </div>
  );
}
