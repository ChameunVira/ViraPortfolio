'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/cn';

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

interface ActivityHeatmapProps {
  weeks: (ContributionDay | null)[][];
  monthLabels: MonthLabel[];
  totalContributions: number;
  dateRange: string;
  peakDay: ContributionDay | null;
}

const LEVEL_CLASSES: Record<ContributionLevel, string> = {
  0: 'bg-ink/[0.04]',
  1: 'bg-ink/20',
  2: 'bg-ink/40',
  3: 'bg-ink/65',
  4: 'bg-pen',
};

export function ActivityHeatmap({ weeks, monthLabels, totalContributions, dateRange, peakDay }: ActivityHeatmapProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(peakDay?.date ?? null);

  const dayMap = useMemo(() => {
    const map = new Map<string, ContributionDay>();
    for (const week of weeks) {
      for (const day of week) {
        if (day) map.set(day.date, day);
      }
    }
    return map;
  }, [weeks]);

  const selectedDay = selectedDate ? (dayMap.get(selectedDate) ?? peakDay) : peakDay;

  const gridStyle = {
    '--week-count': String(weeks.length),
  } as CSSProperties;

  return (
    <figure className="relative bg-card p-5 shadow">
      <div className="overflow-x-auto pb-2">
        <div className="w-full min-w-160">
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

          <div
            role="group"
            aria-label={`${totalContributions} contributions, ${dateRange}. Source: GitHub.`}
            style={gridStyle}
            className="grid w-full grid-cols-[repeat(var(--week-count),minmax(0,1fr))] gap-1"
          >
            {weeks.map((week, weekIndex) => {
              const weekKey = week.find(Boolean)?.date ?? `week-${weekIndex}`;
              return (
                <div key={weekKey} className="grid grid-rows-7 gap-1">
                  {week.map((day, dayIndex) => {
                    if (!day) {
                      return (
                        <span
                          key={`empty-${weekKey}-${dayIndex}`}
                          aria-hidden="true"
                          className="aspect-square w-full"
                        />
                      );
                    }

                    const isSelected = selectedDay?.date === day.date;
                    return (
                      <button
                        key={day.date}
                        type="button"
                        aria-pressed={isSelected}
                        aria-label={`${day.count} contributions on ${day.date}`}
                        onMouseEnter={() => setSelectedDate(day.date)}
                        onFocus={() => setSelectedDate(day.date)}
                        onClick={() => setSelectedDate(day.date)}
                        className={cn(
                          'aspect-square w-full border border-ink/15 transition-colors focus-visible:outline-1 focus-visible:outline-pen',
                          LEVEL_CLASSES[day.level],
                          isSelected && 'ring-1 ring-pen',
                        )}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-3 flex min-h-6 flex-wrap items-center justify-between gap-2 border-t border-ink/15 pt-3 font-mono text-[11px] text-ink-soft">
        <span>
          {selectedDay ? (
            <>
              <strong className="font-medium text-ink tabular-nums">{selectedDay.count}</strong> contributions on{' '}
              <span className="tabular-nums">{selectedDay.date}</span>
            </>
          ) : (
            'Hover or select a day to inspect'
          )}
        </span>
        {peakDay && (
          <span className="tabular-nums">
            peak: {peakDay.count} ({peakDay.date})
          </span>
        )}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-mono-tag text-ink-soft">
        <span>
          {totalContributions} contributions, {dateRange}. Source: GitHub.
        </span>
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          less
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span key={level} className={cn('size-3 border border-ink/15', LEVEL_CLASSES[level])} />
          ))}
          more
        </span>
      </figcaption>
    </figure>
  );
}
