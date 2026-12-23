import { Moon, Sun } from 'lucide-react';
import Link from './Link';
import { useTheme } from '../context/theme';
import { PROFILE } from '../data/profile';
import { withTransition } from '../lib/transition';
import { usePathname } from '../router';

const PAGES = [
  { label: 'Work', to: '/projects' },
  { label: 'Research', to: '/research' },
] as const;

const linkClass = 'inline-flex min-h-10 items-center text-[13px] transition-colors hover:text-ink';

export default function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return (
    <header className="reading-column flex items-center justify-between gap-3 pt-8 sm:pt-[72px]">
      <Link to="/" className="flex min-w-0 items-center gap-3 rounded-xl">
        <img src="/image.jpg" alt="" width="44" height="44" className="size-11 shrink-0 rounded-xl object-cover" />
        <span className="min-w-0">
          <span className="block text-[15px] font-medium leading-6 tracking-[-0.01em]">Ashish<span className="max-[479px]:hidden"> Prajapati</span></span>
          <span className="block whitespace-nowrap text-xs leading-[18px] text-ink-2"><span className="min-[480px]:hidden">AI engineer</span><span className="max-[479px]:hidden">{PROFILE.role}</span><span className="sr-only">, home</span></span>
        </span>
      </Link>
      <nav aria-label="Main navigation" className="flex shrink-0 items-center gap-4 sm:gap-5">
        {PAGES.map(page => {
          const inside = pathname === page.to || pathname.startsWith(`${page.to}/`);
          return <Link key={page.to} to={page.to} className={`${linkClass} ${inside ? 'text-ink' : 'text-ink-2'}`} aria-current={pathname === page.to ? 'page' : inside ? 'location' : undefined}>{page.label}</Link>;
        })}
        <Link to="/#about" className={`${linkClass} text-ink-2 max-sm:hidden`}>About</Link>
        <button type="button" className="icon-button -ml-1.5 -mr-2.5" onClick={() => withTransition(toggleTheme)} aria-label={`Switch to ${nextTheme} mode`} title={`Switch to ${nextTheme} mode`}>
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </nav>
    </header>
  );
}
