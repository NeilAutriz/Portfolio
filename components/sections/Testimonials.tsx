import { Quote, Star } from 'lucide-react';
import Image from 'next/image';
import Marquee from '@/components/ui/Marquee';
import SectionHeading from '@/components/ui/SectionHeading';
import { testimonials } from '@/lib/data';

type Testimonial = (typeof testimonials)[number];

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="surface relative w-[290px] shrink-0 rounded-3xl p-6 xs:w-[330px] sm:w-[380px] sm:p-7">
      <Quote aria-hidden className="absolute right-6 top-6 h-8 w-8 text-brand-500/20" />
      <div className="flex gap-0.5" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
        ))}
      </div>
      <blockquote className="mt-4 whitespace-normal text-[15px] leading-relaxed text-fg-soft">“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line/[0.07] pt-5">
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-500/30">
          <Image src={t.image} alt="" fill sizes="40px" className="object-cover" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-fg">{t.name}</span>
          <span className="block truncate text-xs text-fg-subtle">
            {t.position} · {t.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const rowA = [...testimonials.slice(0, half), ...testimonials.slice(half)];
  const rowB = [...testimonials.slice(half), ...testimonials.slice(0, half)];

  return (
    <section id="testimonials" className="relative overflow-hidden py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="06"
          eyebrow="Kind words"
          align="center"
          title={
            <>
              People I&apos;ve <span className="text-gradient">built with.</span>
            </>
          }
        />
      </div>
      <div className="space-y-4 sm:space-y-5">
        <Marquee duration={60} gapClassName="gap-4 pr-4 sm:gap-5 sm:pr-5">
          {rowA.map((t) => (
            <Card key={t.name} t={t} />
          ))}
        </Marquee>
        <Marquee duration={70} reverse gapClassName="gap-4 pr-4 sm:gap-5 sm:pr-5">
          {rowB.map((t) => (
            <Card key={t.name} t={t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
