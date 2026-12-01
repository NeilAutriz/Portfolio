'use client';

import { Moon, Sun } from 'lucide-react';
import type { MouseEvent } from 'react';
import { cn } from '@/lib/utils';


export default function ThemeToggle({ className }: { className?: string }) {
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    const apply = () => {
      root.classList.toggle('dark', next === 'dark');
      root.style.colorScheme = next;
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* storage unavailable; theme still applies for this visit */
      }
    };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduce) {
      apply();
      return;
    }

    // Circular reveal from the button (or its centre when triggered by keyboard)
    let { clientX: x, clientY: y } = e;
    if (x === 0 && y === 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      })
      .catch(() => undefined);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className={cn(
        'relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-line/10 bg-line/[0.04] text-fg-soft transition-colors duration-300 hover:border-brand-500/40 hover:text-accent',
        className
      )}
    >
      <Sun className="h-[18px] w-[18px] rotate-0 scale-100 transition-transform duration-500 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-transform duration-500 dark:rotate-0 dark:scale-100" />
    </button>
  );
}
