import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type MarqueeProps = {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  /** Gap between items (applied inside each track so the loop is seamless). */
  gapClassName?: string;
};

/** Infinite horizontal ticker: renders the track twice and slides it by exactly one copy. */
export default function Marquee({
  children,
  duration = 40,
  reverse = false,
  pauseOnHover = true,
  className,
  gapClassName = 'gap-4 pr-4',
}: MarqueeProps) {
  return (
    <div
      className={cn('mask-fade-x flex overflow-hidden', pauseOnHover && 'pause-on-hover', className)}
      style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
    >
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className={cn('flex min-w-max shrink-0 animate-marquee items-center', gapClassName)}
          style={reverse ? { animationDirection: 'reverse' } : undefined}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
