/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useEffect, useState } from 'react';
import { ArrowRight, Play, Pause } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import heroShowroomImg from './src/assets/images/hero_obsidian_showroom_1798029752194.jpg';
import { LUXURY_EASE, MagneticButton } from './MotionPrimitives';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export default function Hero({
  onExploreClick,
  onContactClick,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [filmPlaying, setFilmPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const lightSweepX = useTransform(scrollYProgress, [0, 1], ['-15%', '25%']);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (filmPlaying) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.play().catch(() => setFilmPlaying(false));
    } else {
      video.pause();
    }
  }, [filmPlaying]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[96svh] md:min-h-screen w-full bg-[#07080A] overflow-hidden -mt-20"
      id="hero-section"
    >
      {/* 1. Architectural Showcase Media with Scroll-Linked Depth */}
      <motion.div
        style={{ scale: mediaScale, y: mediaY }}
        className="absolute inset-0 z-0 select-none pointer-events-none will-change-transform"
      >
        <img
          src={heroShowroomImg}
          alt="Bako Cars Abuja Flagship Architectural Showroom"
          className={`w-full h-full object-cover object-center transition-opacity duration-1000 ${
            filmPlaying && videoReady ? 'opacity-0' : 'opacity-100'
          }`}
          loading="eager"
          decoding="async"
        />

        <video
          ref={videoRef}
          src="/s63-hero-video.mp4"
          loop
          muted
          playsInline
          preload="metadata"
          poster={heroShowroomImg}
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            filmPlaying && videoReady ? 'opacity-85' : 'opacity-0'
          }`}
          id="hero-background-video"
        >
          <source src="/s63-hero-video.mp4" type="video/mp4" />
          <source src="/s63-main-video.mp4" type="video/mp4" />
        </video>

        {/* Quiet-luxury tonal veil and vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080A]/75 via-[#07080A]/28 to-[#07080A]/92" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(7,8,10,0.68)_100%)]" />
      </motion.div>

      {/* Subtle scroll-linked warm champagne lighting sweep */}
      <motion.div
        style={{ x: lightSweepX }}
        className="absolute inset-0 z-[5] pointer-events-none opacity-35"
        aria-hidden="true"
      >
        <div className="w-[65%] h-full bg-gradient-to-r from-transparent via-[#C8B28A]/12 to-transparent -skew-x-12" />
      </motion.div>

      {/* 2. Hero Editorial Foreground */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 min-h-[96svh] md:min-h-screen flex flex-col justify-between pt-28 pb-10 sm:pb-12 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 will-change-transform"
      >
        <div />

        {/* Centered Headline Lockup */}
        <div className="text-center max-w-4xl mx-auto space-y-7">
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.08, ease: LUXURY_EASE }}
              className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.36em] text-[#C8B28A]"
            >
              Central Business District · Abuja
            </motion.p>
          </div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.18, ease: LUXURY_EASE }}
              className="font-display font-medium text-[#F3EFE8] uppercase tracking-[0.14em] leading-[0.98]"
              style={{ fontSize: 'clamp(2.75rem, 6.4vw, 5.75rem)' }}
            >
              Bako Cars
              <span className="block text-[#F3EFE8]/82 font-light tracking-[0.32em] mt-2 text-[0.42em]">
                Abuja
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: LUXURY_EASE }}
            className="max-w-lg mx-auto text-[13.5px] sm:text-[15px] text-[#F3EFE8]/72 font-light leading-relaxed tracking-[0.02em]"
          >
            Curated duty-paid luxury SUVs, executive sedans, and bespoke imports presented privately behind Tsukunda House.
          </motion.p>

          {/* Single Primary CTA + Discreet Concierge Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.48, ease: LUXURY_EASE }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8"
          >
            <MagneticButton
              onClick={onExploreClick}
              className="inline-flex items-center gap-3 px-9 py-4 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] text-[11px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap shrink-0 transition-colors duration-300 cursor-pointer group"
              id="hero-explore-btn"
            >
              <span>Explore Fleet</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <button
              onClick={onContactClick}
              className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F3EFE8]/82 hover:text-[#C8B28A] border-b border-[rgba(243,239,232,0.28)] hover:border-[#C8B28A] pb-1.5 whitespace-nowrap shrink-0 transition-colors duration-300 cursor-pointer"
              id="hero-concierge-btn"
            >
              Private Concierge
            </button>
          </motion.div>
        </div>

        {/* Minimal Bottom Metadata Rail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.68, ease: LUXURY_EASE }}
          className="flex items-end justify-between gap-6 pt-10 border-t border-[rgba(218,210,196,0.12)]"
          id="hero-bottom-meta-tray"
        >
          <div className="hidden sm:block text-[11px] font-mono uppercase tracking-[0.18em] text-[#B8B2A7]">
            2FWF+FH2 · Behind Tsukunda House
          </div>

          <button
            type="button"
            onClick={() => setFilmPlaying((p) => !p)}
            className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.22em] text-[#F3EFE8]/72 hover:text-[#C8B28A] transition-colors cursor-pointer"
            aria-label={filmPlaying ? 'Pause showroom film' : 'Play showroom film'}
          >
            {filmPlaying ? (
              <Pause className="w-3 h-3 stroke-[1.75]" />
            ) : (
              <Play className="w-3 h-3 stroke-[1.75]" />
            )}
            <span>{filmPlaying ? 'Showroom Still' : 'Play Showroom Film'}</span>
          </button>

          <div className="flex items-center gap-6 text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#B8B2A7]">
            <a
              href="https://www.instagram.com/bakocars_/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F3EFE8] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.threads.com/@bakocars_?xmt=AQG07HJ0ePjlGe-joG58PzkaeklhTkn4ijgP3i3vSmEOy_o"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F3EFE8] transition-colors"
            >
              Threads
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
