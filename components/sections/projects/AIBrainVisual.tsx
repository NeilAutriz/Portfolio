'use client';

import { motion, useInView } from 'framer-motion';
import { FileText, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Counter from '@/components/ui/Counter';
import type { Stat } from '@/lib/data';
import { cn } from '@/lib/utils';
import BrowserFrame from './BrowserFrame';

const MODELS = ['Claude', 'Gemini', 'Ollama'];

export default function AIBrainVisual({ stats, domain }: { stats: Stat[]; domain: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-15%' });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % MODELS.length), 1800);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <BrowserFrame domain={domain} className="max-w-md">
      <div ref={ref} className="space-y-3">
        <div className="flex items-center gap-2 rounded-xl border border-line/[0.08] bg-line/[0.03] px-3 py-2.5 text-[12px] text-fg-muted">
          <Search className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span className="truncate">What did we budget for roofing across active rehabs?</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-line/[0.07] bg-line/[0.02] px-3 py-2.5">
              <p className="font-display text-lg font-semibold tracking-tight text-fg sm:text-xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
              </p>
              <p className="text-[10.5px] leading-tight text-fg-subtle">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-brand-500/20 bg-gradient-to-br from-brand-500/[0.08] to-flare-500/[0.05] p-3">
          <p className="text-[12px] leading-relaxed text-fg-soft">
            Here’s the roofing line for each active rehab, totalled by property
            <sup className="text-accent">[1]</sup> and matched to its deal<sup className="text-accent">[2]</sup>.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {['rehab_budgets', 'deal_ledger'].map((c, i) => (
              <span
                key={c}
                className="inline-flex items-center gap-1 rounded-md border border-line/10 bg-canvas-2/80 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted"
              >
                <FileText className="h-3 w-3" /> {c} <span className="text-accent">[{i + 1}]</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-line/[0.08] bg-line/[0.02] p-1.5 pl-3">
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-fg-subtle">Model router</span>
          <div className="flex gap-0.5">
            {MODELS.map((m, i) => (
              <span key={m} className="relative px-2.5 py-1 text-[11px] font-semibold">
                {active === i && (
                  <motion.span
                    layoutId="ai-brain-router"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-gold-300 via-brand-400 to-flare-400"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className={cn('relative transition-colors', active === i ? 'text-ink' : 'text-fg-muted')}>{m}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
