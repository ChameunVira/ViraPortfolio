import { Motion } from '@/components/ui/Motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechIcon } from '@/components/ui/TechIcon';
import { ActivityHeatmap, type ContributionDay, type MonthLabel } from '@/components/sections/ActivityHeatmap';
import { profile } from '@/data/profileData';
import { resolveSkillForLanguage } from '@/lib/github-skills';

interface ContributionsResponse {
  contributions?: ContributionDay[];
}

interface GitHubRepo {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
}

interface LanguageShare {
  language: string;
  count: number;
  share: number;
}

interface ActivityStats {
  totalContributions: number;
  activeRatio: number;
  currentStreak: number;
  longestStreak: number;
  peakDay: ContributionDay | null;
  busiestWeekday: string;
}

const CONTRIBUTIONS_API_URL = 'https://github-contributions-api.jogruber.de/v4';
const GITHUB_REPOS_API_URL = 'https://api.github.com/users';
const REVALIDATE_CONTRIBUTIONS_SEC = 60 * 60 * 12;
const REVALIDATE_REPOS_SEC = 60 * 60 * 24;
const REQUEST_TIMEOUT_MS = 6_000;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const FALLBACK_BAR_CLASSES = ['bg-pen', 'bg-ink/65', 'bg-ink/35'] as const;

const shortDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
});

function parseUtcDate(dateStr: string): Date {
  return new Date(`${dateStr}T00:00:00Z`);
}

function getGitHubHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchContributionDays(handle: string): Promise<ContributionDay[]> {
  try {
    const res = await fetch(`${CONTRIBUTIONS_API_URL}/${encodeURIComponent(handle)}?y=last`, {
      next: { revalidate: REVALIDATE_CONTRIBUTIONS_SEC },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) return [];

    const data = (await res.json()) as ContributionsResponse;
    return Array.isArray(data.contributions) ? data.contributions : [];
  } catch {
    return [];
  }
}

async function fetchOwnedRepos(handle: string): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `${GITHUB_REPOS_API_URL}/${encodeURIComponent(handle)}/repos?per_page=100&type=owner&sort=pushed`,
      {
        headers: getGitHubHeaders(),
        next: { revalidate: REVALIDATE_REPOS_SEC },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      },
    );
    if (!res.ok) return [];

    const repos = (await res.json()) as GitHubRepo[];
    return Array.isArray(repos) ? repos.filter((repo) => !repo.fork) : [];
  } catch {
    return [];
  }
}

function groupDaysIntoWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];

  const leadingEmptyDays = parseUtcDate(days[0].date).getUTCDay();
  const padded = [...Array<null>(leadingEmptyDays).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];

  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
}

function getMonthLabels(weeks: (ContributionDay | null)[][]): MonthLabel[] {
  const labels: MonthLabel[] = [];
  let lastMonth = '';

  weeks.forEach((week, weekIndex) => {
    const anchor = week.find((day): day is ContributionDay => day !== null);
    if (!anchor) return;

    const date = parseUtcDate(anchor.date);
    const month = monthFormatter.format(date);

    if (month !== lastMonth && !(weekIndex === 0 && date.getUTCDate() > 20)) {
      labels.push({ label: month, weekIndex });
      lastMonth = month;
    }
  });

  return labels;
}

function formatDateRange(days: ContributionDay[]): string {
  if (days.length === 0) return '';
  const start = shortDateFormatter.format(parseUtcDate(days[0].date));
  const end = shortDateFormatter.format(parseUtcDate(days[days.length - 1].date));
  return `${start} – ${end}`;
}

function computeActivityStats(days: ContributionDay[]): ActivityStats {
  let totalContributions = 0;
  let activeDays = 0;
  let longestStreak = 0;
  let runningStreak = 0;
  let peakDay: ContributionDay | null = null;
  const weekdayTotals = new Array<number>(7).fill(0);

  for (const day of days) {
    totalContributions += day.count;
    if (day.count > 0) {
      activeDays += 1;
      runningStreak += 1;
      longestStreak = Math.max(longestStreak, runningStreak);
      weekdayTotals[parseUtcDate(day.date).getUTCDay()] += day.count;
    } else {
      runningStreak = 0;
    }

    if (!peakDay || day.count > peakDay.count) {
      peakDay = day;
    }
  }

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    if (days[i].count > 0) currentStreak += 1;
    else break;
  }

  let busiestIndex = 0;
  for (let i = 1; i < weekdayTotals.length; i += 1) {
    if (weekdayTotals[i] > weekdayTotals[busiestIndex]) busiestIndex = i;
  }

  return {
    totalContributions,
    activeRatio: days.length > 0 ? Math.round((activeDays / days.length) * 100) : 0,
    currentStreak,
    longestStreak,
    peakDay,
    busiestWeekday: WEEKDAYS[busiestIndex],
  };
}

function computeLanguageShares(repos: GitHubRepo[], limit = 5): LanguageShare[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  const total = [...counts.values()].reduce((sum, n) => sum + n, 0);
  if (total === 0) return [];

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([language, count]) => ({
      language,
      count,
      share: Math.round((count / total) * 100),
    }));
}

export async function ActivitySection() {
  const [days, repos] = await Promise.all([
    fetchContributionDays(profile.githubHandle),
    fetchOwnedRepos(profile.githubHandle),
  ]);

  if (days.length === 0 && repos.length === 0) return null;

  const weeks = groupDaysIntoWeeks(days);
  const monthLabels = getMonthLabels(weeks);
  const stats = computeActivityStats(days);
  const dateRange = formatDateRange(days);
  const languages = computeLanguageShares(repos);
  const recentRepos = repos.slice(0, 3);

  const kpis = [
    { label: 'Longest streak', value: `${stats.longestStreak}d` },
    { label: 'Current streak', value: `${stats.currentStreak}d` },
    { label: 'Active days', value: `${stats.activeRatio}%` },
    { label: 'Peak weekday', value: stats.busiestWeekday },
  ];

  return (
    <section id="activity" aria-labelledby="activity-title" className="page-container py-24">
      <Motion>
        <SectionHeading id="activity-title" title="Activity" note="// one square per day" />
      </Motion>

      {days.length > 0 && (
        <Motion delay={0.05}>
          <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="border border-ink/15 bg-card px-4 py-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">{kpi.label}</div>
                <div className="mt-1 font-mono text-lg font-medium text-ink tabular-nums">{kpi.value}</div>
              </div>
            ))}
          </div>
        </Motion>
      )}

      {days.length > 0 && (
        <Motion delay={0.1}>
          <ActivityHeatmap
            weeks={weeks}
            monthLabels={monthLabels}
            totalContributions={stats.totalContributions}
            dateRange={dateRange}
            peakDay={stats.peakDay}
          />
        </Motion>
      )}

      {(languages.length > 0 || recentRepos.length > 0) && (
        <Motion delay={0.15}>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {languages.length > 0 && (
              <div className="border border-ink/15 bg-card p-4">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  Primary repo languages
                </div>

                <div className="flex h-2 w-full overflow-hidden border border-ink/15 bg-ink/[0.04]">
                  {languages.map((item, idx) => {
                    const skill = resolveSkillForLanguage(item.language);
                    const fallbackClass = FALLBACK_BAR_CLASSES[idx % FALLBACK_BAR_CLASSES.length];

                    return (
                      <div
                        key={item.language}
                        style={{
                          width: `${item.share}%`,
                          backgroundColor: skill?.brandColor,
                        }}
                        className={!skill?.brandColor ? fallbackClass : undefined}
                        title={`${item.language}: ${item.share}%`}
                      />
                    );
                  })}
                </div>

                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] text-ink-soft">
                  {languages.map((item) => {
                    const skill = resolveSkillForLanguage(item.language);
                    return (
                      <li key={item.language} className="inline-flex items-center gap-1.5 tabular-nums">
                        <TechIcon src={skill?.icon} label={item.language} size={14} />
                        <span className="text-ink">{item.language}</span>
                        <span>{item.share}%</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {recentRepos.length > 0 && (
              <div className="border border-ink/15 bg-card p-4">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  Recently pushed repos
                </div>
                <ul className="divide-y divide-ink/15 font-mono text-xs">
                  {recentRepos.map((repo) => {
                    const skill = resolveSkillForLanguage(repo.language);
                    return (
                      <li key={repo.name} className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-w-0 items-center gap-2 text-ink underline-offset-4 hover:underline"
                        >
                          <TechIcon src={skill?.icon} label={repo.language ?? repo.name} size={14} />
                          <span className="truncate">{repo.name}</span>
                        </a>
                        <span className="shrink-0 text-[11px] text-ink-soft tabular-nums">
                          {repo.language ?? 'misc'} · ★{repo.stargazers_count}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </Motion>
      )}
    </section>
  );
}
