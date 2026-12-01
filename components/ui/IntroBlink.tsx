'use client';

import { animate, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { profile } from '@/lib/data';
import { INTRO_DONE_EVENT } from '@/lib/intro';

type Phase = 'boot' | 'flash' | 'open' | 'gone';

const NAME = profile.name.toUpperCase();
// Deterministic per-letter delays (safe for SSR hydration)
const flickerDelay = (i: number) => ((i * 7) % 11) / 15;
const LID_EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Opening sequence: the name flickers on like neon while a counter loads,
 * a light flares across the middle, then two "eyelids" blink the site open.
 */
export default function IntroBlink() {
  const [phase, setPhase] = useState<Phase>('boot');
  const [active, setActive] = useState(true);
  const counterRef = useRef<HTMLSpanElement>(null);

  // Boot: counter + timeline
  useEffect(() => {
    if (document.documentElement.dataset.intro !== 'play') {
      setActive(false);
      return;
    }
    const counter = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (counterRef.current) counterRef.current.textContent = String(Math.round(v)).padStart(3, '0');
      },
    });
    const toFlash = setTimeout(() => setPhase((p) => (p === 'boot' ? 'flash' : p)), 1650);
    const toOpen = setTimeout(() => setPhase((p) => (p === 'boot' || p === 'flash' ? 'open' : p)), 1950);
    return () => {
      counter.stop();
      clearTimeout(toFlash);
      clearTimeout(toOpen);
    };
  }, []);

  // Open: hand over to the page, then unmount
  useEffect(() => {
    if (phase !== 'open') return;
    try {
      sessionStorage.setItem('intro-seen', '1');
    } catch {
      /* ignore */
    }
    const handOver = setTimeout(() => {
      document.documentElement.dataset.intro = 'done';
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
    }, 420);
    const unmount = setTimeout(() => setPhase('gone'), 1500);
    return () => {
      clearTimeout(handOver);
      clearTimeout(unmount);
    };
  }, [phase]);

  if (!active || phase === 'gone') return null;

  const opening = phase === 'open';
  const lidTransition = { duration: 1.3, times: [0, 0.26, 0.42, 1], ease: LID_EASE };

  return (
    <div
      id="intro"
      aria-hidden
      onClick={() => setPhase((p) => (p === 'boot' || p === 'flash' ? 'open' : p))}
      className="fixed inset-0 z-[200] hidden cursor-pointer select-none"
    >
      {/* Eyelids */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-canvas"
        initial={{ y: '0%' }}
        animate={opening ? { y: ['0%', '-16%', '-5%', '-102%'] } : { y: '0%' }}
        transition={lidTransition}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-400 to-transparent shadow-[0_0_24px_4px_rgba(249,115,22,0.55)]" />
      </motion.div>
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-canvas"
        initial={{ y: '0%' }}
        animate={opening ? { y: ['0%', '16%', '5%', '102%'] } : { y: '0%' }}
        transition={lidTransition}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flare-400 to-transparent shadow-[0_0_24px_4px_rgba(244,63,94,0.5)]" />
      </motion.div>

      {/* Flare across the slit */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-gradient-to-r from-transparent via-gold-200 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          phase === 'boot'
            ? { scaleX: 0, opacity: 0 }
            : phase === 'flash'
              ? { scaleX: 1, opacity: 1 }
              : { scaleX: 1.2, opacity: 0 }
        }
        transition={{ duration: phase === 'flash' ? 0.3 : 0.6, ease: 'easeOut' }}
        style={{ boxShadow: '0 0 40px 10px rgba(251, 191, 36, 0.45), 0 0 120px 30px rgba(249, 115, 22, 0.35)' }}
      />

      {/* Centre content */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6"
        animate={phase === 'boot' ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : { opacity: 0, scale: 1.06, filter: 'blur(10px)' }}
        transition={{ duration: 0.3, ease: 'easeIn' }}
      >
        <div aria-hidden className="absolute h-[40vmin] w-[40vmin] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.22),transparent_65%)]" />
        <p className="relative flex whitespace-nowrap font-display text-[clamp(1.2rem,5.4vw,4.2rem)] font-semibold tracking-[0.16em] text-fg">
          {NAME.split('').map((ch, i) => (
            <motion.span
              key={i}
              className={ch === ' ' ? 'w-[0.45em]' : undefined}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.15, 1, 0.45, 1] }}
              transition={{ duration: 0.75, delay: 0.15 + flickerDelay(i), times: [0, 0.18, 0.32, 0.52, 0.68, 1] }}
              style={{ textShadow: '0 0 24px rgba(249, 115, 22, 0.45)' }}
            >
              {ch === ' ' ? ' ' : ch}
            </motion.span>
          ))}
        </p>
        <motion.p
          className="relative mt-4 text-center font-mono text-[9px] uppercase tracking-[0.35em] text-fg-subtle sm:text-[11px]"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          {profile.role}
        </motion.p>
        <div className="relative mt-10 w-[min(320px,70vw)]">
          <div className="h-px w-full overflow-hidden bg-line/10">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-gold-300 via-brand-500 to-flare-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>
          <div className="mt-2.5 flex justify-between font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
            <span>BOOTING</span>
            <span ref={counterRef} className="text-accent">
              000
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
