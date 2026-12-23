import { lazy, Suspense } from 'react';
import { Section } from './Section';

const GitHubGraph = lazy(() => import('./GitHubGraph'));

export default function AboutSection() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-pretty text-sm leading-[1.85] text-ink-2">
        <p>I care about what sits under the chat box: where an agent runs, what it’s allowed to touch, and what happens when it crashes halfway through.</p>
        <p>I take most of my projects from first sketch to release myself: the interface, the backend, the deployment, and the launch. I work mainly in TypeScript, Rust, Go, and Python.</p>
      </div>
      <div className="mt-7">
        <Suspense fallback={<div className="github-placeholder" />}><GitHubGraph /></Suspense>
      </div>
    </Section>
  );
}
