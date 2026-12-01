'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, Github, MapPin, Send } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import Magnetic from '@/components/ui/Magnetic';
import Reveal from '@/components/ui/Reveal';
import { profile } from '@/lib/data';
import { formatTime, useNow } from '@/lib/hooks';
import { cn } from '@/lib/utils';

function Field({
  id,
  label,
  type = 'text',
  value,
  onChange,
  textarea,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  textarea?: boolean;
}) {
  const base =
    'peer w-full rounded-2xl border border-line/10 bg-canvas/60 px-4 pb-2.5 pt-6 text-[15px] text-fg outline-none transition-all duration-300 placeholder:text-transparent focus:border-brand-500/60 focus:bg-canvas/80 focus:ring-4 focus:ring-brand-500/10';
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={id} rows={5} required value={value} onChange={onChange} placeholder={label} className={cn(base, 'resize-none')} />
      ) : (
        <input id={id} name={id} type={type} required value={value} onChange={onChange} placeholder={label} className={base} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-fg-subtle transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent"
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const now = useNow();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line/10 bg-canvas-2/80 p-6 xs:p-8 sm:rounded-[2.5rem] sm:p-12 lg:p-16">
            {/* Backdrop */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -left-1/4 -top-1/2 h-[140%] w-[80%] animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,rgba(249,115,22,0.18),rgba(244,63,94,0.14),rgba(251,191,36,0.12),rgba(249,115,22,0.18))] blur-3xl" />
              <div className="bg-grid absolute inset-0 opacity-70" />
              <div className="noise absolute inset-0 opacity-[0.04] mix-blend-overlay" />
            </div>

            <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="font-mono text-xs text-fg-subtle">07</span>
                  <span className="h-px w-10 bg-gradient-to-r from-brand-400 to-flare-400" />
                  <span className="eyebrow">Contact</span>
                </div>
                <h2 className="font-display text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.03em] text-fg xs:text-5xl sm:text-6xl xl:text-7xl">
                  Got a messy workflow?
                  <span className="text-gradient mt-1 block">Let&apos;s turn it into a tool.</span>
                </h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-fg-muted sm:text-lg">
                  I take rough requirements and ship working AI and full-stack tools, then stick around for the
                  follow-up. Remote-friendly, async-first, clear in writing.
                </p>

                <div className="mt-9">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fg-subtle">Email me</p>
                  <Magnetic strength={0.15} className="inline-block max-w-full">
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="group flex max-w-full items-center gap-3 rounded-2xl border border-line/10 bg-canvas/60 py-3 pl-5 pr-3 text-left transition-colors hover:border-brand-500/50"
                    >
                      <span className="truncate font-display text-lg font-semibold text-fg xs:text-xl sm:text-2xl">{profile.email}</span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 via-brand-400 to-flare-400 text-ink">
                        <AnimatePresence mode="wait" initial={false}>
                          {copied ? (
                            <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                              <Check className="h-4 w-4" />
                            </motion.span>
                          ) : (
                            <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                              <Copy className="h-4 w-4" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </button>
                  </Magnetic>
                  <p className="mt-2 h-4 text-xs text-emerald-600 dark:text-emerald-400" aria-live="polite">
                    {copied ? 'Copied to clipboard!' : ''}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[
                    { href: profile.github, label: 'GitHub', icon: Github },
                    { href: profile.resume, label: 'Résumé', icon: FileText },
                  ].map(({ href, label, icon: Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn-ghost group !px-5 !py-3">
                      <Icon className="h-4 w-4" />
                      {label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ))}
                </div>

                <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-fg-subtle">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" />
                  <span className="whitespace-nowrap">{profile.location}</span>
                  <span className="text-fg-subtle/60">·</span>
                  <span className="whitespace-nowrap font-mono" suppressHydrationWarning>
                    {now ? `${formatTime(now, profile.timezone)} local time` : ''}
                  </span>
                </p>
              </div>

              <form onSubmit={onSubmit} className="surface flex flex-col gap-4 rounded-3xl p-5 sm:p-7">
                <div>
                  <h3 className="font-display text-xl font-semibold text-fg sm:text-2xl">Send a message</h3>
                  <p className="mt-1 text-sm text-fg-subtle">Opens your email app with everything filled in.</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="name" label="Your name" value={form.name} onChange={onChange} />
                  <Field id="email" label="Email address" type="email" value={form.email} onChange={onChange} />
                </div>
                <Field id="message" label="What are you building?" value={form.message} onChange={onChange} textarea />
                <button type="submit" className="btn-primary group mt-1 w-full">
                  <span className="absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                  <span className="relative">{sent ? 'Opening your email app…' : 'Send message'}</span>
                  <Send className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
