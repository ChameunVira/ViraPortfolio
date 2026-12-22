import { experienceItems } from '@/data/experienceData';
import { cn } from '@/lib/cn';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { useState } from 'react';

type ExperienceItem = (typeof experienceItems)[number];

const bulletListClassName =
  'list-disc space-y-1.5 pl-5 font-sans text-body leading-relaxed text-ink-soft marker:text-ink';

export function JourneyItem({ item }: { item: ExperienceItem }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const drawerId = `journey-drawer-${item.id}`;
  const hasDetails = item.details.length > 0;

  const title = (
    <>
      {item.title}
      <span className="font-semibold">, {item.organization}</span>
    </>
  );

  return (
    <div className="group relative shadow">
      <span
        aria-hidden="true"
        className="absolute -left-12 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:scale-110 sm:-left-12"
      >
        <item.icon size={20} />
      </span>

      <article className="relative bg-paper p-4 transition-colors sm:p-5">
        <p className="font-hand text-hand-note font-bold leading-tight text-pen">{item.period}</p>

        <div className="mt-0.5 flex items-start justify-between gap-2">
          <h3 className="font-hand text-2xl font-bold leading-tight text-ink sm:text-[1.7rem]">
            {hasDetails ? (
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={drawerId}
                onClick={() => setIsExpanded((wasExpanded) => !wasExpanded)}
                className="cursor-pointer text-left transition-colors after:absolute after:inset-0 group-hover:text-pen focus-visible:text-pen"
              >
                {title}
                <ChevronRight
                  size={20}
                  aria-hidden="true"
                  className={cn(
                    'ml-1 inline transition-transform motion-reduce:transition-none',
                    isExpanded && 'rotate-90',
                  )}
                />
              </button>
            ) : (
              title
            )}
          </h3>

          {item.refUrl && (
            <a
              href={item.refUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${item.organization} (opens in a new tab)`}
              className="relative z-10 p-1 text-ink transition-colors hover:text-pen focus-visible:text-pen"
            >
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          )}
        </div>

        <ul className={cn('mt-2', bulletListClassName)}>
          <li>{item.summary}</li>
        </ul>

        {hasDetails && (
          <div
            id={drawerId}
            inert={!isExpanded}
            className={cn(
              'grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none',
              isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
            )}
          >
            <div className="overflow-hidden">
              <ul className={cn('mt-1.5', bulletListClassName)}>
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
