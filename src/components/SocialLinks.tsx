import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

const LINKS = [
  { label: 'GitHub', url: PROFILE.github },
  { label: 'LinkedIn', url: PROFILE.linkedin },
  { label: 'X', url: PROFILE.x },
];

export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 text-[13px] text-ink-2 ${className}`}>
      {LINKS.map(link => (
        <li key={link.label}>
          <a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-0.5 transition-colors hover:text-ink">{link.label}<ArrowUpRight size={12} aria-hidden="true" className="text-ink-3" /><span className="sr-only"> (opens in a new tab)</span></a>
        </li>
      ))}
    </ul>
  );
}
