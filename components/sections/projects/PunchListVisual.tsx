'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Hammer, ScanLine, Wrench } from 'lucide-react';
import Counter from '@/components/ui/Counter';
import type { Stat } from '@/lib/data';
import { EASE } from '@/lib/utils';
import BrowserFrame from './BrowserFrame';

// Illustrative detections drawn over a stylised walkthrough frame (positions in %).
const BOXES = [
  { label: 'Wall crack', tone: 'border-rose-400 bg-rose-500/10 text-rose-100', tag: 'bg-rose-500', x: 14, y: 14, w: 22, h: 40 },
  { label: 'Exposed wiring', tone: 'border-amber-300 bg-amber-400/10 text-amber-50', tag: 'bg-amber-500', x: 62, y: 10, w: 18, h: 26 },
  { label: 'Warped lumber', tone: 'border-orange-400 bg-orange-500/10 text-orange-50', tag: 'bg-orange-500', x: 44, y: 66, w: 40, h: 18 },
];

const CATEGORIES = [
  { icon: Hammer, title: 'Defects', items: 'Wall cracks · water damage' },
  { icon: AlertTriangle, title: 'Hazards', items: 'Missing PPE · exposed wiring' },
  { icon: Wrench, title: 'Materials', items: 'Warped lumber · corroded fixtures' },
];

export default function PunchListVisual({ stats, domain }: { stats: Stat[]; domain: string }) {
  return (
    <BrowserFrame domain={domain} className="max-w-md">
      {/* Frame viewer */}
      <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#2a2420] via-[#1a1716] to-[#0f0d0c]">
        <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full" aria-hidden>
          {/* room */}
          <path d="M0 132 L320 132" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path d="M210 0 L210 132" stroke="rgba(255,255,255,0.06)" />
          <rect x="226" y="34" width="70" height="52" rx="3" fill="rgba(253,186,116,0.08)" stroke="rgba(255,255,255,0.12)" />
          <path d="M261 34 V86 M226 60 H296" stroke="rgba(255,255,255,0.08)" />
          {/* crack */}
          <path d="M70 30 L62 48 L74 60 L60 78 L70 94 L64 112" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" strokeLinejoin="round" />
          {/* electrical box + wires */}
          <rect x="216" y="30" width="20" height="18" rx="2" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.25)" />
          <path d="M222 48 C220 58 230 60 226 68 M230 48 C234 56 240 58 236 66" fill="none" stroke="#fbbf24" strokeWidth="1.3" />
          {/* lumber */}
          <path d="M150 140 Q200 128 260 142 L262 150 Q200 137 152 148 Z" fill="rgba(217,119,6,0.35)" stroke="rgba(253,186,116,0.4)" />
        </svg>

        {/* scanning beam */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-[scan_3.4s_linear_infinite] bg-gradient-to-r from-transparent via-brand-400/25 to-transparent" />

        {BOXES.map((b, i) => (
          <motion.div
            key={b.label}
            className={`absolute rounded-md border-[1.5px] ${b.tone}`}
            style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}
            initial={{ opacity: 0, scale: 1.25 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + i * 0.35, duration: 0.45, ease: EASE }}
          >
            <span className={`absolute -top-[18px] left-[-1.5px] whitespace-nowrap rounded-t-[4px] px-1.5 py-[1px] text-[9px] font-semibold text-white ${b.tag}`}>
              {b.label}
            </span>
          </motion.div>
        ))}

        <div className="absolute left-2 top-2 flex items-center gap-1.5 rounded-md bg-black/55 px-2 py-1 font-mono text-[9px] text-white/80 backdrop-blur">
          <ScanLine className="h-3 w-3 text-brand-300" /> frame 0142 · walkthrough
        </div>
        <span className="absolute bottom-2 right-2 rounded-md bg-black/55 px-2 py-1 font-mono text-[9px] text-emerald-300 backdrop-blur">
          3 issues flagged
        </span>
      </div>

      {/* Frame timeline */}
      <div className="mt-2.5 flex gap-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className={`relative h-5 flex-1 rounded-[3px] ${i === 5 ? 'bg-brand-500/70 ring-1 ring-brand-300' : 'bg-line/[0.07]'}`}
          >
            {[2, 5, 9].includes(i) && <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-flare-500" />}
          </span>
        ))}
      </div>

      {/* Categories */}
      <div className="mt-3 grid grid-cols-1 gap-1.5">
        {CATEGORIES.map(({ icon: Icon, title, items }) => (
          <div key={title} className="flex items-center gap-2.5 rounded-lg border border-line/[0.07] bg-line/[0.02] px-2.5 py-2">
            <Icon className="h-3.5 w-3.5 shrink-0 text-accent" />
            <span className="text-[11px] font-semibold text-fg">{title}</span>
            <span className="truncate text-[11px] text-fg-subtle">{items}</span>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-line/[0.07] bg-line/[0.02] px-2 py-2 text-center">
            <p className="font-display text-sm font-semibold text-fg xs:text-base">
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
            </p>
            <p className="text-[9.5px] leading-tight text-fg-subtle">{s.label}</p>
          </div>
        ))}
      </div>
    </BrowserFrame>
  );
}
