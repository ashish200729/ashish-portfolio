import { memo, useEffect, useState } from 'react';
import { ActivityCalendar } from 'react-activity-calendar';
import { PROFILE } from '../data/profile';
import { fetchGitHubStats } from '../services/github';
import { useTheme } from '../context/theme';

type GitHubData = Awaited<ReturnType<typeof fetchGitHubStats>>;

const GitHubGraph = memo(() => {
  const [githubData, setGithubData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 480px)').matches);
  const { theme } = useTheme();

  useEffect(() => {
    const query = window.matchMedia('(max-width: 480px)');
    const update = () => setCompact(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    let active = true;
    const fetchData = async () => {
      try {
        const data = await fetchGitHubStats();
        if (active) setGithubData(data);
      } finally {
        if (active) setLoading(false);
      }
    };
    void fetchData();
    const interval = window.setInterval(() => void fetchData(), 5 * 60 * 1000);
    return () => { active = false; window.clearInterval(interval); };
  }, []);

  const contributions = githubData?.contributions ?? [];
  const midpoint = Math.ceil(contributions.length / 2);
  const calendars = compact && contributions.length > 180
    ? [contributions.slice(0, midpoint), contributions.slice(midpoint)]
    : [contributions];

  if (loading && !githubData) return <div className="github-placeholder" role="status"><span className="sr-only">Loading GitHub activity</span></div>;

  const total = githubData?.totalContributions.toLocaleString();
  const caption = !contributions.length
    ? 'GitHub activity is unavailable right now. See my profile'
    : githubData?.contributionSource === 'events'
      ? `${total} recent public events on GitHub`
      : `${total} contributions on GitHub in the last year`;
  return (
    <figure>
      {contributions.length > 0 && (
        <div className="github-calendar space-y-4" role="group" aria-label="GitHub contribution calendar for the last year">
          {calendars.map(data => <ActivityCalendar
            key={data[0].date} data={data}
            theme={{ light: ['#f0f1ec', '#cdd8c5', '#9ab28b', '#6c8963', '#48634b'], dark: ['#242722', '#3f4c37', '#65805a', '#94af7d', '#bfcea9'] }}
            colorScheme={theme} blockSize={9} blockMargin={3} blockRadius={2} fontSize={11} showMonthLabels={false} showWeekdayLabels={false} showTotalCount={false} showColorLegend={false}
            style={{ width: '100%' }}
          />)}
        </div>
      )}
      <figcaption className="mt-3 text-xs leading-5 text-ink-3"><a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="quiet-link">{caption}<span className="sr-only"> (opens in a new tab)</span></a></figcaption>
    </figure>
  );
});

GitHubGraph.displayName = 'GitHubGraph';
export default GitHubGraph;
