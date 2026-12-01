'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Award, FlaskConical, MessageSquare, Moon, Rocket, Sun, Wand2 } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';
import Reveal from '@/components/ui/Reveal';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { education, timezones } from '@/lib/data';
import { formatTime, hourIn, useNow } from '@/lib/hooks';

// Words wrapped in {braces} get the gradient highlight.
const MANIFESTO =
  'I turn rough business requirements into {working} {internal} {tools,} {fast.} I use Claude and other AI tools every day to prototype, test, and iterate on real workflows. I own each tool from {idea} {to} {launch} {and} {follow-up.}';

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const highlight = word.startsWith('{');
  const clean = word.replace(/[{}]/g, '');
  return (
    <span className="relative mr-[0.26em] inline-block">
      <motion.span style={{ opacity }} className={highlight ? 'text-gradient-static' : undefined}>
        {clean}
      </motion.span>
    </span>
  );
}

function ScrollRevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <p
      ref={ref}
      className="font-display text-[1.6rem] font-medium leading-[1.25] tracking-tight text-fg xs:text-3xl md:text-4xl lg:text-[2.6rem]"
    >
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

const steps = [
  { icon: MessageSquare, title: 'Scope', text: 'Turn a rough requirement into a clear, written plan.' },
  { icon: FlaskConical, title: 'Prototype', text: 'Build fast with Claude & AI tools, test on real data.' },
  { icon: Rocket, title: 'Launch', text: 'Ship a working internal tool the team actually uses.' },
  { icon: Wand2, title: 'Follow up', text: 'Measure, iterate, and keep it reliable.' },
];

function TimezoneCard() {
  const now = useNow();
  return (
    <SpotlightCard className="h-full p-6 sm:p-7">
      <p className="eyebrow">Remote-first</p>
      <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">
        Async by default, across time zones
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-muted">
        Working independently with remote teams through clear written communication.
      </p>
      <ul className="mt-6 space-y-2">
        {timezones.map((tz) => {
          const hour = now ? hourIn(now, tz.zone) : 12;
          const day = hour >= 6 && hour < 18;
          return (
            <li
              key={tz.zone}
              className="flex items-center justify-between rounded-xl border border-line/[0.06] bg-line/[0.02] px-3.5 py-2.5"
            >
              <span className="flex min-w-0 items-center gap-2.5 text-sm text-fg-soft">
                <span aria-hidden className="text-base">
                  {tz.flag}
                </span>
                {tz.city}
              </span>
              <span className="flex shrink-0 items-center gap-2 font-mono text-sm text-fg">
                {day ? <Sun className="h-3.5 w-3.5 text-gold-500" /> : <Moon className="h-3.5 w-3.5 text-flare-400" />}
                <span className="min-w-[4.25rem] text-right" suppressHydrationWarning>
                  {now ? formatTime(now, tz.zone) : '--:--'}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </SpotlightCard>
  );
}

function WorkflowCard() {
  return (
    <SpotlightCard className="h-full p-6 sm:p-7">
      <p className="eyebrow">How I work</p>
      <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">
        From idea to launch and beyond
      </h3>
      <ol className="relative mt-6 space-y-5">
        <span aria-hidden className="absolute bottom-3 left-[17px] top-3 w-px bg-gradient-to-b from-brand-400 via-flare-400 to-transparent" />
        {steps.map(({ icon: Icon, title, text }, i) => (
          <motion.li
            key={title}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="relative flex gap-4"
          >
            <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line/10 bg-canvas-2 text-accent shadow-sm">
              <Icon className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-fg">
                <span className="mr-2 font-mono text-[10px] text-fg-subtle">0{i + 1}</span>
                {title}
              </span>
              <span className="mt-0.5 block text-sm leading-relaxed text-fg-muted">{text}</span>
            </span>
          </motion.li>
        ))}
      </ol>
    </SpotlightCard>
  );
}

export default function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* Graduation portrait */}
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <div ref={photoRef} className="relative mx-auto max-w-md lg:max-w-none">
              <div aria-hidden className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-gold-400/30 via-brand-500/20 to-flare-500/25 blur-2xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line/10 bg-ink-800 shadow-2xl">
                <motion.div style={{ y: imageY }} className="absolute inset-[-7%]">
                  <Image
                    src="/images/portrait-graduation-toga.jpg"
                    alt="Mark Neil Autriz in his University of the Philippines graduation toga"
                    fill
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 90vw"
                    className="object-cover object-[50%_28%]"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-gold-300/30 bg-black/45 px-3 py-1.5 text-xs font-medium text-gold-200 backdrop-blur-md sm:left-5 sm:top-5">
                  <Award className="h-3.5 w-3.5" />
                  {education.honors}
                </div>
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold-200/90">Class of 2026</p>
                  <p className="mt-1.5 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    BS Computer Science
                  </p>
                  <p className="mt-1 text-sm text-white/70">{education.school}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Story */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-8 flex items-center gap-3">
              <span className="font-mono text-xs text-fg-subtle">01</span>
              <span className="h-px w-10 bg-gradient-to-r from-brand-400 to-flare-400" />
              <span className="eyebrow">About</span>
            </div>
          </Reveal>

          <ScrollRevealText text={MANIFESTO} />

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">
              Most recently I built <span className="font-medium text-fg">AI Brain</span>, an assistant that gives a real
              estate team cited business insights, advice and projections from their own records, plus{' '}
              <span className="font-medium text-fg">AI agents</span> that flag construction-site problems straight from
              walkthrough videos.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Reveal className="h-full">
              <TimezoneCard />
            </Reveal>
            <Reveal className="h-full" delay={0.1}>
              <WorkflowCard />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
