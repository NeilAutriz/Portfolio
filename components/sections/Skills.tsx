'use client';

import { Award, BadgeCheck, GraduationCap, Layers3, Sparkles, Users, Workflow } from 'lucide-react';
import Image from 'next/image';
import type { IconType } from 'react-icons';
import {
  SiAmazonaws,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFlutter,
  SiGit,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiMariadb,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSupabase,
  SiTypescript,
  SiVercel,
  SiZapier,
} from 'react-icons/si';
import Marquee from '@/components/ui/Marquee';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { certifications, education, skills } from '@/lib/data';

const ICONS: Record<string, IconType> = {
  'HTML/CSS': SiHtml5,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Python: SiPython,
  Java: SiOpenjdk,
  React: SiReact,
  'Next.js': SiNextdotjs,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  Django: SiDjango,
  Flutter: SiFlutter,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  MongoDB: SiMongodb,
  MariaDB: SiMariadb,
  AWS: SiAmazonaws,
  Vercel: SiVercel,
  Docker: SiDocker,
  Git: SiGit,
  'CI/CD': SiGithubactions,
  OpenAI: SiOpenai,
  Zapier: SiZapier,
};

const TECH_STRIP: { name: string; icon: IconType }[] = [
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Python', icon: SiPython },
  { name: 'Django', icon: SiDjango },
  { name: 'scikit-learn', icon: SiScikitlearn },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'AWS', icon: SiAmazonaws },
  { name: 'Vercel', icon: SiVercel },
  { name: 'Docker', icon: SiDocker },
  { name: 'Flutter', icon: SiFlutter },
  { name: 'OpenAI', icon: SiOpenai },
  { name: 'Zapier', icon: SiZapier },
];

function CardHeader({ icon: Icon, title, kicker }: { icon: typeof Sparkles; title: string; kicker: string }) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 via-brand-500 to-flare-500 text-white shadow-[0_8px_24px_-8px_rgba(249,115,22,0.7)]">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-fg-subtle">{kicker}</p>
        <h3 className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">{title}</h3>
      </div>
    </div>
  );
}

function Chip({ label }: { label: string }) {
  const Icon = ICONS[label];
  return (
    <span className="chip">
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {label}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28 lg:py-32">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="Toolkit"
          title={
            <>
              The stack behind <span className="text-gradient">the shipping.</span>
            </>
          }
          description="AI tooling I reach for every day, the full-stack foundations underneath it, and the leadership that gets it shipped."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {/* AI & Automation */}
          <Reveal className="md:col-span-2 lg:col-span-4">
            <SpotlightCard className="h-full p-5 xs:p-6 sm:p-8">
              <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 hidden h-80 w-80 sm:block">
                <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-brand-500/25" />
                <div className="absolute inset-10 animate-spin-slow rounded-full border border-flare-500/20 [animation-direction:reverse]" />
                <div className="absolute inset-20 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.25),transparent_70%)]" />
              </div>
              <div className="relative">
                <CardHeader icon={Sparkles} title={skills.ai.title} kicker="Daily drivers" />
                <div className="mt-7 grid grid-cols-2 gap-2.5 xs:flex xs:flex-wrap xs:gap-3">
                  {skills.ai.daily.map((m) => (
                    <span key={m} className="rounded-2xl bg-gradient-to-r from-gold-300 via-brand-400 to-flare-400 p-px">
                      <span className="flex items-center justify-center gap-2 rounded-[15px] bg-canvas-2 px-4 py-2.5 font-display text-base font-semibold text-fg sm:px-5 sm:py-3 sm:text-lg">
                        <Sparkles className="h-4 w-4 text-accent" /> {m}
                      </span>
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {skills.ai.items.map((s) => (
                    <Chip key={s} label={s} />
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line/[0.07] pt-5">
                  <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-fg-subtle">
                    <Workflow className="h-3.5 w-3.5 text-accent" /> Automation
                  </span>
                  {skills.ai.automation.map((s) => (
                    <Chip key={s} label={s} />
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Leadership */}
          <Reveal className="lg:col-span-2" delay={0.08}>
            <SpotlightCard className="h-full p-5 xs:p-6 sm:p-8">
              <CardHeader icon={Users} title={skills.leadership.title} kicker="Beyond the code" />
              <ul className="mt-7 space-y-2.5">
                {skills.leadership.items.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-3 rounded-xl border border-line/[0.07] bg-line/[0.02] px-3.5 py-3 text-sm font-medium text-fg-soft"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-gold-400 to-flare-500" />
                    {s}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          {/* Full-stack */}
          <Reveal className="lg:col-span-4">
            <SpotlightCard className="h-full p-5 xs:p-6 sm:p-8">
              <CardHeader icon={Layers3} title={skills.building.title} kicker="Foundations" />
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {skills.building.groups.map((g) => (
                  <div key={g.label}>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-fg-subtle">{g.label}</p>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <Chip key={item} label={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Credentials */}
          <Reveal className="md:col-span-2 lg:col-span-2" delay={0.08}>
            <SpotlightCard className="h-full p-5 xs:p-6 sm:p-8">
              <CardHeader icon={GraduationCap} title="Credentials" kicker="Education & certs" />
              <div className="mt-7 rounded-2xl border border-gold-400/25 bg-gradient-to-br from-gold-400/10 to-transparent p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-gold-700 dark:text-gold-300">
                  <Award className="h-3.5 w-3.5" /> {education.honors}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-fg">{education.degree}</p>
                <p className="mt-0.5 text-xs text-fg-muted">
                  {education.school} · {education.period}
                </p>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-1">
                {certifications.map((c) => (
                  <li key={c.title} className="flex items-center gap-3">
                    <span className="relative flex h-8 w-14 shrink-0 items-center justify-center rounded-lg border border-line/10 bg-white px-1.5">
                      <Image src={c.logo} alt={c.issuer} width={48} height={18} className="h-auto max-h-4 w-auto" />
                    </span>
                    <span className="text-xs leading-snug text-fg-soft">
                      {c.title}
                      <BadgeCheck className="ml-1 inline h-3.5 w-3.5 text-emerald-500" />
                    </span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>

      {/* Tech strip */}
      <div className="mt-14 sm:mt-20">
        <Marquee duration={50} gapClassName="gap-3 pr-3 sm:gap-4 sm:pr-4">
          {TECH_STRIP.map(({ name, icon: Icon }) => (
            <span
              key={name}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line/[0.08] bg-canvas-2/60 px-4 py-2.5 text-sm font-medium text-fg-muted backdrop-blur transition-colors hover:border-brand-500/40 hover:text-fg sm:px-5 sm:py-3"
            >
              <Icon className="h-5 w-5" />
              {name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
