/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { MaskedReveal, SubtleFadeUp } from './MotionPrimitives';

export default function MapSection() {
  const [copied, setCopied] = useState(false);
  const [bookingService, setBookingService] = useState<'Viewing' | 'Auto Spa' | 'Trade-In'>('Viewing');
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const addressText = '2FWF+FH2, behind Tsukunda House, Abuja 900103, Nigeria';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Tsukunda House, Abuja, Nigeria'
  )}`;

  const copyAddress = () => {
    navigator.clipboard.writeText(addressText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingPhone.trim()) return;
    setBookingSubmitted(true);
  };

  return (
    <section
      className="w-full bg-[#0B0D10] py-20 sm:py-28 border-b border-[rgba(218,210,196,0.1)]"
      id="location-map-section"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(218,210,196,0.12)]">
          <div className="space-y-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#C8B28A]">
              Visit Us · Central Business District
            </p>
            <MaskedReveal as="h2" className="font-display text-4xl sm:text-5xl font-normal text-[#F3EFE8] leading-none">
              The Abuja Showroom
            </MaskedReveal>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 self-start md:self-auto pb-1.5 border-b border-[rgba(200,178,138,0.45)] hover:border-[#F3EFE8] text-[11px] font-medium uppercase tracking-[0.22em] text-[#F3EFE8] hover:text-[#C8B28A] transition-colors"
          >
            <span>Open in Google Maps</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Details + Compact Detailing Bay / Visit Booking Module */}
          <SubtleFadeUp className="lg:col-span-5 flex flex-col justify-between bg-[#07080A] border border-[rgba(218,210,196,0.12)] p-7 sm:p-9 space-y-8">
            <div className="space-y-6">
              <div className="space-y-1.5">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#7A756C]">
                  Address
                </span>
                <p className="text-[14.5px] text-[#F3EFE8] leading-relaxed font-light">
                  {addressText}
                </p>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="inline-flex items-center gap-1.5 pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B28A] hover:text-[#F3EFE8] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[rgba(218,210,196,0.1)]">
                <div className="space-y-1.5">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#7A756C]">
                    Hours
                  </span>
                  <p className="font-mono text-[12px] text-[#F3EFE8] font-tabular">
                    Mon – Sat · 9AM – 7PM
                  </p>
                  <p className="font-mono text-[10.5px] text-[#C8B28A]">
                    Sunday · By Appointment
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#7A756C]">
                    Telephone
                  </span>
                  <p className="font-mono text-[12px] text-[#F3EFE8] font-tabular">
                    0816 733 2017
                  </p>
                  <p className="font-mono text-[12px] text-[#B8B2A7] font-tabular">
                    0705 809 9349
                  </p>
                </div>
              </div>
            </div>

            {/* Integrated Detailing Bay / Private Visit Booking */}
            <div className="pt-6 border-t border-[rgba(218,210,196,0.12)] space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl text-[#F3EFE8] font-normal">
                  Book a Visit or Auto Spa
                </h3>
              </div>

              {bookingSubmitted ? (
                <div className="py-5 space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-[#8AB09E] font-mono text-[10.5px] uppercase tracking-[0.18em]">
                    <CheckCircle2 className="w-4 h-4 stroke-[1.5]" />
                    <span>Reservation Logged</span>
                  </div>
                  <p className="text-[13px] text-[#B8B2A7] font-light">
                    We have reserved your {bookingService.toLowerCase()} inquiry for {bookingName}. Our Abuja desk will confirm on {bookingPhone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingSubmitted(false);
                      setBookingName('');
                      setBookingPhone('');
                      setBookingDate('');
                    }}
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B28A] hover:text-[#F3EFE8] cursor-pointer pt-1"
                  >
                    New Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="flex items-center gap-5 border-b border-[rgba(218,210,196,0.12)]">
                    {(['Viewing', 'Auto Spa', 'Trade-In'] as const).map((svc) => (
                      <button
                        key={svc}
                        type="button"
                        onClick={() => setBookingService(svc)}
                        className={`pb-2 font-mono text-[10px] uppercase tracking-[0.18em] border-b transition-colors cursor-pointer ${
                          bookingService === svc
                            ? 'text-[#F3EFE8] border-[#C8B28A]'
                            : 'text-[#7A756C] border-transparent hover:text-[#F3EFE8]'
                        }`}
                      >
                        {svc}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      placeholder="Full Name"
                      className="bg-transparent border-b border-[rgba(218,210,196,0.2)] focus:border-[#C8B28A] py-2 text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      placeholder="WhatsApp / Phone"
                      className="bg-transparent border-b border-[rgba(218,210,196,0.2)] focus:border-[#C8B28A] py-2 text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none font-tabular"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="flex-1 bg-transparent border-b border-[rgba(218,210,196,0.2)] focus:border-[#C8B28A] py-2 text-sm text-[#B8B2A7] focus:outline-none font-mono"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] text-[10.5px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    >
                      Confirm Slot
                    </button>
                  </div>
                </form>
              )}
            </div>
          </SubtleFadeUp>

          {/* Right: Dark-Styled Abuja Showroom Map */}
          <SubtleFadeUp delay={0.12} className="lg:col-span-7 bg-[#07080A] border border-[rgba(218,210,196,0.12)] p-2">
            <div className="w-full h-[360px] lg:h-full min-h-[420px] relative overflow-hidden bg-[#0F1116]">
              <iframe
                title="Bako Cars Showroom Map"
                src="https://maps.google.com/maps?q=Tsukunda%20House,%20Abuja,%20Nigeria&t=m&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: 'grayscale(1) invert(0.92) contrast(1.06) brightness(0.82)',
                }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
              <div className="absolute bottom-4 left-4 bg-[#07080A]/88 border border-[rgba(218,210,196,0.16)] px-4 py-2 backdrop-blur-md pointer-events-none">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#F3EFE8] uppercase">
                  Bako Cars · 2FWF+FH2 Abuja
                </span>
              </div>
            </div>
          </SubtleFadeUp>
        </div>
      </div>
    </section>
  );
}
