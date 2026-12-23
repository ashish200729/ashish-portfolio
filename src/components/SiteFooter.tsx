import { PROFILE } from '../data/profile';
import type { VisitorState } from '../hooks/useVisitorCount';
import SocialLinks from './SocialLinks';
import SpotifyPlayer from './SpotifyPlayer';
import VisitorCount from './VisitorCount';

export default function SiteFooter({ home, visitors }: { home: boolean; visitors: VisitorState }) {
  return (
    <footer className="reading-column pb-10 pt-14 sm:pb-14">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-edge-subtle pt-6 text-xs leading-5 text-ink-3">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        {home ? <><VisitorCount visitors={visitors} /><SpotifyPlayer /></> : <SocialLinks />}
      </div>
    </footer>
  );
}
