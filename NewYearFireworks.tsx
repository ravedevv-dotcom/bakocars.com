/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const STORAGE_KEY = 'bako_new_year_2027_seen';
const SAFETY_MAX_DURATION_MS = 6200;
const LAST_LAUNCH_MS = 3900;

const GOLD_PALETTE = [
  '#E5CE96', // soft champagne
  '#D4B46A', // warm brushed gold
  '#C2A052', // satin metallic gold
  '#F5EFE0', // warm ivory sparkle
  '#FFFFFF', // crisp star white
  '#A6863C', // rich bronze gold
];

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  gravity: number;
  twinkle: boolean;
  trail: Array<{ x: number; y: number }>;
}

export default function NewYearFireworks() {
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    try {
      if (localStorage.getItem(STORAGE_KEY) === '1') return;
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Storage unavailable; still show once for current mount
    }

    setVisible(true);

    const safetyTimer = window.setTimeout(() => {
      setVisible(false);
    }, SAFETY_MAX_DURATION_MS);

    return () => window.clearTimeout(safetyTimer);
  }, []);

  // Allow instant dismissal via Escape / Space / Enter
  useEffect(() => {
    if (!visible) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [visible, dismiss]);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let cancelled = false;
    let allLaunchesQueued = false;
    const rockets: Rocket[] = [];
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const width = () => window.innerWidth;
    const height = () => window.innerHeight;

    const launchRocket = (xRatio: number, targetYRatio: number) => {
      if (cancelled) return;
      const startX = width() * xRatio;
      const startY = height() + 10;
      const targetY = height() * targetYRatio;
      const vy = -Math.sqrt(2 * 0.14 * Math.max(120, startY - targetY));
      rockets.push({
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 1.1,
        vy,
        targetY,
        color: GOLD_PALETTE[Math.floor(Math.random() * 3)],
        trail: [],
      });
    };

    const explode = (x: number, y: number, count: number, power: number) => {
      const baseColor = GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const speed = (0.38 + Math.random() * 0.85) * power;
        const color =
          Math.random() > 0.35
            ? baseColor
            : GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.01 + Math.random() * 0.012,
          size: 1.3 + Math.random() * 1.9,
          color,
          gravity: 0.055 + Math.random() * 0.025,
          twinkle: Math.random() > 0.45,
          trail: [],
        });
      }

      for (let j = 0; j < 20; j++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.12 + Math.random() * 0.35) * power;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.02 + Math.random() * 0.015,
          size: 1.0 + Math.random() * 1.2,
          color: '#FFFFFF',
          gravity: 0.02,
          twinkle: true,
          trail: [],
        });
      }
    };

    const schedule: number[] = [];
    const queue = (ms: number, fn: () => void) => {
      schedule.push(window.setTimeout(fn, ms));
    };

    queue(120, () => launchRocket(0.24, 0.28));
    queue(260, () => launchRocket(0.76, 0.26));
    queue(680, () => launchRocket(0.5, 0.22));
    queue(1350, () => launchRocket(0.32, 0.32));
    queue(1500, () => launchRocket(0.68, 0.24));
    queue(2150, () => launchRocket(0.18, 0.36));
    queue(2280, () => launchRocket(0.52, 0.2));
    queue(2420, () => launchRocket(0.82, 0.34));
    queue(3100, () => launchRocket(0.38, 0.25));
    queue(3250, () => launchRocket(0.62, 0.27));
    queue(LAST_LAUNCH_MS, () => {
      launchRocket(0.5, 0.24);
      allLaunchesQueued = true;
    });

    const animate = () => {
      if (cancelled) return;
      ctx.clearRect(0, 0, width(), height());

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.14;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const progress = (t + 1) / r.trail.length;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, progress * 2.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(229, 206, 150, ${progress * 0.6})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explode(r.x, r.y, 64, 4.8 + Math.random() * 1.3);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.vx *= 0.978;
        p.vy *= 0.978;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.65 + Math.random() * 0.35 : 1;
        const drawAlpha = Math.max(0, Math.min(1, p.alpha * flicker));

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = drawAlpha * 0.38;
          ctx.lineWidth = p.size * 0.85;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = drawAlpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      // Automatically fade out right when the finale volley finishes
      if (allLaunchesQueued && rockets.length === 0 && particles.length === 0) {
        setVisible(false);
        return;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
      schedule.forEach((id) => window.clearTimeout(id));
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="new-year-2027-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          onClick={dismiss}
          onTouchStart={dismiss}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-[2px] flex items-center justify-center overflow-hidden cursor-pointer select-none"
          role="dialog"
          aria-label="Happy New Year 2027 from Bako Cars — tap anywhere to enter"
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />

          {/* Centered Midnight Gala Greeting */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center px-6 space-y-3 pointer-events-none select-none"
          >
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.45em] text-gold-300/90">
              Abuja · Midnight Celebration
            </p>
            <h2 className="font-sans text-2xl sm:text-4xl font-black uppercase tracking-[0.26em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
              Happy New Year
            </h2>
            <p className="font-display text-6xl sm:text-8xl md:text-9xl font-black tracking-[0.08em] leading-none bg-gradient-to-b from-[#F5EFE0] via-[#D4B46A] to-[#8A6D2D] bg-clip-text text-transparent drop-shadow-[0_8px_36px_rgba(194,160,82,0.45)]">
              2027
            </p>
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.38em] text-white/75 pt-1">
              Bako Cars of Nigeria
            </p>
          </motion.div>

          {/* Subtle passive hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute bottom-7 left-1/2 -translate-x-1/2 font-mono text-[9.5px] uppercase tracking-[0.28em] text-gold-300/80 pointer-events-none whitespace-nowrap"
          >
            Tap anywhere to continue
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
