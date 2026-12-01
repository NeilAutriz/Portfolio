import type { ReactNode } from 'react';
import Reveal from './Reveal';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={cn('mb-14 md:mb-20', centered && 'mx-auto max-w-3xl text-center', className)}>
      <Reveal>
        <div className={cn('mb-5 flex items-center gap-3', centered && 'justify-center')}>
          <span className="font-mono text-xs text-fg-subtle">{index}</span>
          <span className="h-px w-10 bg-gradient-to-r from-brand-400 to-flare-400" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              'mt-6 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg',
              centered && 'mx-auto'
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
