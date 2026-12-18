import type { CSSProperties } from 'react';
import { Motion } from '@/components/ui/Motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';
import { profile } from '@/data/profileData';

type ContributionLevel = 0 | 1 | 2 | 3 | 4;

interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

interface ContributionsResponse {
  contributions: ContributionDay[];
}

interface MonthLabel {
  label: string;
  weekIndex: number;
}

const CONTRIBUTIONS_API_URL = 'https://github-contributions-api.jogruber.de/v4';
const REVALIDATE_SECONDS = 60 * 60 * 12;

const levelClassNames: Record<ContributionLevel, string> = {
  0: 'bg-ink/[0.04]',
  1: 'bg-ink/20',
  2: 'bg-ink/40',
  3: 'bg-ink/65',
  4: 'bg-pen',
};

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

async function fetchContributionDays(): Promise<ContributionDay[]> {
  try {
    const response = await fetch(`${CONTRIBUTIONS_API_URL}/${profile.githubHandle}?y=last`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return [];

    const data = (await response.json()) as ContributionsResponse;
    return data.contributions ?? [];
  } catch {
    return [];
  }
}

function groupDaysIntoWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];

  const leadingEmptyDays = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const paddedDays = [...Array<null>(leadingEmptyDays).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];

  for (let start = 0; start < paddedDays.length; start += 7) {
    weeks.push(paddedDays.slice(start, start + 7));
  }
  return weeks;
}

function getMonthLabels(weeks: (ContributionDay | null)[][]): MonthLabel[] {
  const labels: MonthLabel[] = [];
  let lastMonth = '';

  weeks.forEach((week, weekIndex) => {
    const anchorDay = week.find((day): day is ContributionDay => day !== null);
    if (!anchorDay) return;

    const date = new Date(`${anchorDay.date}T00:00:00Z`);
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
  const start = shortDateFormatter.format(new Date(`${days[0].date}T00:00:00Z`));
  const end = shortDateFormatter.format(new Date(`${days[days.length - 1].date}T00:00:00Z`));
  return `${start} – ${end}`;
}

export async function ActivitySection() {
  const days = await fetchContributionDays();
  if (days.length === 0) return null;

  const weeks = groupDaysIntoWeeks(days);
  const monthLabels = getMonthLabels(weeks);
  const totalContributions = days.reduce((total, day) => total + day.count, 0);
  const dateRange = formatDateRange(days);

  const gridStyle = {
    '--week-count': String(weeks.length),
  } as CSSProperties;

  return (
    <section id="activity" aria-labelledby="activity-title" className="page-container py-24">
      <Motion>
        <SectionHeading id="activity-title" title="Activity" note="// one square per day" />
      </Motion>

      <Motion delay={0.1}>
        <figure className="relative bg-card p-5 shadow">
          <div className="overflow-x-auto pb-2">
            <div className="w-full min-w-160">
              {/* Month labels aligned to week columns */}
              <div
                aria-hidden="true"
                style={gridStyle}
                className="relative mb-2 grid h-4 grid-cols-[repeat(var(--week-count),minmax(0,1fr))] gap-1 font-mono text-[11px] text-ink-soft"
              >
                {monthLabels.map(({ label, weekIndex }) => (
                  <span
                    key={`${label}-${weekIndex}`}
                    style={{ gridColumnStart: weekIndex + 1 }}
                    className="whitespace-nowrap leading-none"
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Heatmap */}
              <div
                role="img"
                aria-label={`${totalContributions} contributions, ${dateRange}. Source: GitHub.`}
                style={gridStyle}
                className="grid w-full grid-cols-[repeat(var(--week-count),minmax(0,1fr))] gap-1"
              >
                {weeks.map((week, weekIndex) => {
                  const weekKey = week.find(Boolean)?.date ?? `week-${weekIndex}`;
                  return (
                    <div key={weekKey} aria-hidden="true" className="grid grid-rows-7 gap-1">
                      {week.map((day, dayIndex) =>
                        day ? (
                          <span
                            key={day.date}
                            title={`${day.count} contributions on ${day.date}`}
                            className={cn('aspect-square w-full border border-ink/15', levelClassNames[day.level])}
                          />
                        ) : (
                          <span key={`empty-${weekKey}-${dayIndex}`} className="aspect-square w-full" />
                        ),
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-mono-tag text-ink-soft">
            <span>
              {totalContributions} contributions, {dateRange}. Source: GitHub.
            </span>
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              less
              {([0, 1, 2, 3, 4] as const).map((level) => (
                <span key={level} className={cn('size-3 border border-ink/15', levelClassNames[level])} />
              ))}
              more
            </span>
          </figcaption>
        </figure>
      </Motion>
    </section>
  );
}
