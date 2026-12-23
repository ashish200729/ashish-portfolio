export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  /** What he owned and what came of it, in one or two short sentences. Omit it rather than pad it. */
  summary?: string;
  /** External company site. */
  website?: string;
  /** Internal page, used when the detail lives on a project page. */
  to?: string;
  /** A square logo in `public/assets`. Without one, a briefcase is shown. */
  logo?: string;
  logoClass?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'hooman-digital',
    logo: '/assets/hooman-digital-logo.png',
    company: 'Hooman Digital',
    role: 'AI/ML Intern',
    period: 'Jun 2026 – Present',
    summary: 'I work on Lori, a desktop workspace for running coding agents. I shipped its website and contribute to the Tauri and Rust backend.',
    website: 'https://www.hooman.digital/',
  },
  {
    id: 'orbit-editor',
    logo: '/assets/orbit-logo.png',
    company: 'Orbit Editor',
    role: 'Creator & lead engineer',
    period: 'Jan 2026 – Present',
    summary: 'I own the editor, its agents, and the self-hosted runner, from architecture to signed releases.',
    to: '/projects/orbit-editor',
  },
  {
    id: 'milkey-ai',
    logo: '/assets/milkey-icon.png',
    company: 'Milkey AI',
    role: 'Creator & engineer',
    period: '2025 – 2026',
    summary: 'I built a hosted MCP server in Go that gave coding agents the right skill at runtime.',
    to: '/projects/milkey-ai',
  },
  {
    id: 'contract',
    company: 'Contract work',
    role: 'Full-stack developer',
    period: '2025',
    summary: 'I turned an open-source AI app builder into a paid product, with accounts, subscriptions, and credit tracking.',
    to: '/projects/bolt-web-client',
  },
  {
    id: 'infolabz',
    logo: '/assets/infolabz-logo.png',
    logoClass: 'brightness-125 contrast-125 saturate-150',
    company: 'InfoLabz',
    role: 'Machine Learning Intern',
    period: 'May – Jul 2025',
    summary: 'I prepared data, then trained and evaluated models in Python with a mentor.',
    website: 'https://infolabz.in/',
  },
  {
    id: 'sofcon',
    logo: '/assets/sofcon-logo.png',
    company: 'Sofcon India',
    role: 'Python Intern',
    period: 'Jun 2024 – Apr 2025',
    website: 'https://www.sofcontraining.com/',
  },
];

export interface EducationItem {
  id: string;
  title: string;
  detail?: string;
  period: string;
}

export const EDUCATION: EducationItem[] = [
  { id: 'be-it', title: 'B.E. in Information Technology', period: 'In progress' },
  { id: 'diploma-it', title: 'Diploma in Information Technology', detail: 'Government Polytechnic, Ahmedabad · CGPA 8.44', period: 'Completed' },
];
