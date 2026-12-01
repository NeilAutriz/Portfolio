'use client';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef, type MouseEvent } from 'react';

/** 3D-tilting portrait framed by a spinning gradient border. */
export default function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 150, damping: 18, mass: 0.5 };
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), spring);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), spring);
  const glareX = useTransform(mx, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(my, [-0.5, 0.5], ['0%', '100%']);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className="relative"
    >
      {/* Halo */}
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-500/30 via-flare-500/20 to-transparent opacity-70 blur-3xl" />

      <div className="border-spin relative rounded-[2rem] p-[1.5px] shadow-[0_40px_120px_-30px_rgba(251,146,60,0.45)]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1.5px)] bg-ink-800">
          <Image
            src="/images/portrait-professional.jpg"
            alt="Portrait of Mark Neil Autriz"
            fill
            priority
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 380px, 80vw"
            className="object-cover object-[50%_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-flare-500/20 mix-blend-overlay" />

          {/* Moving glare */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light"
            style={{
              background: useTransform(
                [glareX, glareY] as never,
                ([x, y]: string[]) =>
                  `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.35), transparent 55%)`
              ),
            }}
          />

          {/* Name plate */}
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-brand-200 backdrop-blur-md">
            UP · CS ’26
          </span>
          <div className="absolute bottom-4 right-4 text-right">
            <p className="font-display text-lg font-semibold text-white sm:text-xl">Mark Neil Autriz</p>
            <p className="mt-0.5 text-xs text-white/75">Manila, Philippines</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
