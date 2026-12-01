'use client';

import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/** Gradient reading-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-gold-300 via-brand-400 to-flare-400 shadow-[0_0_12px_rgba(251,146,60,0.8)]"
    />
  );
}

/** Large soft light that trails the cursor across the whole page (fine pointers only). */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 24, mass: 0.6 });
  const background = useMotionTemplate`radial-gradient(600px circle at ${sx}px ${sy}px, rgba(251, 146, 60, 0.07), transparent 45%)`;

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const handleMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [x, y]);

  if (!enabled) return null;
  return <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[1]" style={{ background }} />;
}

/** Fixed page-wide backdrop: drifting aurora blobs + film grain. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-canvas">
      <div className="absolute -left-[15%] -top-[25%] h-[70vmax] w-[70vmax] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.13),transparent_62%)] will-change-transform" />
      <div className="absolute -right-[20%] top-[15%] h-[65vmax] w-[65vmax] animate-aurora-slow rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.12),transparent_62%)] will-change-transform" />
      <div className="absolute bottom-[-35%] left-[15%] h-[60vmax] w-[60vmax] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.08),transparent_62%)] will-change-transform" />
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
