'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Bot, Briefcase, Code2, Download, Github, Layers3, Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ChatPanel from '@/components/chat/ChatPanel';
import Counter from '@/components/ui/Counter';
import Magnetic from '@/components/ui/Magnetic';
import NeuralBackground from '@/components/ui/NeuralBackground';
import { heroRotatingWords, heroStats, latestRole, profile } from '@/lib/data';
import { useMediaQuery } from '@/lib/hooks';
import { useIntroDone } from '@/lib/intro';
import { EASE } from '@/lib/utils';
import Portrait from './Portrait';

/** Types, holds, deletes and cycles through words like a terminal prompt. */
function TypedWord({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) {
      setText(words[0]);
      return;
    }
    const word = words[index];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text.length < word.length) {
      t = setTimeout(() => setText(word.slice(0, text.length + 1)), 70);
    } else if (!deleting) {
      t = setTimeout(() => setDeleting(true), 1800);
    } else if (text.length > 0) {
      t = setTimeout(() => setText(word.slice(0, text.length - 1)), 35);
    } else {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduce]);

  return (
    <span className="text-gradient-static">
      {text}
      <span className="ml-0.5 inline-block h-[1.05em] w-[0.5ch] translate-y-[0.18em] animate-blink bg-brand-400" />
    </span>
  );
}

const fadeUp = (delay: number, ready: boolean) => ({
  initial: { opacity: 0, y: 24 },
  animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const roleChips = [
  { icon: Bot, label: 'AI Engineer', className: '-left-8 top-10', delay: '0s' },
  { icon: Briefcase, label: 'IT Manager', className: '-right-4 -top-5', delay: '1.1s' },
  { icon: Code2, label: 'Software Engineer', className: '-right-8 top-[34%]', delay: '2.2s' },
  { icon: Layers3, label: 'Full-Stack Developer', className: '-right-6 top-[58%]', delay: '3.3s' },
];

export default function Hero() {
  const ready = useIntroDone();
  const wide = useMediaQuery('(min-width: 1280px)');
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={sectionRef} id="top" className="relative isolate overflow-hidden">
      {/* Background layers */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <NeuralBackground className="opacity-80" />
        <div className="bg-grid absolute inset-0" />
        <div className="absolute left-1/2 top-[-20%] h-[44rem] w-[80rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.20),transparent_62%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-canvas" />
      </div>

      <div className="container grid min-h-[100svh] grid-cols-1 items-center gap-12 pb-20 pt-28 sm:gap-16 sm:pt-32 xl:grid-cols-12 xl:gap-10 xl:pb-28 xl:pt-36">
        {/* Copy */}
        <motion.div style={wide ? { y: textY, opacity: fade } : undefined} className="min-w-0 xl:col-span-7">
          <motion.a
            href="#experience"
            {...fadeUp(0.15, ready)}
            className="group mb-8 inline-flex max-w-full items-center gap-2.5 rounded-full border border-line/10 bg-line/[0.04] py-1.5 pl-2 pr-4 text-xs text-fg-soft backdrop-blur-md transition-colors hover:border-brand-400/40 sm:text-sm"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-brand-500/10 px-2 py-0.5 font-medium text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-gold-400 to-flare-500" />
              {latestRole.label}
            </span>
            <span className="min-w-0 truncate">
              {latestRole.role} @ {latestRole.company}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <motion.p {...fadeUp(0.25, ready)} className="mb-5 font-mono text-sm text-fg-muted">
            <span className="text-brand-400">{'//'}</span> Hi, I&apos;m {profile.name}
          </motion.p>

          <h1 className="font-display text-[clamp(2.1rem,10vw,3.9rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-fg md:text-7xl lg:text-[5.2rem] xl:text-[4.8rem] 2xl:text-[5.4rem]">
            {['AI Product Builder', '& Full-Stack Engineer'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-2">
                <motion.span
                  className={i === 0 ? 'text-gradient block' : 'block'}
                  initial={{ y: '110%' }}
                  animate={{ y: ready ? 0 : '110%' }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.12, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...fadeUp(0.6, ready)} className="mt-7 max-w-xl text-base leading-relaxed text-fg-muted md:text-lg lg:max-w-2xl">
            I turn rough business requirements into <span className="text-fg">working internal tools, fast</span>,
            using Claude and other AI tools every day to prototype, test, and iterate on real workflows.
          </motion.p>

          <motion.div
            {...fadeUp(0.7, ready)}
            className="mt-6 inline-flex max-w-full items-center gap-3 rounded-xl border border-line/[0.07] bg-canvas/60 px-4 py-2.5 font-mono text-sm text-fg-soft backdrop-blur-md"
          >
            <span className="text-emerald-400">❯</span>
            <span className="text-fg-subtle">shipping</span>
            <TypedWord words={heroRotatingWords} />
          </motion.div>

          <motion.div {...fadeUp(0.8, ready)} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold-300 via-brand-400 to-flare-400 px-7 py-3.5 text-sm font-semibold text-ink shadow-[0_0_40px_-6px_rgba(251,146,60,0.65)] transition-shadow duration-300 hover:shadow-[0_0_60px_-4px_rgba(251,146,60,0.9)]"
              >
                <span className="absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                <span className="relative">See my work</span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-line/[0.04] px-6 py-3.5 text-sm font-medium text-fg backdrop-blur-md transition-colors hover:border-line/30 hover:bg-line/[0.08]"
              >
                <Download className="h-4 w-4" />
                Résumé
              </a>
            </Magnetic>
            <div className="ml-1 flex items-center gap-2">
              {[
                { href: profile.github, icon: Github, label: 'GitHub' },
                { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line/10 bg-line/[0.03] text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/50 hover:text-accent"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.dl
            {...fadeUp(0.9, ready)}
            className="mt-12 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-6 border-t border-line/[0.07] pt-8 sm:mt-14 sm:grid-cols-4 xl:max-w-xl 2xl:max-w-2xl"
          >
            {heroStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                </dd>
                <dd className="mt-1 text-xs leading-snug text-fg-subtle">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Visual */}
        <motion.div
          style={wide ? { y: visualY } : undefined}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
          className="relative mx-auto grid w-full min-w-0 max-w-[460px] grid-cols-1 gap-6 md:max-w-[860px] md:grid-cols-2 md:items-center md:gap-8 lg:gap-12 xl:col-span-5 xl:block xl:max-w-[430px]"
        >
          <div className="relative mx-auto w-full max-w-[340px] md:max-w-none">
            <Portrait />

            {/* Roles: floating around the photo on large screens */}
            {roleChips.map(({ icon: Icon, label, className, delay }) => (
              <div
                key={label}
                className={`absolute z-20 hidden animate-float items-center gap-2 rounded-full border border-line/10 bg-canvas-3/85 px-3.5 py-2 text-xs font-medium text-fg-soft shadow-xl backdrop-blur-xl xl:flex ${className}`}
                style={{ animationDelay: delay }}
              >
                <Icon className="h-3.5 w-3.5 text-accent" />
                {label}
              </div>
            ))}

            {/* Roles: a tidy row under the photo on smaller screens */}
            <ul className="mt-4 flex flex-wrap justify-center gap-2 xl:hidden" aria-label="Roles">
              {roleChips.map(({ icon: Icon, label }) => (
                <li key={label} className="chip !py-1.5">
                  <Icon className="h-3.5 w-3.5 text-accent" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            id="hero-chat"
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            className="relative z-30 w-full min-w-0 xl:absolute xl:-bottom-24 xl:-left-24 xl:w-[330px] 2xl:-left-36 2xl:w-[350px]"
          >
            <ChatPanel variant="hero" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: ready ? 1.6 : 0 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-fg-subtle xl:flex"
      >
        <span className="flex h-9 w-6 justify-center rounded-full border border-line/20 pt-2">
          <span className="h-1.5 w-1 animate-scroll-dot rounded-full bg-brand-300" />
        </span>
        Scroll
      </motion.a>
    </section>
  );
}
