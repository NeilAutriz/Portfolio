import Counter from '@/components/ui/Counter';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { impactStats } from '@/lib/data';

export default function Impact() {
  return (
    <section id="impact" className="relative py-24 sm:py-32">
      <div aria-hidden className="bg-dots mask-fade-b absolute inset-0 opacity-70" />
      <div className="container relative">
        <SectionHeading
          index="02"
          eyebrow="Impact"
          title={
            <>
              Outcomes, <span className="text-gradient">in numbers.</span>
            </>
          }
          description="Results from the systems I’ve led and built, from global plant operations at P&G to AI tools for a real estate team."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {impactStats.map((s, i) => (
            <Reveal key={s.label} delay={(i % 4) * 0.06} className="h-full">
              <SpotlightCard className="flex h-full flex-col p-4 xs:p-5 sm:p-7">
                <span className="w-fit rounded-full border border-line/10 bg-line/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-fg-subtle">
                  {s.source}
                </span>
                <p className="text-gradient mt-5 whitespace-nowrap font-display text-[clamp(1.5rem,6.4vw,2.6rem)] font-semibold leading-none tracking-tight sm:mt-8 lg:text-[clamp(2rem,3.3vw,3.4rem)]">
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                </p>
                <p className="mt-3 text-sm font-semibold leading-snug text-fg sm:text-base">{s.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-fg-subtle sm:text-sm">{s.detail}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
