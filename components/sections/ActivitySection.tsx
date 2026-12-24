import { Motion } from '@/components/ui/Motion';
import { Section } from '@/components/ui/Section';
import { TechIcon } from '@/components/ui/TechIcon';
import { ActivityHeatmap } from '@/components/sections/ActivityHeatmap';
import { profile } from '@/data/profileData';
import { resolveSkillForLanguage } from '@/lib/github-skills';
import {
  computeActivityStats,
  computeLanguageShares,
  fetchContributionDays,
  fetchOwnedRepos,
  formatDateRange,
  getMonthLabels,
  groupDaysIntoWeeks,
} from '@/lib/github-activity';

const FALLBACK_BAR_CLASSES = ['bg-pen', 'bg-ink/65', 'bg-ink/35'] as const;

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

  return (
    <Section id="activity" title="Activity" note="// one square per day">
      <Motion delay={0.05}>
        {days.length > 0 && (
          <ActivityHeatmap
            weeks={weeks}
            monthLabels={monthLabels}
            totalContributions={stats.totalContributions}
            dateRange={dateRange}
            peakDay={stats.peakDay}
          />
        )}
      </Motion>

      {(languages.length > 0 || recentRepos.length > 0) && (
        <Motion delay={0.15}>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {languages.length > 0 && (
              <div className="border border-ink/15 bg-card p-4">
                <div className="mb-3 ont-mono text-mono-tag text-ink-soft uppercase tracking-wider">
                  Primary repo languages
                </div>

                <div className="flex h-2 w-full overflow-hidden border border-ink/15 bg-ink/4">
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
                <div className="mb-3 ont-mono text-mono-tag text-ink-soft uppercase tracking-wider">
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
    </Section>
  );
}
