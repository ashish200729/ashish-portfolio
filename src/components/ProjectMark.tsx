import type { ReactNode } from 'react';
import { AppWindow, AudioLines, Cloud, Compass, Gauge, GitBranch, ScanLine, Server, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import type { Project } from '../data/projects';

/** Hand-drawn glyphs on a 48-unit grid. They inherit the text color, so they follow the theme. */
const GLYPHS: Record<string, ReactNode> = {
  stratum: <path fill="currentColor" stroke="none" d="M2 13 24 3l22 10-22 10zM2 24l7-3.3L24 27.5l15-6.8 7 3.3-22 10zM2 35l7-3.3L24 38.5l15-6.8 7 3.3-22 10z" />,
  mandatepay: <path d="M12 36V12l12 12 12-12v24" />,
  agentui: (
    <g transform="scale(.046875)" strokeWidth="144">
      <path d="M512 152H372C250.5 152 152 250.5 152 372V652C152 773.5 250.5 872 372 872H588" />
      <path d="M872 588V372C872 250.5 773.5 152 652 152H512" />
      <rect x="698" y="698" width="174" height="174" rx="56" fill="currentColor" stroke="none" />
    </g>
  ),
  'computer-mcp': <path d="M14 8v28l7-6.5L26 40l5-2.5L26 27h9.5z" />,
  // Two bars on a time axis: an earlier value that ended, and the one that replaced it.
  hitherto: (
    <>
      <path d="M8 13h15" strokeWidth="7" strokeOpacity=".35" />
      <path d="M25 27h15" strokeWidth="7" />
      <path d="M8 40h32" strokeOpacity=".4" />
    </>
  ),
  // MusterBot's own pixel robot (apps/site/public/favicon.svg) in its brand colors, on its 12-unit grid.
  musterbot: (
    <g transform="translate(1 1) scale(3.8333)" stroke="none" shapeRendering="crispEdges">
      <path d="M5 0h2v2H5zM2 2h8v1H2zM1 3h10v1H1zM0 4h12v2H0zM1 6h10v2H1zM2 8h8v1H2zM3 9h2v2H3zM7 9h2v2H7z" fill="#ea7f2c" />
      <path d="M3 4h2v2H3zM7 4h2v2H7z" fill="#fff" />
    </g>
  ),
  // Ventmark's own mark (packages/ui/src/lib/brand-mark.ts), a filled shape scaled onto the grid.
  ventmark: (
    <g transform="translate(.96 .96) scale(.72)" fill="currentColor" stroke="none">
      <path d="M9 36C9 21 21 9 36 9H52L41 20H36C27 20 20 27 20 36V41L9 52Z" />
      <path d="M55 28C55 43 43 55 28 55H12L23 44H28C37 44 44 37 44 28V23L55 12Z" />
    </g>
  ),
  // OpenWarp's own mark (src/components/brand.tsx): three warp threads crossing one weft, scaled from its 24-unit grid.
  openwarp: (
    <g transform="scale(2)" strokeWidth="2.6" strokeLinecap="butt" strokeLinejoin="miter">
      <path d="M5 2v7.2M5 14.8V22M12 2v20M19 2v7.2M19 14.8V22M2 12h7.2M14.8 12H22" />
    </g>
  ),
};

const ICONS: Record<string, LucideIcon> = {
  runner: Server,
  cloud: Cloud,
  bench: Gauge,
  openrunable: AppWindow,
  voice: AudioLines,
  shield: ShieldCheck,
  capture: ScanLine,
  browser: Compass,
  syncspace: Users,
  git: GitBranch,
};

interface ProjectMarkProps {
  project: Pick<Project, 'mark' | 'image' | 'imageClass'>;
  /** Width and height of the box the mark sits in, in pixels. */
  size: number;
  className?: string;
}

export default function ProjectMark({ project, size, className = '' }: ProjectMarkProps) {
  if (project.image) {
    return <img src={project.image} alt="" width={size} height={size} className={`object-contain ${project.imageClass ?? ''} ${className}`} loading="lazy" />;
  }

  // Line glyphs sit slightly inside the box so they match the optical weight of the logos.
  const glyphSize = Math.round(size * 0.78);
  const glyph = project.mark ? GLYPHS[project.mark] : undefined;
  if (glyph) {
    return (
      <svg viewBox="0 0 48 48" width={glyphSize} height={glyphSize} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        {glyph}
      </svg>
    );
  }

  const Icon = (project.mark && ICONS[project.mark]) || Server;
  return <Icon size={glyphSize} strokeWidth={1.5} aria-hidden="true" className={className} />;
}
