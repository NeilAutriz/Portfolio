import { Lock } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Minimal browser chrome used to frame product mockups. */
export default function BrowserFrame({
  domain,
  children,
  className,
}: {
  domain: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-2xl border border-line/10 bg-canvas-2/90 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)] backdrop-blur-xl',
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-line/[0.06] bg-line/[0.02] px-3.5 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex min-w-0 items-center gap-1.5 truncate rounded-md bg-line/[0.05] px-3 py-1 font-mono text-[10px] text-fg-subtle">
          <Lock className="h-3 w-3 shrink-0" />
          <span className="truncate">{domain}</span>
        </div>
        <span className="hidden w-[42px] xs:block" />
      </div>
      <div className="p-3.5 sm:p-5">{children}</div>
    </div>
  );
}
