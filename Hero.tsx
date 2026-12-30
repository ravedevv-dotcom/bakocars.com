/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export default function Hero({
  onExploreClick,
  onContactClick,
}: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const playVideo = () => {
      video.play().catch(() => {});
    };

    playVideo();
    video.addEventListener('canplay', playVideo);
    video.addEventListener('loadeddata', playVideo);

    return () => {
      video.removeEventListener('canplay', playVideo);
      video.removeEventListener('loadeddata', playVideo);
    };
  }, []);

  return (
    <section className="relative h-[90vh] md:h-screen w-full bg-[#0F0F0F] overflow-hidden" id="hero-section">
      
      {/* 1. CINEMATIC LOOPING VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* Deep luxurious black overlays & vignettes */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/35 to-black/90 z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-black/25 z-10 pointer-events-none" />
        
        <video
          ref={videoRef}
          src="/s63-hero-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center scale-100 bg-[#0F0F0F]"
          id="hero-background-video"
          style={{ filter: 'brightness(0.7) contrast(1.1) saturate(0.95)' }}
        >
          <source src="/s63-hero-video.mp4" type="video/mp4" />
          <source src="/s63-main-video.mp4" type="video/mp4" />
          <source src="/S63%20MAIN%20VIDEO.mp4" type="video/mp4" />
          <source src="/S63 MAIN VIDEO.mp4" type="video/mp4" />
        </video>
      </div>

      {/* 2. HERO CONTENT OVERLAY */}
      <div className="absolute inset-0 z-20 flex flex-col justify-between pt-24 pb-14 sm:pb-20 pointer-events-none">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-between relative">
          
          {/* Top spacer */}
          <div />

          {/* CENTER PANEL: Hero Typography Header & Action Triggers */}
          <div className="text-center space-y-6 max-w-2xl mx-auto pointer-events-auto">
            
            {/* Subtle 2027 New Year greeting + "WELCOME TO" subtitle */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-2.5"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1 border border-gold-500/40 bg-black/60 backdrop-blur-sm rounded-full">
                <span className="font-mono text-[9px] sm:text-[10px] font-bold text-gold-300 tracking-[0.32em] uppercase">
                  Happy New Year · 2027
                </span>
              </div>
              <p className="text-[10px] sm:text-[12px] font-mono font-bold text-white/60 tracking-[0.5em] uppercase">
                WELCOME TO
              </p>
            </motion.div>

            {/* Core Titles */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="relative select-none"
            >
              {/* Huge bold display title */}
              <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl tracking-[0.05em] font-black text-white uppercase leading-none">
                BAKO CARS
              </h1>
              
              {/* Overlayed Signature text "of Nigeria" in Dark Blue */}
              <div className="relative -mt-2 sm:-mt-4 mr-4 sm:mr-8">
                <span className="font-signature text-[34px] sm:text-[56px] md:text-[64px] text-gold-500 drop-shadow-[0_4px_20px_rgba(201,169,98,0.65)] font-extralight block transform -rotate-3 leading-none select-none">
                  of Nigeria
                </span>
              </div>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-xl mx-auto"
            >
              {/* Button A: Solid dark action with dark blue hover accent */}
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto bg-black/85 hover:bg-gold-800 border border-white/25 hover:border-gold-500 text-white font-sans font-extrabold text-[11px] sm:text-[12px] tracking-[0.25em] uppercase px-7 py-3.5 transition-all duration-300 rounded-xl flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>BROWSE INVENTORY</span>
                <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform text-white/70 group-hover:text-white" />
              </button>

              {/* Button B: High-contrast white button */}
              <button
                onClick={onContactClick}
                className="w-full sm:w-auto bg-white hover:bg-[#F5F0E8] text-black font-sans font-extrabold text-[11px] sm:text-[12px] tracking-[0.25em] uppercase px-7 py-3.5 transition-all duration-300 rounded-xl flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>SELL YOUR VEHICLE</span>
                <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

          </div>

          {/* BOTTOM ROW: Description & Social shortcuts flanking left and right */}
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 pt-10 pointer-events-auto" id="hero-bottom-meta-tray">
            
            {/* Left corner showroom mission statement with Dark Blue accent bar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="max-w-md text-left border-l-2 border-gold-600 pl-4 space-y-1"
            >
              <p className="font-mono text-[9px] sm:text-[10px] text-white/80 leading-relaxed tracking-wider uppercase">
                BAKO CARS OF NIGERIA OFFERS A CURATED SELECTION OF EXOTIC AND LUXURY VEHICLES, ALONG WITH BESPOKE CUSTOM BUILDS. FROM SUPERCARS TO REIMAGINED G-WAGONS, EVERY VEHICLE IS HAND SELECTED TO IMPRESS.
              </p>
            </motion.div>

            {/* Right corner floating vertical social links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="flex md:flex-col gap-2.5 relative shrink-0 z-30 mr-28 sm:mr-32 md:mr-0"
            >
              {/* Threads Icon Box */}
              <a
                href="https://www.threads.com/@bakocars_?xmt=AQG07HJ0ePjlGe-joG58PzkaeklhTkn4ijgP3i3vSmEOy_o"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-black/75 border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:bg-gold-800 hover:border-gold-500 transition-all duration-300 rounded-xl group"
                title="Threads"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M12 12c.5 0 .9-.2 1.2-.5.3-.3.5-.7.5-1.2 0-.5-.2-.9-.5-1.2s-.7-.5-1.2-.5-.9.2-1.2.5s-.5.7-.5 1.2c0 .5.2.9.5 1.2s.7.5 1.2.5z" />
                  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
                </svg>
              </a>

              {/* Instagram Icon Box */}
              <a
                href="https://www.instagram.com/bakocars_/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-black/75 border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:bg-gold-800 hover:border-gold-500 transition-all duration-300 rounded-xl group"
                title="Instagram"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </motion.div>

          </div>

        </div>
      </div>

    </section>
  );
}
