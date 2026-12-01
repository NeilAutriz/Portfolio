'use client';

import { ArrowUp, ArrowUpRight, FileText, Github, Mail, MapPin, Moon, Sun } from 'lucide-react';
import Image from 'next/image';
import { navLinks, profile } from '@/lib/data';
import { formatTime, hourIn, useNow } from '@/lib/hooks';

const connect = [
  { href: profile.github, label: 'GitHub', icon: Github },
  { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
  { href: profile.resume, label: 'Résumé', icon: FileText },
];

function LocalTimeCard() {
  const now = useNow(15_000);
  const hour = now ? hourIn(now, profile.timezone) : 12;
  const day = hour >= 6 && hour < 18;

  return (
    <div className="surface relative overflow-hidden rounded-3xl p-5">
      <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.25),transparent_70%)]" />
      <p className="relative flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-fg-subtle">
        <MapPin className="h-3 w-3 text-accent" /> Manila, PH
      </p>
      <p className="relative mt-3 flex items-center gap-2.5 font-display text-3xl font-semibold tracking-tight text-fg" suppressHydrationWarning>
        {day ? <Sun className="h-6 w-6 text-gold-500" /> : <Moon className="h-6 w-6 text-flare-400" />}
        {now ? formatTime(now, profile.timezone) : '--:--'}
      </p>
      <p className="relative mt-1 text-xs text-fg-subtle">GMT+8 · working with teams worldwide</p>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-8 overflow-hidden border-t border-line/[0.07]">
      <div aria-hidden className="hairline absolute inset-x-0 top-0 h-px" />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(249,115,22,0.14),transparent_65%)]"
      />

      <div className="container relative py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.1fr] lg:gap-12">
          {/* Brand */}
          <div>
            <a href="#top" className="group inline-flex items-center gap-3">
              <span className="relative">
                <span className="absolute inset-0 rounded-full bg-brand-500/40 blur-md transition-opacity group-hover:opacity-100 sm:opacity-60" />
                <Image src="/logo.png" alt="" width={44} height={44} className="relative rounded-full" />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold leading-tight text-fg">{profile.name}</span>
                <span className="block text-xs text-fg-subtle">{profile.role}</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-fg-muted">
              Turning rough business requirements into working internal tools, fast. Most recently IT Manager Lead at
              Procter &amp; Gamble.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to conversations
            </span>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-fg-subtle">Navigate</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="group inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg">
                    <span className="h-px w-3 bg-line/20 transition-all duration-300 group-hover:w-5 group-hover:bg-brand-500" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-fg-subtle">Connect</p>
            <ul className="space-y-2.5">
              {connect.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
                  >
                    <Icon className="h-4 w-4 text-fg-subtle transition-colors group-hover:text-accent" />
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Local time */}
          <div className="sm:col-span-2 lg:col-span-1">
            <LocalTimeCard />
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 block truncate text-center text-sm font-medium text-fg-muted transition-colors hover:text-accent lg:text-left"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-line/[0.07]">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 text-xs text-fg-subtle sm:flex-row">
          <p className="text-center sm:text-left">
            © {year} {profile.name}. Designed &amp; built with Next.js, Tailwind CSS &amp; Framer Motion.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full border border-line/10 bg-line/[0.03] px-4 py-2 font-medium text-fg-muted transition-colors hover:border-brand-500/50 hover:text-fg"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
