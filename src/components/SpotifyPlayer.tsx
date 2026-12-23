import { useSpotify } from '../hooks/useSpotify';

// Shown as "On repeat" whenever live Spotify activity is unavailable.
const FALLBACK_TRACK = {
  name: 'Finding Her',
  artists: [{ name: 'Kushagra' }, { name: 'Bharath' }, { name: 'Saaheal' }],
  album: { name: 'Finding Her', images: [{ url: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02292341cd3e621d7f9171331f' }] },
  external_urls: { spotify: 'https://open.spotify.com/track/5ThyDv6aRVU8AH4vXQNldF' },
};

export default function SpotifyPlayer() {
  const { isPlaying, currentTrack, isLoading } = useSpotify(30000);
  const track = currentTrack ?? FALLBACK_TRACK;
  const artists = track.artists.map(artist => artist.name).join(', ');
  return (
    <div className="flex min-w-0 max-w-full items-center gap-2.5" aria-busy={isLoading}>
      <img src={track.album.images[0]?.url || '/assets/spotify.svg'} alt="" width="20" height="20" referrerPolicy="no-referrer" onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = '/assets/spotify.svg'; }} className="size-5 shrink-0 rounded object-cover" />
      <p className="min-w-0 truncate" role="status">
        {currentTrack ? isPlaying ? 'Now playing' : 'Last played' : 'On repeat'}: <a href={track.external_urls.spotify} target="_blank" rel="noopener noreferrer" className="quiet-link text-ink-2" title={`${track.name} by ${artists}`}>{track.name}<span className="sr-only"> by {artists} (opens in a new tab)</span></a>
      </p>
    </div>
  );
}
