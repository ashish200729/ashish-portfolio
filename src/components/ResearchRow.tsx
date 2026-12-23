import { ArrowRight } from 'lucide-react';
import Link from './Link';
import type { ResearchNote } from '../data/research';

export default function ResearchRow({ note }: { note: ResearchNote }) {
  return (
    <li>
      <Link
        to={`/research/${note.slug}`}
        className="group block rounded-sm py-5"
      >
        <h2 className="text-balance text-[15px] font-medium leading-6 tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">{note.title}</h2>
        <p className="mt-1.5 text-sm leading-6 text-ink">{note.result}</p>
        <p className="mt-1 max-w-[54ch] text-sm leading-6 text-ink-2">{note.summary}</p>
        <span className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs leading-5">
          <span className="text-ink-3">
            <span className="font-medium text-ink-2">{note.kind === 'working-paper' ? 'Working paper' : 'Article'}</span>
            {' · '}{note.date}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors group-hover:text-accent" aria-hidden="true">
            {note.kind === 'working-paper' ? 'Read paper' : 'Read article'}
            <ArrowRight size={14} className="transition-transform motion-safe:group-hover:translate-x-0.5" />
          </span>
        </span>
      </Link>
    </li>
  );
}
