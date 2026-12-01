'use client';

import { motion } from 'framer-motion';
import { iskolarshipModels, type Stat } from '@/lib/data';
import { EASE } from '@/lib/utils';
import BrowserFrame from './BrowserFrame';

// Chart geometry (SVG units)
const W = 320;
const H = 170;
const X0 = 34;
const X1 = 308;
const Y_TOP = 14;
const Y_BOTTOM = 142;
const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));
const toX = (z: number) => X0 + ((z + 6) / 12) * (X1 - X0);
const toY = (p: number) => Y_BOTTOM - p * (Y_BOTTOM - Y_TOP);

const CURVE = Array.from({ length: 61 }, (_, i) => {
  const z = -6 + (i / 60) * 12;
  return `${i === 0 ? 'M' : 'L'}${toX(z).toFixed(1)},${toY(sigmoid(z)).toFixed(1)}`;
}).join(' ');

// Illustrative applicants scattered along the curve
const APPLICANTS = [-4.6, -3.3, -2.2, -1.2, -0.4, 0.6, 1.4, 2.6, 3.7, 4.8];
const EXAMPLE_Z = 1.9;

export default function IskolarshipVisual({ stats, domain }: { stats: Stat[]; domain: string }) {
  const ex = { x: toX(EXAMPLE_Z), y: toY(sigmoid(EXAMPLE_Z)), p: sigmoid(EXAMPLE_Z) };

  return (
    <BrowserFrame domain={domain} className="max-w-md">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[12px] font-semibold text-fg">Match probability</p>
          <p className="font-mono text-[10px] text-fg-subtle">σ(z) = 1 / (1 + e⁻ᶻ)</p>
        </div>
        <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-300">
          logistic regression
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label="Sigmoid curve mapping applicant scores to a match probability between 0 and 1">
        <defs>
          <linearGradient id="isko-curve" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
          <linearGradient id="isko-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Axes + grid */}
        {[0, 0.5, 1].map((p) => (
          <g key={p}>
            <line x1={X0} x2={X1} y1={toY(p)} y2={toY(p)} style={{ stroke: "rgb(var(--line) / 0.1)" }} strokeDasharray={p === 0.5 ? '4 4' : undefined} />
            <text x={X0 - 8} y={toY(p) + 3} textAnchor="end" className="fill-fg-subtle font-mono" fontSize="8">
              {p}
            </text>
          </g>
        ))}
        <text x={X1} y={toY(0.5) - 5} textAnchor="end" className="fill-fg-subtle font-mono" fontSize="7.5">
          threshold
        </text>
        <text x={(X0 + X1) / 2} y={H - 6} textAnchor="middle" className="fill-fg-subtle font-mono" fontSize="8">
          z = academic trends + socioeconomic factors
        </text>

        {/* Area + curve */}
        <motion.path
          d={`${CURVE} L${X1},${Y_BOTTOM} L${X0},${Y_BOTTOM} Z`}
          fill="url(#isko-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        />
        <motion.path
          d={CURVE}
          fill="none"
          stroke="url(#isko-curve)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
        />

        {/* Applicants */}
        {APPLICANTS.map((z, i) => {
          const p = sigmoid(z);
          return (
            <motion.circle
              key={z}
              cx={toX(z)}
              cy={toY(p)}
              r={3.2}
              className={p >= 0.5 ? 'fill-brand-500' : 'fill-fg-subtle'}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: p >= 0.5 ? 1 : 0.5 }}
              viewport={{ once: true }}
              transition={{ delay: 1 + i * 0.07, type: 'spring', stiffness: 300 }}
            />
          );
        })}

        {/* Highlighted example */}
        <motion.g
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.8, duration: 0.5 }}
        >
          <circle cx={ex.x} cy={ex.y} r={9} className="fill-brand-500/20" />
          <circle cx={ex.x} cy={ex.y} r={4.5} className="fill-brand-500" stroke="white" strokeWidth="1.5" />
          <rect x={ex.x - 92} y={ex.y + 10} width={84} height={20} rx={6} className="fill-canvas-2" style={{ stroke: "rgb(var(--line) / 0.14)" }} />
          <text x={ex.x - 50} y={ex.y + 23.5} textAnchor="middle" className="fill-fg font-mono" fontSize="8.5" fontWeight={600}>
            P(match) = {ex.p.toFixed(2)}
          </text>
        </motion.g>
      </svg>

      <div className="mt-3 space-y-2.5">
        {stats.map((m, i) => (
          <div key={m.label}>
            <div className="mb-1 flex items-center justify-between text-[11px]">
              <span className="capitalize text-fg-muted">{m.label}</span>
              <span className="font-mono font-semibold text-fg">
                {m.value}
                {m.suffix}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line/[0.08]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-gold-400 via-brand-500 to-flare-500"
                initial={{ width: 0 }}
                whileInView={{ width: `${m.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.12, ease: EASE }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-line/[0.06] pt-3">
        <span className="mr-1 font-mono text-[9.5px] uppercase tracking-wider text-fg-subtle">Benchmarked</span>
        {iskolarshipModels.map((m, i) => (
          <span
            key={m}
            className={
              i === 0
                ? 'rounded-md bg-gradient-to-r from-gold-300 via-brand-400 to-flare-400 px-2 py-0.5 text-[10px] font-semibold text-ink'
                : 'rounded-md border border-line/10 px-2 py-0.5 text-[10px] text-fg-muted'
            }
          >
            {m}
          </span>
        ))}
      </div>
    </BrowserFrame>
  );
}
