import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from '../components/Link';
import Metrics from '../components/Metrics';
import ProjectMark from '../components/ProjectMark';
import ProjectVideo from '../components/ProjectVideo';
import type { Project } from '../data/projects';
import { getResearchNote } from '../data/research';
import { PROJECT_MEDIA } from '../lib/transition';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-sm font-medium leading-6 text-ink">{title}</h2>
      {children}
    </section>
  );
}

/** Connected pieces of one system, drawn as a single line of nodes. */
function Parts({ parts }: { parts: NonNullable<Project['parts']> }) {
  return (
    <ol>
      {parts.map((part, index) => (
        <li key={part.name} className="relative pb-6 pl-6 last:pb-0">
          {index < parts.length - 1 && <span className="absolute bottom-0 left-[4px] top-3 w-px bg-edge" aria-hidden="true" />}
          <span className="absolute left-0 top-2 size-[9px] rounded-full border-2 border-accent bg-canvas" aria-hidden="true" />
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h3 className="text-sm font-medium leading-6">
              {part.url
                ? <a href={part.url} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1">{part.name}<ArrowUpRight size={12} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                : part.name}
            </h3>
            {part.note && <p className="text-xs leading-5 text-ink-3">{part.note}</p>}
          </div>
          <p className="mt-0.5 text-sm leading-[1.75] text-ink-2">{part.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export default function ProjectPage({ project }: { project: Project }) {
  const research = project.researchSlug ? getResearchNote(project.researchSlug) : undefined;
  return (
    <article className="reading-column pt-10 sm:pt-12">
      <Link to="/projects" className="text-link inline-flex min-h-10 items-center gap-1.5 text-xs no-underline"><ArrowLeft size={13} aria-hidden="true" />All projects</Link>

      <header className="mt-4">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-canvas-raised text-ink">
          <ProjectMark project={project} size={40} />
        </div>
        <h1 className="mt-5 text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-[28px]">{project.name}</h1>
        <p className="mt-2 text-balance text-[15px] leading-7 text-ink-2">{project.summary}</p>
        <p className="mt-3 text-xs leading-5 text-ink-3">{[project.role, project.period, project.status].join(' · ')}</p>
        {(research || project.links.length > 0) && (
          <ul className="mt-3 flex flex-wrap gap-x-5">
            {research && (
              <li>
                <Link to={`/research/${research.slug}`} className="text-link inline-flex min-h-10 items-center gap-1.5 text-sm">
                  {research.kind === 'working-paper' ? 'Read the working paper' : 'Read the article'}<ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            )}
            {project.links.map(link => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-10 items-center gap-1.5 text-sm">
                  {link.label}<ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {project.metrics && <Metrics items={project.metrics} className="mt-6" />}

      {project.shot && (
        <figure className="mt-7">
          <img src={project.shot.src} alt={project.shot.alt} width={project.shot.width} height={project.shot.height} style={{ viewTransitionName: PROJECT_MEDIA }} className="h-auto w-full rounded-2xl border border-edge-subtle" />
          <figcaption className="mt-2 text-xs leading-5 text-ink-3">{project.shot.caption}</figcaption>
        </figure>
      )}

      {research?.cover && (
        <Link to={`/research/${research.slug}`} className="mt-7 block overflow-hidden rounded-xl" aria-label={`Read ${research.title}`}>
          <img src={research.cover.src} alt={research.cover.alt} width={2172} height={724} className="w-full" />
        </Link>
      )}

      {project.video && <div className="mt-7" style={{ viewTransitionName: PROJECT_MEDIA }}><ProjectVideo video={project.video} /></div>}

      <p className="mt-7 text-[15px] leading-[1.8] text-ink">{project.overview}</p>

      <Section title="What I built">
        <p className="text-sm leading-[1.85] text-ink-2">{project.built}</p>
      </Section>

      {project.foundation && (
        <Section title="What it builds on">
          <p className="text-sm leading-[1.85] text-ink-2">{project.foundation}</p>
        </Section>
      )}

      {project.parts && <Section title="How it fits together"><Parts parts={project.parts} /></Section>}

      {project.decisions && (
        <Section title="Engineering decisions">
          <dl className="divide-y divide-edge-subtle border-y border-edge-subtle">
            {project.decisions.map(decision => (
              <div key={decision.title} className="py-4">
                <dt className="text-sm font-medium leading-6">{decision.title}</dt>
                <dd className="mt-1 text-sm leading-[1.75] text-ink-2">{decision.text}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {project.limits && (
        <Section title="Limits and status">
          <p className="text-sm leading-[1.85] text-ink-2">{project.limits}</p>
        </Section>
      )}

      <p className="mt-10 text-xs leading-5 text-ink-3">{project.stack.join(' · ')}</p>
    </article>
  );
}
