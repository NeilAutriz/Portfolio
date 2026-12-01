'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { navLinks, profile } from '@/lib/data';
import { useIntroDone } from '@/lib/intro';
import { cn, EASE } from '@/lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const ready = useIntroDone();

  // Background intensity on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section is in the middle of the viewport
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    const onTop = () => window.scrollY < 300 && setActive('');
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, []);

  // Lock scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -40, opacity: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: ready ? 0.5 : 0 }}
        className="fixed inset-x-0 top-3 z-[60] px-3 sm:top-4 sm:px-6"
      >
        <nav
          aria-label="Primary"
          className={cn(
            'mx-auto flex max-w-6xl items-center justify-between rounded-full border px-2.5 py-2 pl-3 transition-all duration-500',
            scrolled
              ? 'border-line/10 bg-canvas/70 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.35)] backdrop-blur-2xl'
              : 'border-line/[0.06] bg-line/[0.02] backdrop-blur-md'
          )}
        >
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Back to top">
            <span className="relative flex h-9 w-9 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-brand-500/40 blur-md transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60" />
              <Image src="/logo.png" alt="" width={36} height={36} className="relative rounded-full" priority />
            </span>
            <span className="hidden whitespace-nowrap font-display text-[15px] font-semibold tracking-tight text-fg xs:block md:hidden lg:block">
              {profile.name}
              <span className="text-brand-400">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={cn(
                      'relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      isActive ? 'text-fg' : 'text-fg-muted hover:text-fg'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full border border-line/10 bg-line/[0.07]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-fg-soft transition-colors hover:text-fg lg:inline-flex"
            >
              <FileText className="h-4 w-4" />
              Résumé
            </a>
            <a
              href="#contact"
              className="group relative hidden overflow-hidden rounded-full bg-fg px-4 py-2 text-sm font-semibold text-canvas hover:text-ink transition-transform duration-300 hover:scale-[1.03] sm:inline-flex sm:items-center sm:gap-1"
            >
              <span className="relative z-10">Let&apos;s talk</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="absolute inset-0 bg-gradient-to-r from-gold-300 via-brand-400 to-flare-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line/10 bg-line/5 text-fg md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] flex flex-col bg-canvas/95 backdrop-blur-2xl md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
            <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-500/20 blur-[100px]" />
            <div className="relative flex items-center justify-between px-6 pt-6">
              <span className="eyebrow">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line/10 bg-line/5 text-fg"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="relative mt-10 flex flex-1 flex-col gap-2 px-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: EASE }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-line/[0.06] py-4"
                  >
                    <span className="font-mono text-xs text-fg-subtle">0{i + 1}</span>
                    <span className="font-display text-4xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
                      {link.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="relative grid grid-cols-2 gap-3 p-6"
            >
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-line/10 bg-line/5 py-4 text-sm font-medium text-fg"
              >
                <FileText className="h-4 w-4" /> Résumé
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-fg py-4 text-sm font-semibold text-canvas"
              >
                Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
