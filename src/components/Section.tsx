import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Link from './Link';

/** A titled block in the home page's reading column. */
export function Section({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-12 sm:pt-14">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 id={`${id}-title`} className="section-title">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

interface EntryProps {
  title: string;
  /** Quieter words after the title. */
  aside?: string;
  date: string;
  detail?: string;
  /** A small mark in front of the title. */
  icon?: ReactNode;
  to?: string;
  href?: string;
}

/** One line of a career: used for jobs, papers, and education alike. */
export function Entry({ title, aside, date, detail, icon, to, href }: EntryProps) {
  return (
    <li className={icon ? 'grid grid-cols-[24px_minmax(0,1fr)] gap-x-3' : ''}>
      {icon && <span className="flex size-6 items-center justify-center overflow-hidden rounded-md" aria-hidden="true">{icon}</span>}
      <div className="min-w-0">
        <div className="flex flex-col text-sm leading-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <h3 className="mr-2.5 inline font-medium">
              {to && <Link to={to} className="quiet-link">{title}</Link>}
              {href && <a href={href} target="_blank" rel="noopener noreferrer" className="quiet-link">{title}<ArrowUpRight size={12} aria-hidden="true" className="ml-0.5 inline align-[-0.1em] text-ink-3" /><span className="sr-only"> (opens in a new tab)</span></a>}
              {!to && !href && title}
            </h3>
            {aside && <p className="inline text-ink-2">{aside}</p>}
          </div>
          <p className="shrink-0 whitespace-nowrap text-xs leading-5 text-ink-3 tabular-nums">{date}</p>
        </div>
        {detail && <p className="mt-1 text-pretty text-sm leading-[1.7] text-ink-2 sm:mt-0.5">{detail}</p>}
      </div>
    </li>
  );
}
