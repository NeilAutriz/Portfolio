'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import Image from 'next/image';
import { Fragment, useRef } from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { experience, type Experience as Job } from '@/lib/data';
import { cn } from '@/lib/utils';

/** Emphasise every figure (~110, 35+, 45%, 10,000+…) inside a sentence. */
function Highlighted({ text }: { text: string }) {
  const parts = text.split(/(~?\d[\d,.]*\+?%?)/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-semibold text-fg">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

function TimelineItem({ job }: { job: Job }) {
  return (
    <li className="relative pl-14 sm:pl-20">
      {/* Rail node */}
      <div
        className={cn(
          'absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br font-display text-sm font-bold text-white shadow-lg ring-4 ring-canvas sm:h-12 sm:w-12 sm:text-base',
          job.accent
        )}
      >
        {job.monogram}
        {job.current && (
          <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-canvas bg-emerald-400" />
          </span>
        )}
      </div>

      <Reveal>
        <SpotlightCard className="p-5 sm:p-7 lg:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-3.5">
              {job.logo && (
                <span className="relative mt-0.5 hidden h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-line/10 bg-white xs:block">
                  <Image src={job.logo} alt={`${job.company} logo`} fill sizes="44px" className="object-contain p-1" />
                </span>
              )}
              <div>
                <h3 className="font-display text-xl font-semibold leading-tight tracking-tight text-fg sm:text-2xl">
                  {job.role}
                </h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-muted">
                  <span className="font-medium text-accent">{job.company}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {job.location}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {job.current && (
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                  Current
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line/10 bg-line/[0.03] px-3 py-1 font-mono text-xs text-fg-soft">
                <Calendar className="h-3.5 w-3.5" /> {job.period}
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto] lg:gap-10">
            <ul className="space-y-3">
              {job.bullets.map((b) => (
                <li key={b} className="relative pl-5 text-[15px] leading-relaxed text-fg-muted">
                  <span aria-hidden className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-gradient-to-br from-brand-400 to-flare-500" />
                  <Highlighted text={b} />
                </li>
              ))}
            </ul>
            {job.highlight && (
              <div className="flex items-center gap-4 rounded-2xl border border-line/[0.08] bg-gradient-to-br from-brand-500/10 via-transparent to-flare-500/10 px-5 py-4 lg:w-48 lg:flex-col lg:items-start lg:justify-center lg:gap-1 lg:self-start">
                <span className="text-gradient whitespace-nowrap font-display text-3xl font-semibold tracking-tight">{job.highlight.value}</span>
                <span className="text-xs leading-snug text-fg-subtle">{job.highlight.label}</span>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {job.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </SpotlightCard>
      </Reveal>
    </li>
  );
}

export default function Experience() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: railRef, offset: ['start 0.75', 'end 0.6'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title={
            <>
              Six years. <span className="text-gradient">Three countries.</span>
              <br className="hidden sm:block" /> One habit: shipping.
            </>
          }
          description="From workforce systems running across P&G’s global plants to AI agents for US real estate and AI-driven apps in Australia."
        />

        <div ref={railRef} className="relative mx-auto max-w-5xl">
          <div aria-hidden className="absolute bottom-6 left-5 top-6 w-px bg-line/10 sm:left-6" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute bottom-6 left-5 top-6 w-px origin-top bg-gradient-to-b from-gold-300 via-brand-500 to-flare-500 shadow-[0_0_14px_rgba(249,115,22,0.7)] sm:left-6"
          />
          <ol className="space-y-6 sm:space-y-8">
            {experience.map((job) => (
              <TimelineItem key={job.company} job={job} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
