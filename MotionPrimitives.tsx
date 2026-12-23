/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const LUXURY_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 30,
  mass: 0.9,
};

interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p';
}

export function MaskedReveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}: MaskedRevealProps) {
  const MotionTag = motion[as];
  return (
    <div className="overflow-hidden">
      <MotionTag
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
        className={className}
      >
        {children}
      </MotionTag>
    </div>
  );
}

interface SubtleFadeUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function SubtleFadeUp({
  children,
  delay = 0,
  className = '',
  y = 22,
}: SubtleFadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticButton({
  children,
  strength = 0.2,
  className = '',
  onClick,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(0, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(0, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className={className}
      {...(rest as any)}
    >
      {children}
    </motion.button>
  );
}

interface GalleryTiltFrameProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  id?: string;
}

export function GalleryTiltFrame({
  children,
  className = '',
  onClick,
  id,
}: GalleryTiltFrameProps) {
  const [tilt, setTilt] = useState<{ rx: number; ry: number; gx: number; gy: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (py - 0.5) * -4,
      ry: (px - 0.5) * 4.5,
      gx: px * 100,
      gy: py * 100,
    });
  };

  return (
    <div
      id={id}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt(null)}
      style={
        tilt
          ? {
              transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-3px)`,
              transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease',
            }
          : {
              transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)',
              transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease',
            }
      }
      className={`relative ${className}`}
    >
      {tilt && (
        <div
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(200, 178, 138, 0.085), transparent 65%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
