import { ArrowRight, Briefcase } from 'lucide-react';
import { EDUCATION, EXPERIENCE, type ExperienceItem } from '../data/experience';
import { listResearchNotes } from '../data/research';
import Link from './Link';
import { Entry, Section } from './Section';

const listClass = 'space-y-6';

function CompanyLogo({ item }: { item: ExperienceItem }) {
  if (!item.logo) return <Briefcase size={18} strokeWidth={1.6} className="text-ink-2" />;
  return <img src={item.logo} alt="" width="24" height="24" loading="lazy" className={`size-6 bg-white object-contain ${item.logoClass ?? ''}`} />;
}

export default function RecordSection() {
  const notes = listResearchNotes().slice(0, 3);
  return (
    <>
      <Section id="experience" title="Experience">
        <ul className={listClass}>
          {EXPERIENCE.map(item => <Entry key={item.id} icon={<CompanyLogo item={item} />} title={item.company} aside={item.role} date={item.period} detail={item.summary} to={item.to} href={item.website} />)}
        </ul>
      </Section>
      {notes.length > 0 && (
        <Section id="research" title="Research & writing" action={<Link to="/research" className="text-link inline-flex min-h-6 items-center gap-1.5 text-xs">All research<ArrowRight size={13} aria-hidden="true" /></Link>}>
          <ul className={listClass}>
            {notes.map(note => <Entry key={note.slug} title={note.title} date={note.date} detail={note.result} to={`/research/${note.slug}`} />)}
          </ul>
        </Section>
      )}
      <Section id="education" title="Education">
        <ul className="space-y-4">
          {EDUCATION.map(item => <Entry key={item.id} title={item.title} date={item.period} detail={item.detail} />)}
        </ul>
      </Section>
    </>
  );
}
