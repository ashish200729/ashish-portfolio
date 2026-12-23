import { VISITOR_BASELINE } from '../data/site';
import type { VisitorState } from '../hooks/useVisitorCount';

const format = (value: number) => value.toLocaleString('en-IN');

function ordinal(value: number) {
  const lastTwo = value % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return `${format(value)}th`;
  return `${format(value)}${({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[value % 10] ?? 'th'}`;
}

export default function VisitorCount({ visitors }: { visitors: VisitorState }) {
  const total = VISITOR_BASELINE + (visitors.count ?? 0);
  const place = visitors.position === null ? null : VISITOR_BASELINE + visitors.position;

  let message = <>{format(total)} people have visited this site.</>;
  if (place !== null && visitors.isNew) {
    message = <>Congratulations, you are the <span className="font-medium text-ink-2">{ordinal(place)}</span> visitor of this site.</>;
  } else if (place !== null) {
    message = <>Welcome back. You were the <span className="font-medium text-ink-2">{ordinal(place)}</span> visitor of this site.</>;
  }

  return <p aria-live="polite">{message}</p>;
}
