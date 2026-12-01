import Marquee from '@/components/ui/Marquee';
import { workedWith } from '@/lib/data';

export default function TrustMarquee() {
  return (
    <section aria-label="Organisations I've built for" className="relative border-y border-line/[0.07] bg-canvas-2/40 py-8 backdrop-blur-sm sm:py-10">
      <p className="mb-6 px-4 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-fg-subtle sm:text-[11px]">
        Built for teams in the US · Australia · Philippines
      </p>
      <Marquee duration={38} gapClassName="gap-8 pr-8 sm:gap-12 sm:pr-12">
        {workedWith.map((name) => (
          <span key={name} className="flex items-center gap-8 sm:gap-12">
            <span className="whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-fg/70 transition-colors duration-300 hover:text-fg sm:text-3xl md:text-4xl">
              {name}
            </span>
            <span aria-hidden className="text-gradient-static text-xl sm:text-2xl">
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
