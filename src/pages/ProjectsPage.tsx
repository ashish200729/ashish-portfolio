import { ArrowLeft } from 'lucide-react';
import Link from '../components/Link';
import ProjectMark from '../components/ProjectMark';
import { EARLIER_PROJECTS, FLAGSHIP_PROJECTS, SELECTED_PROJECTS, type Project } from '../data/projects';

function MainRow({ project }: { project: Project }) {
  return (
    <li>
      <Link to={`/projects/${project.slug}`} className="group grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 py-5">
        <span className="flex size-11 items-center justify-center rounded-xl bg-canvas-raised text-ink transition-colors group-hover:bg-accent-bg" aria-hidden="true">
          <ProjectMark project={project} size={28} />
        </span>
        <span className="min-w-0">
          <span className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span className="text-[15px] font-medium leading-6 tracking-[-0.015em] transition-colors group-hover:text-accent">{project.name}</span>
            <span className="text-xs leading-5 text-ink-3">{project.status}</span>
          </span>
          <span className="mt-0.5 block text-sm leading-6 text-ink">{project.summary}</span>
          <span className="mt-1 block text-[13px] leading-[1.65] text-ink-2">{project.result}</span>
        </span>
      </Link>
    </li>
  );
}

function SelectedRow({ project }: { project: Project }) {
  return (
    <li>
      <Link to={`/projects/${project.slug}`} className="group grid min-h-14 grid-cols-[24px_minmax(0,1fr)] items-start gap-x-3 rounded-md py-2">
        <span className="mt-0.5 flex size-6 items-center justify-center text-ink" aria-hidden="true">
          <ProjectMark project={project} size={24} className="rounded-md" />
        </span>
        <span className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <span className="min-w-0">
            <span className="block text-sm font-medium leading-6 transition-colors group-hover:text-accent">{project.name}</span>
            <span className="block text-sm leading-6 text-ink-2">{project.summary}</span>
          </span>
          <span className="shrink-0 whitespace-nowrap text-xs leading-5 text-ink-3">{project.status}</span>
        </span>
      </Link>
    </li>
  );
}

function EarlierRow({ project }: { project: Project }) {
  return (
    <li>
      <Link to={`/projects/${project.slug}`} className="group flex min-h-9 items-center justify-between gap-4 text-sm leading-6">
        <span className="text-ink-2 transition-colors group-hover:text-accent">{project.name}</span>
        <span className="shrink-0 text-xs text-ink-3">{project.status} · <span className="tabular-nums">{project.year}</span></span>
      </Link>
    </li>
  );
}

export default function ProjectsPage() {
  return (
    <div className="reading-column pt-10 sm:pt-12">
      <Link to="/" className="text-link inline-flex min-h-10 items-center gap-1.5 text-xs no-underline"><ArrowLeft size={13} aria-hidden="true" />Home</Link>
      <h1 className="mt-4 text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-[28px]">Projects</h1>
      <p className="mt-3 text-[15px] leading-7 text-ink-2">Start with the first three. Each page says what I built, what it builds on, and why it works the way it does.</p>

      <h2 id="main-title" className="sr-only">Main projects</h2>
      <ul aria-labelledby="main-title" className="mt-7 divide-y divide-edge-subtle border-y border-edge-subtle">
        {FLAGSHIP_PROJECTS.map(project => <MainRow key={project.slug} project={project} />)}
      </ul>

      <h2 id="selected-title" className="mb-2 mt-12 text-xs font-medium text-ink-2">Other selected work</h2>
      <ul aria-labelledby="selected-title" className="space-y-1">
        {SELECTED_PROJECTS.map(project => <SelectedRow key={project.slug} project={project} />)}
      </ul>

      <h2 id="earlier-title" className="mb-2 mt-12 text-xs font-medium text-ink-2">Earlier and retired</h2>
      <ul aria-labelledby="earlier-title">
        {EARLIER_PROJECTS.map(project => <EarlierRow key={project.slug} project={project} />)}
      </ul>
    </div>
  );
}
