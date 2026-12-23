/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LUXURY_EASE } from './MotionPrimitives';

interface HeaderProps {
  onNavClick: (section: string) => void;
  activeSection: string;
  totalInventoryCount: number;
  favoritesCount?: number;
}

export default function Header({
  onNavClick,
  activeSection,
  totalInventoryCount,
  favoritesCount = 0,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'favourites', label: favoritesCount > 0 ? `Favourites (${favoritesCount})` : 'Favourites' },
    { id: 'concierge', label: 'Why Bako' },
    { id: 'contact', label: 'Showroom' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 h-20 flex items-center ${
          scrolled
            ? 'glass-obsidian border-b border-[rgba(218,210,196,0.12)]'
            : 'bg-gradient-to-b from-[#07080A]/85 via-[#07080A]/40 to-transparent border-b border-transparent'
        }`}
        id="app-header"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
            {/* Zone 1: Clean single-line brand wordmark */}
            <button
              onClick={() => {
                onNavClick('hero');
                setMobileMenuOpen(false);
              }}
              className="group justify-self-start flex items-center whitespace-nowrap shrink-0 cursor-pointer focus:outline-none"
              id="header-logo-btn"
            >
              <span className="font-display text-[22px] sm:text-[26px] font-medium tracking-[0.28em] text-[#F3EFE8] group-hover:text-[#C8B28A] transition-colors duration-300 uppercase">
                Bako Cars
              </span>
            </button>

            {/* Zone 2: Minimal centered navigation (5 single-line items) */}
            <nav
              className="hidden md:flex items-center justify-center space-x-7 lg:space-x-10"
              id="desktop-nav"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavClick(item.id)}
                    className={`relative py-2 text-[11px] font-medium uppercase tracking-[0.2em] whitespace-nowrap shrink-0 transition-colors duration-300 cursor-pointer font-tabular ${
                      isActive
                        ? 'text-[#F3EFE8]'
                        : 'text-[#F3EFE8]/58 hover:text-[#F3EFE8]'
                    }`}
                    id={`nav-link-${item.id}`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="header-active-rule"
                        transition={{ duration: 0.45, ease: LUXURY_EASE }}
                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C8B28A]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single primary CTA on desktop / Menu button on mobile */}
            <div className="justify-self-end flex items-center">
              <button
                onClick={() => onNavClick('contact')}
                className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 border border-[rgba(200,178,138,0.45)] hover:border-[#F3EFE8] bg-transparent hover:bg-[#F3EFE8] text-[#F3EFE8] hover:text-[#07080A] text-[10.5px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap shrink-0 transition-all duration-300 cursor-pointer"
                id="header-inquiry-btn"
              >
                <span>Inquire</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden inline-flex items-center justify-center p-2.5 border border-[rgba(218,210,196,0.18)] text-[#F3EFE8] hover:border-[#C8B28A] transition-colors cursor-pointer"
                id="mobile-menu-btn"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Quiet-Luxury Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#07080A]/85 backdrop-blur-md z-50 md:hidden"
              id="mobile-menu-backdrop"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              className="fixed right-0 top-0 bottom-0 w-[86vw] max-w-[360px] bg-[#0B0D10] border-l border-[rgba(218,210,196,0.14)] z-50 px-7 py-8 flex flex-col justify-between md:hidden"
              id="mobile-menu-drawer"
            >
              <div>
                <div className="flex items-center justify-between pb-7 border-b border-[rgba(218,210,196,0.12)]">
                  <span className="font-display text-xl font-medium tracking-[0.26em] text-[#F3EFE8] uppercase">
                    Bako Cars
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 border border-[rgba(218,210,196,0.16)] text-[#F3EFE8]/70 hover:text-[#F3EFE8] hover:border-[#C8B28A] transition-colors cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>

                <nav className="flex flex-col mt-8 divide-y divide-[rgba(218,210,196,0.08)]">
                  {navItems.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.button
                        key={item.id}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + idx * 0.05, duration: 0.4, ease: LUXURY_EASE }}
                        onClick={() => {
                          onNavClick(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-baseline justify-between py-4.5 text-left transition-colors cursor-pointer ${
                          isActive ? 'text-[#C8B28A]' : 'text-[#F3EFE8]/85 hover:text-[#F3EFE8]'
                        }`}
                        id={`mobile-nav-link-${item.id}`}
                      >
                        <span className="font-display text-2xl tracking-[0.06em] font-normal">
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] text-[#F3EFE8]/40 tracking-[0.2em] font-tabular">
                          0{idx + 1}
                        </span>
                      </motion.button>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-5 pt-6 border-t border-[rgba(218,210,196,0.12)]">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[#B8B2A7]">
                  <span>Showroom Fleet</span>
                  <span className="text-[#F3EFE8] font-tabular">{totalInventoryCount} Vehicles</span>
                </div>

                <button
                  onClick={() => {
                    onNavClick('contact');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-4 bg-[#F3EFE8] text-[#07080A] hover:bg-[#C8B28A] text-[11px] font-semibold tracking-[0.24em] uppercase transition-colors cursor-pointer"
                >
                  Private Inquiry
                </button>

                <p className="text-[10px] font-mono text-[#7A756C] uppercase tracking-[0.16em] text-center">
                  Behind Tsukunda House · Abuja
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
