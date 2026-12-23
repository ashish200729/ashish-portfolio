import { HIRE_MAILTO, PROFILE } from '../data/profile';
import Link from './Link';
import SocialLinks from './SocialLinks';

export default function HeroSection() {
  return (
    <section aria-labelledby="intro-title" className="reading-column enter pt-9 sm:pt-11">
      <h1 id="intro-title" className="text-balance text-xl font-medium leading-[1.4] tracking-[-0.025em] sm:text-[22px]">
        Hi, I’m Ashish. I build AI agents and the infrastructure they run on.
      </h1>
      <div className="mt-5 space-y-4 text-pretty text-[15px] [&_a]:py-1 leading-[1.8] text-ink-2">
        <p>
          I’m an <mark>AI engineer</mark> and <mark>full-stack developer</mark> in Ahmedabad, India. At <a href="https://www.hooman.digital/" target="_blank" rel="noopener noreferrer" className="text-link">Hooman Digital<span className="sr-only"> (opens in a new tab)</span></a> I work on Lori, a desktop workspace for running coding agents.
        </p>
        <p>
          On my own, I made <Link to="/projects/orbit-editor" className="text-link">Orbit Editor</Link>, an open-source AI code editor with 2,000+ downloads, <Link to="/projects/musterbot" className="text-link">MusterBot</Link>, a desktop app that runs a team of agents, and <Link to="/projects/ventmark" className="text-link">Ventmark</Link>, a directory of 130+ startups.
        </p>
        <p>
          I’m looking for a full-time founding or early engineering role. <a href={HIRE_MAILTO} className="text-link">Email me</a> or read <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="text-link">my résumé<span className="sr-only"> (PDF, opens in a new tab)</span></a>.
        </p>
      </div>
      <SocialLinks className="mt-4" />
    </section>
  );
}
