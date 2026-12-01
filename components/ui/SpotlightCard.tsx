'use client';

import { useRef, type ReactNode, type MouseEvent } from 'react';
import { cn } from '@/lib/utils';

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  /** Colour of the soft glow that follows the cursor. */
  glow?: string;
};

/**
 * Glass card with a cursor-following radial glow on its surface and a brighter
 * highlight traced along its border.
 */
export default function SpotlightCard({
  children,
  className,
  glow = 'rgba(251, 146, 60, 0.14)',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-line/[0.08] bg-gradient-to-b from-line/[0.05] to-line/[0.015] shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset] transition-colors duration-500 hover:border-line/[0.14]',
        className
      )}
    >
      {/* Surface glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(520px circle at var(--x, 50%) var(--y, 50%), ${glow}, transparent 42%)`,
        }}
      />
      {/* Border highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          padding: 1,
          background:
            'radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), rgba(253, 186, 116, 0.55), rgba(251, 113, 133, 0.25) 40%, transparent 70%)',
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
