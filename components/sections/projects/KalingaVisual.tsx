'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, CloudSun, FileBarChart2, Footprints, HeartHandshake, Languages, Send } from 'lucide-react';
import type { ReactNode } from 'react';
import { EASE } from '@/lib/utils';

function Bubble({ from, delay, children }: { from: 'user' | 'bot'; delay: number; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.45, ease: EASE }}
      className={
        from === 'user'
          ? 'ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-brand-500 to-flare-500 px-3 py-2 text-[11.5px] leading-snug text-white'
          : 'max-w-[90%] rounded-2xl rounded-bl-md border border-line/[0.07] bg-line/[0.04] px-3 py-2 text-[11.5px] leading-snug text-fg-soft'
      }
    >
      {children}
    </motion.div>
  );
}

const pack = [
  { icon: Footprints, label: 'Trek route guide' },
  { icon: CloudSun, label: 'Weather check' },
  { icon: HeartHandshake, label: 'Cultural protocols' },
];

export default function KalingaVisual() {
  return (
    <div className="relative flex w-full items-center justify-center py-2">
      {/* Phone */}
      <div className="relative w-[262px] rounded-[2.4rem] border border-line/15 bg-canvas-3 p-2 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)] sm:w-[280px]">
        <div className="overflow-hidden rounded-[2rem] border border-line/[0.06] bg-canvas-2">
          <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-ink/90" />
          <div className="flex items-center gap-2.5 border-b border-line/[0.06] px-4 pb-3 pt-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600">
              <HeartHandshake className="h-4 w-4 text-white" />
            </span>
            <div className="leading-tight">
              <p className="text-[12px] font-semibold text-fg">KalingaLink Assistant</p>
              <p className="flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Gemini · 24/7
              </p>
            </div>
          </div>

          <div className="flex min-h-[318px] flex-col gap-2.5 px-3.5 py-4">
            <Bubble from="user" delay={0.2}>
              First visit to Sitio Villegas this Saturday. What should I prepare?
            </Bubble>
            <Bubble from="bot" delay={0.7}>
              Welcome! Here’s your onboarding pack:
              <span className="mt-2 flex flex-col gap-1.5">
                {pack.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="flex items-center gap-2 rounded-lg border border-line/[0.07] bg-canvas-2 px-2 py-1.5 text-[11px] font-medium text-fg"
                  >
                    <Icon className="h-3.5 w-3.5 text-emerald-500" /> {label}
                  </span>
                ))}
              </span>
            </Bubble>
            <Bubble from="user" delay={1.3}>
              Can you say that in Filipino?
            </Bubble>
            <Bubble from="bot" delay={1.8}>
              <span className="mb-1 inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] text-emerald-600 dark:text-emerald-300">
                <Languages className="h-3 w-3" /> EN → FIL
              </span>
              <span className="block">Siyempre! Narito ang iyong onboarding pack. 🧡</span>
            </Bubble>
          </div>

          <div className="m-3 mt-0 flex items-center gap-2 rounded-full border border-line/[0.08] bg-line/[0.03] py-1.5 pl-3.5 pr-1.5">
            <span className="flex-1 truncate text-[11px] text-fg-subtle">Ask about routes, weather…</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-flare-500">
              <Send className="h-3 w-3 text-white" />
            </span>
          </div>
        </div>
      </div>

      {/* Floating impact-report card */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2, duration: 0.7, ease: EASE }}
        className="absolute -right-2 top-6 hidden w-48 animate-float rounded-2xl border border-line/10 bg-canvas-2/95 p-3.5 shadow-xl backdrop-blur-xl sm:block md:right-0 lg:-right-4 xl:right-2"
      >
        <div className="flex items-center gap-2">
          <FileBarChart2 className="h-4 w-4 text-accent" />
          <p className="text-[11.5px] font-semibold text-fg">Impact report</p>
        </div>
        <p className="mt-1 text-[10px] leading-snug text-fg-subtle">Auto-summarised from visit notes</p>
        <div className="mt-3 space-y-1.5">
          {['w-full', 'w-4/5', 'w-11/12', 'w-3/5'].map((w) => (
            <span key={w} className={`block h-1.5 rounded-full bg-line/10 ${w}`} />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {['Feeding', 'Health', 'Education'].map((p) => (
            <span key={p} className="rounded-full bg-brand-500/10 px-2 py-0.5 text-[9.5px] font-medium text-accent">
              {p}
            </span>
          ))}
        </div>
        <p className="mt-3 flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5" /> Ready for donors
        </p>
      </motion.div>
    </div>
  );
}
