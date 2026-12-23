import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { FLAGSHIP_PROJECTS, PROJECTS, type Project } from '../data/projects';
import { PROJECT_MEDIA } from '../lib/transition';
import Link from './Link';

function Highlight({ project }: { project: Project }) {
  const image = useRef<HTMLDivElement>(null);
  const { cover } = project;
  if (!cover) return null;

  // Only the opened tile may carry the shared name; two would cancel the transition.
  const claim = () => {
    document.querySelectorAll<HTMLElement>('[data-tile]').forEach(element => { element.style.viewTransitionName = ''; });
    if (image.current) image.current.style.viewTransitionName = PROJECT_MEDIA;
  };

  return (
    <li className="min-w-0">
      <Link to={`/projects/${project.slug}`} onClick={claim} className="group block rounded-2xl">
        <div ref={image} data-tile className="relative overflow-hidden rounded-2xl bg-canvas-raised after:absolute after:inset-0 after:rounded-2xl after:border after:border-ink/10">
          <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} decoding="async" className="tile-image aspect-[16/10] w-full object-cover" />
        </div>
        <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-3 text-sm leading-6">
          <h3 className="font-medium tracking-[-0.015em] transition-colors group-hover:text-accent">{project.name}</h3>
          <p className="text-xs text-ink-3 tabular-nums">{project.stat}</p>
        </div>
        <p className="mt-0.5 text-pretty text-sm leading-6 text-ink-2">{project.summary}</p>
      </Link>
    </li>
  );
}

export default function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="showcase-column enter pt-12 sm:pt-14" style={{ animationDelay: '80ms' }}>
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h2 id="work-title" className="font-handwriting text-[38px] leading-none tracking-[-0.02em]">Highlights</h2>
        <Link to="/projects" className="text-link inline-flex min-h-10 items-center gap-1.5 text-xs">All {PROJECTS.length} projects<ArrowRight size={13} aria-hidden="true" /></Link>
      </div>
      <ul className="grid gap-x-6 gap-y-9 md:grid-cols-3">
        {FLAGSHIP_PROJECTS.map(project => <Highlight key={project.slug} project={project} />)}
      </ul>
    </section>
  );
}
