/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { CheckCircle2, ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { LUXURY_EASE } from './MotionPrimitives';

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<'Vehicle Inquiry' | 'Trade-In' | 'Import Allocation' | 'Auto Spa'>(
    'Vehicle Inquiry'
  );
  const [userMsg, setUserMsg] = useState('');

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !userMsg) return;

    const mailSubject = encodeURIComponent(`[${topic}] Showroom Message from ${name}`);
    const mailBody = encodeURIComponent(
      `Topic: ${topic}\nFull Name: ${name}\nEmail: ${email}\nMobile Number: ${phone}\n\nMessage:\n${userMsg}`
    );

    window.location.href = `mailto:bakocarsltd@yahoo.com?subject=${mailSubject}&body=${mailBody}`;
    setFormSubmitted(true);
  };

  return (
    <div
      className="bg-[#0B0D10] border border-[rgba(218,210,196,0.12)] p-6 sm:p-10 lg:p-12"
      id="contact-section-container"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-[rgba(218,210,196,0.12)]">
        <div className="space-y-3">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#C8B28A]">
            Private Concierge · Abuja
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-normal text-[#F3EFE8] leading-none">
            Visit Our Showroom
          </h2>
          <p className="text-[13.5px] text-[#B8B2A7] font-light">
            Behind Tsukunda House, Central Business District, Abuja · Est. 2020
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 shrink-0">
          <a
            href="https://wa.me/message/JCOUM7I4Z2XVB1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] px-6 py-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors"
            id="chat-whatsapp-contact-btn"
          >
            <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>WhatsApp Desk</span>
          </a>
          <a
            href="https://www.instagram.com/bakocars_/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#B8B2A7] hover:text-[#C8B28A] transition-colors"
            id="dm-instagram-contact-btn"
          >
            <span>Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Coordinates & Hours */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-5 divide-y divide-[rgba(218,210,196,0.1)]">
            <div className="pb-5 space-y-1.5">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#7A756C]">
                Location
              </span>
              <p className="text-[14.5px] text-[#F3EFE8] font-light leading-relaxed">
                2FWF+FH2, behind Tsukunda House, Abuja 900103, Nigeria
              </p>
              <p className="font-mono text-[10.5px] text-[#7A756C] font-tabular">
                9.0765° N, 7.4983° E
              </p>
            </div>

            <div className="py-5 space-y-1.5">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#7A756C]">
                Direct Telephone
              </span>
              <p className="font-mono text-[13px] text-[#F3EFE8] font-tabular">
                0816 733 2017 · 0705 809 9349
              </p>
            </div>

            <div className="py-5 space-y-1.5">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#7A756C]">
                Email
              </span>
              <a
                href="mailto:bakocarsltd@yahoo.com"
                className="font-mono text-[13px] text-[#C8B28A] hover:text-[#F3EFE8] transition-colors block"
              >
                bakocarsltd@yahoo.com
              </a>
            </div>

            <div className="pt-5 space-y-1.5">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#7A756C]">
                Showroom Hours
              </span>
              <div className="flex justify-between font-mono text-[12px] text-[#F3EFE8] font-tabular pt-1">
                <span className="text-[#B8B2A7]">Mon – Sat</span>
                <span>9:00 AM – 7:00 PM</span>
              </div>
              <div className="flex justify-between font-mono text-[12px] pt-1">
                <span className="text-[#B8B2A7]">Sunday</span>
                <span className="text-[#C8B28A]">By Appointment</span>
              </div>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Tsukunda%20House,%20Abuja,%20Nigeria"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 pb-1.5 border-b border-[rgba(200,178,138,0.45)] hover:border-[#F3EFE8] text-[10.5px] font-mono uppercase tracking-[0.22em] text-[#F3EFE8] hover:text-[#C8B28A] transition-colors"
          >
            <span>Open Directions</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Right: Minimal Direct Dispatch Form */}
        <div className="lg:col-span-7 bg-[#07080A] border border-[rgba(218,210,196,0.12)] p-6 sm:p-9">
          {!formSubmitted ? (
            <form onSubmit={handleInquirySubmit} className="space-y-6" id="universal-contact-form">
              <div className="flex flex-wrap items-center gap-5 border-b border-[rgba(218,210,196,0.12)]">
                {(['Vehicle Inquiry', 'Trade-In', 'Import Allocation', 'Auto Spa'] as const).map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`pb-3 font-mono text-[10px] uppercase tracking-[0.18em] border-b transition-colors cursor-pointer ${
                        topic === item
                          ? 'text-[#F3EFE8] border-[#C8B28A]'
                          : 'text-[#7A756C] border-transparent hover:text-[#F3EFE8]'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-fullname"
                  className="block font-mono text-[9.5px] text-[#B8B2A7] uppercase tracking-[0.2em] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="contact-fullname"
                  type="text"
                  required
                  placeholder="Your full name"
                  className="block w-full py-2.5 bg-transparent border-b border-[rgba(218,210,196,0.2)] text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none focus:border-[#C8B28A] transition-colors"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[9.5px] text-[#B8B2A7] uppercase tracking-[0.2em] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    className="block w-full py-2.5 bg-transparent border-b border-[rgba(218,210,196,0.2)] text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none focus:border-[#C8B28A] transition-colors"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono text-[9.5px] text-[#B8B2A7] uppercase tracking-[0.2em] mb-1.5"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    placeholder="0816 733 2017"
                    className="block w-full py-2.5 bg-transparent border-b border-[rgba(218,210,196,0.2)] text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none focus:border-[#C8B28A] transition-colors font-tabular"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-user-message"
                  className="block font-mono text-[9.5px] text-[#B8B2A7] uppercase tracking-[0.2em] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-user-message"
                  required
                  rows={4}
                  placeholder="Share vehicle details, trade-in specs, import request, or preferred viewing time..."
                  className="block w-full py-2.5 bg-transparent border-b border-[rgba(218,210,196,0.2)] text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none focus:border-[#C8B28A] transition-colors resize-none"
                  value={userMsg}
                  onChange={(e) => setUserMsg(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] text-[11px] font-semibold tracking-[0.24em] uppercase transition-colors cursor-pointer"
                id="contact-form-submit-btn"
              >
                Send Message
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              className="text-center py-14 px-4 space-y-5"
              id="showroom-contact-success"
            >
              <CheckCircle2 className="w-8 h-8 text-[#8AB09E] mx-auto stroke-[1.5]" />
              <div className="space-y-1.5">
                <h3 className="font-display text-3xl text-[#F3EFE8] font-normal">
                  Message Dispatched
                </h3>
                <p className="font-mono text-[10px] text-[#C8B28A] uppercase tracking-[0.2em]">
                  bakocarsltd@yahoo.com
                </p>
              </div>
              <p className="text-[13.5px] text-[#B8B2A7] font-light max-w-md mx-auto leading-relaxed">
                Thank you, {name}. Our Abuja concierge team will respond shortly on {phone}.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setUserMsg('');
                  }}
                  className="px-6 py-3 border border-[rgba(218,210,196,0.2)] hover:border-[#F3EFE8] text-[#F3EFE8] text-[10px] font-mono uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  New Inquiry
                </button>
                <a
                  href="https://wa.me/message/JCOUM7I4Z2XVB1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  Continue on WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
