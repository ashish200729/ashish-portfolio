import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { HIRE_MAILTO, PROFILE } from '../data/profile';
import { Section } from './Section';

function CopyEmail() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  useEffect(() => {
    if (state === 'idle') return;
    const timer = window.setTimeout(() => setState('idle'), 2000);
    return () => window.clearTimeout(timer);
  }, [state]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setState('copied');
    } catch {
      setState('failed');
    }
  };
  return (
    <button type="button" onClick={() => void copy()} className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-xs text-ink-2 transition-colors hover:bg-canvas-raised hover:text-ink">
      <span className="relative size-3.5" aria-hidden="true">
        <Copy size={14} className={`swap ${state === 'copied' ? 'swap-out' : ''}`} />
        <Check size={14} className={`swap ${state === 'copied' ? '' : 'swap-out'}`} />
      </span>
      <span aria-live="polite">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Couldn’t copy' : 'Copy'}<span className="sr-only">{state === 'idle' ? ' email address' : ''}</span></span>
    </button>
  );
}

export default function ContactSection() {
  return (
    <Section id="hire" title="Contact">
      <p className="text-pretty text-sm leading-[1.85] text-ink-2">Hiring an early engineer, or building something in this space? Email is the best way to reach me.</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-2">
        <a href={HIRE_MAILTO} className="text-link inline-flex min-h-10 items-center text-sm font-medium">{PROFILE.email}</a>
        <CopyEmail />
      </div>
    </Section>
  );
}
