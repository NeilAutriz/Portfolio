import { ArrowUpRight, Github } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { profile, projects, type Project } from '@/lib/data';
import { cn } from '@/lib/utils';
import AIBrainVisual from './AIBrainVisual';
import IskolarshipVisual from './IskolarshipVisual';
import KalingaVisual from './KalingaVisual';
import PunchListVisual from './PunchListVisual';

function Visual({ project }: { project: Project }) {
  switch (project.id) {
    case 'ai-brain':
      return <AIBrainVisual stats={project.stats} domain={project.domain} />;
    case 'punch-list':
      return <PunchListVisual stats={project.stats} domain={project.domain} />;
    case 'iskolarship':
      return <IskolarshipVisual stats={project.stats} domain={project.domain} />;
    case 'kalinga-link':
      return <KalingaVisual />;
  }
}

function ProjectCase({ project, index, total }: { project: Project; index: number; total: number }) {
  const reversed = index % 2 === 1;

  return (
    <Reveal>
      <SpotlightCard className="rounded-[1.75rem] sm:rounded-[2rem]">
        <article className="grid grid-cols-1 lg:grid-cols-2">
          {/* Copy */}
          <div className="flex flex-col p-6 xs:p-8 sm:p-10 xl:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-fg-subtle">
                <span className="text-accent">0{index + 1}</span> / 0{total}
              </span>
              <span className="chip">{project.category}</span>
            </div>

            <h3 className="mt-6 font-display text-[2.4rem] font-semibold leading-none tracking-tight text-fg sm:text-5xl xl:text-6xl">
              {project.name}
            </h3>
            <p className="text-gradient-static mt-3 text-base font-medium sm:text-lg">{project.tagline}</p>
            <p className="mt-5 text-[15px] leading-relaxed text-fg-muted sm:text-base">{project.description}</p>

            <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <div key={h.title} className="relative pl-4">
                  <span aria-hidden className="absolute left-0 top-1 h-4 w-[3px] rounded-full bg-gradient-to-b from-brand-400 to-flare-500" />
                  <dt className="text-sm font-semibold text-fg">{h.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-fg-muted">{h.text}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-4 pt-10">
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary group">
                <span className="relative">Visit live site</span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span className="font-mono text-xs text-fg-subtle">{project.domain}</span>
            </div>
          </div>

          {/* Visual */}
          <div
            className={cn(
              'relative flex min-h-[380px] items-center justify-center overflow-hidden border-t border-line/[0.06] p-4 xs:p-6 sm:p-10',
              reversed ? 'lg:order-first lg:border-r lg:border-t-0' : 'lg:border-l lg:border-t-0'
            )}
          >
            <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-brand-500/[0.09] via-transparent to-flare-500/[0.09]" />
            <div aria-hidden className="bg-dots absolute inset-0 opacity-80" />
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.22),transparent_65%)] transition-transform duration-700 group-hover:scale-125"
            />
            <div className="relative flex w-full justify-center transition-transform duration-700 ease-out group-hover:-translate-y-1">
              <Visual project={project} />
            </div>
          </div>
        </article>
      </SpotlightCard>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Selected work"
          title={
            <>
              Products I&apos;ve <span className="text-gradient">built & shipped.</span>
            </>
          }
          description="AI assistants, computer vision, community platforms and machine learning. Four live products, each one started as a rough requirement."
        />

        <div className="space-y-6 sm:space-y-8">
          {projects.map((p, i) => (
            <ProjectCase key={p.id} project={p} index={i} total={projects.length} />
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost group">
            <Github className="h-4 w-4" />
            More on GitHub
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
