/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { Car, FilterState, Inquiry, getImageUrl, handleImageFallback } from './types';
import { SHOWROOM_VEHICLES } from './data';
import { subscribeToVehicles, refreshLocalVehicles } from './inventoryStore';

// Component Imports
import Header from './Header';
import Hero from './Hero';
import InventoryFilters from './InventoryFilters';
import CarCard from './CarCard';
import CarDetailsModal from './CarDetailsModal';
import PriceAlertModal from './PriceAlertModal';
import FavoritesSection from './FavoritesSection';
import TrustSection from './TrustSection';
import ContactSection from './ContactSection';
import InstagramSection from './InstagramSection';
import NewInventory from './NewInventory';
import BrandMarquee from './BrandMarquee';
import AboutServicesMiniSection from './AboutServicesMiniSection';
import WhyChoose from './WhyChoose';
import FaqSection from './FaqSection';
import MapSection from './MapSection';
import WhatsAppFloatingButton from './WhatsAppFloatingButton';
import CloudPhotoManagerModal from './CloudPhotoManagerModal';
import { LUXURY_EASE } from './MotionPrimitives';

import { Camera, AlertCircle } from 'lucide-react';

export default function App() {
  const [vehicles, setVehicles] = useState<Car[]>(SHOWROOM_VEHICLES);
  const [showPhotoManager, setShowPhotoManager] = useState(false);
  const [selectedUploadCarId, setSelectedUploadCarId] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const search = window.location.search;
      if (search.includes('admin=photos') || search.includes('upload=photos')) {
        setShowPhotoManager(true);
      }
      const params = new URLSearchParams(search);
      const sharedCarId = params.get('carId');
      if (sharedCarId) {
        const matched = SHOWROOM_VEHICLES.find((v) => v.id === sharedCarId);
        if (matched) {
          setSelectedCar(matched);
        }
      }
    }
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToVehicles((updatedList) => {
      setVehicles(updatedList);
    });
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  const minPrice = useMemo(() => {
    return Math.min(...vehicles.map((v) => v.price));
  }, [vehicles]);

  const maxPrice = useMemo(() => {
    return Math.max(...vehicles.map((v) => v.price));
  }, [vehicles]);

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    make: 'All',
    bodyType: 'All',
    transmission: 'All',
    minPrice: minPrice,
    maxPrice: Math.max(maxPrice, 500000000),
    minYear: 2000,
    sortBy: 'price-desc',
  });

  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [modalInquiryType, setModalInquiryType] = useState<
    'Inquiry' | 'Test Drive' | 'Finance Quote' | 'Trade-In'
  >('Inquiry');
  const [currentPage, setCurrentPage] = useState<
    'hero' | 'inventory' | 'favourites' | 'concierge' | 'contact'
  >('hero');
  const [, setAllInquiries] = useState<Inquiry[]>([]);

  const [favoriteCarIds, setFavoriteCarIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bako_favorite_cars');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [priceAlertCar, setPriceAlertCar] = useState<Car | null>(null);

  const handleToggleFavorite = (carId: string) => {
    setFavoriteCarIds((prev) => {
      const updated = prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId];
      try {
        localStorage.setItem('bako_favorite_cars', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const [comparedCarIds, setComparedCarIds] = useState<string[]>([]);

  const handleToggleCompare = (carId: string) => {
    setComparedCarIds((prev) => {
      if (prev.includes(carId)) return prev.filter((id) => id !== carId);
      if (prev.length >= 4) return prev;
      return [...prev, carId];
    });
  };

  const formatCurrency = (val: number) => {
    if (!val || val <= 0) return 'Inquire for Price';
    return (
      '₦' +
      new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 0,
      }).format(val)
    );
  };

  const handleViewCarDetails = (
    car: Car,
    inquiryType: 'Inquiry' | 'Test Drive' | 'Finance Quote' | 'Trade-In' = 'Inquiry'
  ) => {
    setModalInquiryType(inquiryType);
    setSelectedCar(car);
  };

  const handleNavClick = (sectionId: string) => {
    const validPages: ('hero' | 'inventory' | 'favourites' | 'concierge' | 'contact')[] = [
      'hero',
      'inventory',
      'favourites',
      'concierge',
      'contact',
    ];
    let targetPage: 'hero' | 'inventory' | 'favourites' | 'concierge' | 'contact' = 'hero';
    if (sectionId === 'calculator' || sectionId === 'trade-in') {
      targetPage = 'inventory';
    } else if (validPages.includes(sectionId as any)) {
      targetPage = sectionId as any;
    }
    setCurrentPage(targetPage);
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    });
  };

  const handleSelectMakeFromMarquee = (make: string) => {
    setFilters((prev) => ({
      ...prev,
      search: make,
      make: 'All',
    }));
    handleNavClick('inventory');
  };

  const matchSmartVehicleSearch = (vehicle: Car, rawSearch: string): boolean => {
    const query = rawSearch.trim().toLowerCase();
    if (!query) return true;

    const vehicleMake = (vehicle.make || '').toLowerCase();
    const vehicleModel = (vehicle.model || '').toLowerCase();
    const makeModel = `${vehicleMake} ${vehicleModel}`;
    const makeModelClean = makeModel.replace(/[^a-z0-9]/g, '');

    const fullText = [
      vehicle.make,
      vehicle.model,
      vehicle.year,
      vehicle.bodyType,
      vehicle.engine,
      vehicle.transmission,
      vehicle.fuelType,
      vehicle.exteriorColor,
      vehicle.interiorColor,
      vehicle.description,
      ...(vehicle.highlights || []),
      vehicle.location,
      vehicle.vin,
      vehicle.chassisNumber,
      vehicle.stockNumber,
    ]
      .filter(Boolean)
      .map((s) => String(s).toLowerCase())
      .join(' ');

    const normalizedQuery = query
      .replace(/\bmerc\b/g, 'mercedes')
      .replace(/\bbenz\b/g, 'mercedes')
      .replace(/\bbimmer\b|\bbeemer\b/g, 'bmw');

    const singleModelCode = normalizedQuery.match(/^([a-z]+)\s*(\d+)$/i);
    if (singleModelCode) {
      const prefix = singleModelCode[1];
      const number = singleModelCode[2];
      const wordBoundaryRegex = new RegExp(`(^|[^a-z0-9])${prefix}\\s*${number}([^a-z0-9]|$)`, 'i');
      return wordBoundaryRegex.test(makeModel) || wordBoundaryRegex.test(fullText);
    }

    if (fullText.includes(normalizedQuery)) return true;

    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return tokens.every((token) => {
      const tokenModelCode = token.match(/^([a-z]+)(\d+)$/i);
      if (tokenModelCode) {
        const p = tokenModelCode[1];
        const n = tokenModelCode[2];
        const wbRegex = new RegExp(`(^|[^a-z0-9])${p}\\s*${n}([^a-z0-9]|$)`, 'i');
        return wbRegex.test(makeModel) || wbRegex.test(fullText);
      }
      if (token.length === 1 && /[a-z]/i.test(token)) {
        const singleWb = new RegExp(`(^|[^a-z0-9])${token}([^a-z0-9]|$)`, 'i');
        return singleWb.test(makeModel);
      }
      if (fullText.includes(token)) return true;
      const cleanToken = token.replace(/[^a-z0-9]/g, '');
      if (cleanToken.length >= 3 && makeModelClean.includes(cleanToken)) return true;
      if (token === 'awd' || token === '4wd') {
        return fullText.includes('4matic') || fullText.includes('awd') || fullText.includes('4wd');
      }
      if (token === 'auto') return fullText.includes('automatic');
      if (token === 'pano') return fullText.includes('panoramic');
      return false;
    });
  };

  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter((vehicle) => {
        if (vehicle.status === 'Sold') return false;
        if (filters.search.trim()) {
          if (!matchSmartVehicleSearch(vehicle, filters.search)) return false;
        }
        if (filters.make !== 'All' && vehicle.make !== filters.make) return false;
        if (filters.bodyType !== 'All' && vehicle.bodyType !== filters.bodyType) return false;
        if (filters.transmission !== 'All' && vehicle.transmission !== filters.transmission)
          return false;
        if (vehicle.year < filters.minYear) return false;
        if (vehicle.price > filters.maxPrice) return false;
        return true;
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'year-desc':
            return b.year - a.year;
          default:
            return b.price - a.price;
        }
      });
  }, [vehicles, filters]);

  const handleInquirySubmit = (newInquiry: Omit<Inquiry, 'id' | 'dateSubmitted' | 'status'>) => {
    const fullInquiry: Inquiry = {
      ...newInquiry,
      id: `INQ-${Math.floor(100000 + Math.random() * 900000)}`,
      dateSubmitted: new Date().toISOString(),
      status: 'New',
    };
    setAllInquiries((prev) => [fullInquiry, ...prev]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07080A] text-[#F3EFE8] font-sans antialiased overflow-x-hidden flex flex-col justify-between">
        <Header
          onNavClick={handleNavClick}
          activeSection={currentPage}
          totalInventoryCount={vehicles.length}
          favoritesCount={favoriteCarIds.length}
        />

        <main className="flex-grow pt-20">
          <AnimatePresence mode="wait">
            {currentPage === 'hero' && (
              <motion.div
                key="page-hero"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
              >
                <Hero
                  onExploreClick={() => handleNavClick('inventory')}
                  onContactClick={() => handleNavClick('contact')}
                />
                <BrandMarquee
                  activeMake={filters.search}
                  onSelectMake={handleSelectMakeFromMarquee}
                />
                <InstagramSection
                  vehicles={vehicles}
                  onViewCar={(c) => handleViewCarDetails(c, 'Inquiry')}
                />
                <AboutServicesMiniSection
                  onExploreInventory={() => handleNavClick('inventory')}
                  onTradeInClick={() => handleNavClick('trade-in')}
                  onContactClick={() => handleNavClick('contact')}
                />
                <NewInventory
                  vehicles={vehicles}
                  onViewDetails={(c) => handleViewCarDetails(c, 'Inquiry')}
                  onGetApproved={(c) => handleViewCarDetails(c, 'Finance Quote')}
                  onOpenPriceAlert={(c) => setPriceAlertCar(c)}
                />
                <WhyChoose />
                <FaqSection />
                <MapSection />
              </motion.div>
            )}

            {currentPage === 'inventory' && (
              <motion.div
                key="page-inventory"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-12"
              >
                <div className="max-w-3xl space-y-4 pb-8 border-b border-[rgba(218,210,196,0.12)]">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#C8B28A]">
                    Abuja Showroom Fleet
                  </p>
                  <h2 className="font-display text-4xl sm:text-6xl font-normal text-[#F3EFE8] leading-none">
                    The Collection
                  </h2>
                  <p className="text-[14px] sm:text-[15px] text-[#B8B2A7] font-light leading-relaxed max-w-xl">
                    Verified duty-paid luxury SUVs, executive sedans, and performance editions available for private viewing behind Tsukunda House.
                  </p>
                </div>

                <InventoryFilters
                  filters={filters}
                  setFilters={setFilters}
                  minInventoryPrice={minPrice}
                  maxInventoryPrice={maxPrice}
                  resultsCount={filteredVehicles.length}
                />

                {/* Comparison Workspace */}
                {comparedCarIds.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full bg-[#0B0D10] border border-[rgba(218,210,196,0.14)] p-6 sm:p-8 space-y-6"
                    id="vehicle-comparison-workspace"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[rgba(218,210,196,0.12)] pb-5 gap-4">
                      <div>
                        <h3 className="font-display text-2xl font-normal text-[#F3EFE8]">
                          Side-by-Side Comparison
                        </h3>
                        <p className="font-mono text-[10px] text-[#B8B2A7] uppercase tracking-[0.18em] mt-1 font-tabular">
                          {comparedCarIds.length} Selected
                        </p>
                      </div>
                      <button
                        onClick={() => setComparedCarIds([])}
                        className="font-mono text-[10px] text-[#C8B28A] hover:text-[#F3EFE8] uppercase tracking-[0.2em] border-b border-[rgba(200,178,138,0.4)] pb-0.5 cursor-pointer"
                      >
                        Clear Comparison
                      </button>
                    </div>

                    {comparedCarIds.length < 2 ? (
                      <p className="text-center py-6 text-[#B8B2A7] font-mono text-[11px] uppercase tracking-[0.16em]">
                        Select at least two vehicles to compare specifications.
                      </p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[650px]">
                          <thead>
                            <tr className="border-b border-[rgba(218,210,196,0.12)]">
                              <th className="py-4 font-mono text-[10px] text-[#7A756C] uppercase tracking-[0.18em] w-[160px]">
                                Attribute
                              </th>
                              {comparedCarIds.map((carId) => {
                                const car = vehicles.find((c) => c.id === carId);
                                if (!car) return null;
                                return (
                                  <th key={carId} className="py-4 px-4 w-[260px]">
                                    <div className="space-y-2.5">
                                      <img
                                        src={getImageUrl(car.images[0], 400)}
                                        alt={car.model}
                                        className="w-full h-24 object-cover bg-[#0F1116]"
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                        onError={(e) => handleImageFallback(e, car.images[0])}
                                      />
                                      <div>
                                        <span className="font-mono text-[9.5px] text-[#C8B28A] block tracking-[0.16em] uppercase font-tabular">
                                          {car.year} · {car.make}
                                        </span>
                                        <span className="font-display font-normal text-xl text-[#F3EFE8] block truncate">
                                          {car.model}
                                        </span>
                                      </div>
                                    </div>
                                  </th>
                                );
                              })}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[rgba(218,210,196,0.08)] font-mono text-[11px] text-[#F3EFE8] font-tabular">
                            <tr>
                              <td className="py-3 text-[#7A756C] text-[10px] uppercase tracking-[0.16em]">Price</td>
                              {comparedCarIds.map((carId) => {
                                const car = vehicles.find((c) => c.id === carId);
                                return (
                                  <td key={carId} className="py-3 px-4 font-medium">
                                    {car ? formatCurrency(car.price) : '-'}
                                  </td>
                                );
                              })}
                            </tr>
                            <tr>
                              <td className="py-3 text-[#7A756C] text-[10px] uppercase tracking-[0.16em]">Powertrain</td>
                              {comparedCarIds.map((carId) => {
                                const car = vehicles.find((c) => c.id === carId);
                                return <td key={carId} className="py-3 px-4 text-[#B8B2A7]">{car ? car.engine : '-'}</td>;
                              })}
                            </tr>
                            <tr>
                              <td className="py-3 text-[#7A756C] text-[10px] uppercase tracking-[0.16em]">Transmission</td>
                              {comparedCarIds.map((carId) => {
                                const car = vehicles.find((c) => c.id === carId);
                                return <td key={carId} className="py-3 px-4">{car ? car.transmission : '-'}</td>;
                              })}
                            </tr>
                            <tr>
                              <td className="py-3 text-[#7A756C] text-[10px] uppercase tracking-[0.16em]">Duty Status</td>
                              {comparedCarIds.map((carId) => (
                                <td key={carId} className="py-3 px-4 text-[#8AB09E]">Paid &amp; Verified</td>
                              ))}
                            </tr>
                            <tr>
                              <td className="py-4"></td>
                              {comparedCarIds.map((carId) => {
                                const car = vehicles.find((c) => c.id === carId);
                                if (!car) return null;
                                return (
                                  <td key={carId} className="py-4 px-4">
                                    <div className="flex items-center gap-4">
                                      <button
                                        onClick={() => handleViewCarDetails(car, 'Inquiry')}
                                        className="px-4 py-2 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] text-[10px] font-semibold uppercase tracking-[0.18em] cursor-pointer transition-colors"
                                      >
                                        Inspect
                                      </button>
                                      <button
                                        onClick={() => setComparedCarIds((prev) => prev.filter((id) => id !== carId))}
                                        className="text-[10px] uppercase tracking-[0.16em] text-[#7A756C] hover:text-[#F3EFE8] cursor-pointer"
                                      >
                                        Remove
                                      </button>
                                    </div>
                                  </td>
                                );
                              })}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                  </motion.div>
                )}

                {filteredVehicles.length > 0 ? (
                  <div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
                    id="inventory-grid"
                  >
                    {filteredVehicles.map((car, index) => (
                      <div key={car.id} id={`car-card-wrap-${car.id}`}>
                        <CarCard
                          car={car}
                          index={index}
                          onViewDetails={(c) => handleViewCarDetails(c, 'Inquiry')}
                          isCompared={comparedCarIds.includes(car.id)}
                          onToggleCompare={handleToggleCompare}
                          isFavorite={favoriteCarIds.includes(car.id)}
                          onToggleFavorite={handleToggleFavorite}
                          onOpenPriceAlert={(c) => setPriceAlertCar(c)}
                          onUploadPhotos={(carId) => {
                            setSelectedUploadCarId(carId);
                            setShowPhotoManager(true);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    className="text-center py-24 bg-[#0B0D10] border border-[rgba(218,210,196,0.12)] space-y-5 max-w-xl mx-auto px-8"
                    id="inventory-empty-state"
                  >
                    <AlertCircle className="w-7 h-7 text-[#C8B28A]/70 mx-auto stroke-[1.5]" />
                    <div className="space-y-2">
                      <h3 className="font-display text-3xl text-[#F3EFE8] font-normal">
                        No matching vehicles
                      </h3>
                      <p className="text-[13.5px] text-[#B8B2A7] font-light max-w-sm mx-auto leading-relaxed">
                        Try clearing your search filter or exploring all available makes in our Abuja showroom.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setFilters({
                          search: '',
                          make: 'All',
                          bodyType: 'All',
                          transmission: 'All',
                          minPrice: minPrice,
                          maxPrice: Math.max(maxPrice, 500000000),
                          minYear: 2000,
                          sortBy: 'price-desc',
                        });
                      }}
                      className="px-7 py-3.5 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] text-[10.5px] font-semibold tracking-[0.22em] uppercase cursor-pointer transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {currentPage === 'favourites' && (
              <motion.div
                key="page-favourites"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
              >
                <FavoritesSection
                  vehicles={vehicles}
                  favoriteCarIds={favoriteCarIds}
                  onToggleFavorite={handleToggleFavorite}
                  onViewDetails={(c) => handleViewCarDetails(c, 'Inquiry')}
                  onOpenPriceAlert={(c) => setPriceAlertCar(c)}
                  onExploreInventory={() => handleNavClick('inventory')}
                />
              </motion.div>
            )}

            {currentPage === 'concierge' && (
              <motion.div
                key="page-concierge"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-12"
              >
                <div className="max-w-3xl space-y-4 pb-8 border-b border-[rgba(218,210,196,0.12)]">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#C8B28A]">
                    Why Bako Cars
                  </p>
                  <h2 className="font-display text-4xl sm:text-6xl font-normal text-[#F3EFE8] leading-none">
                    Acquisitions without compromise.
                  </h2>
                </div>

                <TrustSection />
              </motion.div>
            )}

            {currentPage === 'contact' && (
              <motion.div
                key="page-contact"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
              >
                <ContactSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Ultra-Clean Minimal Footer */}
        <footer className="bg-[#07080A] border-t border-[rgba(218,210,196,0.12)] py-14">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-10 border-b border-[rgba(218,210,196,0.1)]">
              <div className="space-y-1.5">
                <span className="font-display text-2xl font-medium tracking-[0.28em] text-[#F3EFE8] uppercase block">
                  Bako Cars
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A756C]">
                  2FWF+FH2 · Behind Tsukunda House · Abuja
                </p>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[10.5px] text-[#B8B2A7] uppercase tracking-[0.2em]">
                <button onClick={() => handleNavClick('hero')} className="hover:text-[#F3EFE8] transition-colors cursor-pointer">
                  Home
                </button>
                <button onClick={() => handleNavClick('inventory')} className="hover:text-[#F3EFE8] transition-colors cursor-pointer">
                  Inventory
                </button>
                <button onClick={() => handleNavClick('favourites')} className="hover:text-[#F3EFE8] transition-colors cursor-pointer">
                  Favourites
                </button>
                <button onClick={() => handleNavClick('concierge')} className="hover:text-[#F3EFE8] transition-colors cursor-pointer">
                  Why Bako
                </button>
                <button onClick={() => handleNavClick('contact')} className="hover:text-[#F3EFE8] transition-colors cursor-pointer">
                  Showroom
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[11px] font-mono text-[#7A756C]" id="footer-legals">
              <p>
                &copy; {new Date().getFullYear()} Bako Cars Nigeria · 0816 733 2017 · 0705 809 9349
              </p>

              <button
                onClick={() => setShowPhotoManager(true)}
                className="inline-flex items-center gap-1.5 hover:text-[#C8B28A] transition-colors cursor-pointer uppercase tracking-[0.18em] text-[10px]"
                title="Showroom Staff Media Manager"
              >
                <Camera className="w-3.5 h-3.5 stroke-[1.5]" />
                <span>Media Manager</span>
              </button>
            </div>
          </div>
        </footer>

        {showPhotoManager && (
          <CloudPhotoManagerModal
            cars={vehicles}
            initialCarId={selectedUploadCarId}
            onClose={() => {
              setShowPhotoManager(false);
              setSelectedUploadCarId(undefined);
            }}
            onPhotosUpdated={() => {
              refreshLocalVehicles();
            }}
          />
        )}

        <AnimatePresence>
          {selectedCar && (
            <CarDetailsModal
              car={selectedCar}
              onClose={() => setSelectedCar(null)}
              onSubmitInquiry={handleInquirySubmit}
              initialInquiryType={modalInquiryType}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {priceAlertCar && (
            <PriceAlertModal
              car={priceAlertCar}
              onClose={() => setPriceAlertCar(null)}
            />
          )}
        </AnimatePresence>

        <WhatsAppFloatingButton />
      </div>
    </MotionConfig>
  );
}
