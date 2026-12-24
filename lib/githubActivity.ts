export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface MonthLabel {
  label: string;
  weekIndex: number;
}

export interface GitHubRepo {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
}

export interface LanguageShare {
  language: string;
  count: number;
  share: number;
}

export interface ActivityStats {
  totalContributions: number;
  activeRatio: number;
  currentStreak: number;
  longestStreak: number;
  peakDay: ContributionDay | null;
  busiestWeekday: string;
}

interface ContributionsResponse {
  contributions?: ContributionDay[];
}

const CONTRIBUTIONS_API_URL = 'https://github-contributions-api.jogruber.de/v4';
const GITHUB_REPOS_API_URL = 'https://api.github.com/users';
const REVALIDATE_CONTRIBUTIONS_SEC = 60 * 60 * 12;
const REVALIDATE_REPOS_SEC = 60 * 60 * 24;
const REQUEST_TIMEOUT_MS = 6_000;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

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

export async function fetchContributionDays(handle: string): Promise<ContributionDay[]> {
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

export async function fetchOwnedRepos(handle: string): Promise<GitHubRepo[]> {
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

export function groupDaysIntoWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];

  const leadingEmptyDays = parseUtcDate(days[0].date).getUTCDay();
  const padded = [...Array<null>(leadingEmptyDays).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];

  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
}

export function getMonthLabels(weeks: (ContributionDay | null)[][]): MonthLabel[] {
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

export function formatDateRange(days: ContributionDay[]): string {
  if (days.length === 0) return '';
  const start = shortDateFormatter.format(parseUtcDate(days[0].date));
  const end = shortDateFormatter.format(parseUtcDate(days[days.length - 1].date));
  return `${start} – ${end}`;
}

export function computeActivityStats(days: ContributionDay[]): ActivityStats {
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

export function computeLanguageShares(repos: GitHubRepo[], limit = 5): LanguageShare[] {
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
