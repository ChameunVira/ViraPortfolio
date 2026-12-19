'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Motion, StaggerMotion, StaggerItem } from '@/components/ui/Motion';
import { experienceItems } from '@/data/experienceData';
import { a } from 'framer-motion/client';
import { SectionHeading } from '../ui/SectionHeading';

export function JourneySection() {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  function handleToggleItem(itemId: string) {
    setExpandedIds((currentIds) =>
      currentIds.includes(itemId) ? currentIds.filter((id) => id !== itemId) : [...currentIds, itemId],
    );
  }

  return (
    <section id="journey" aria-labelledby="journey-title" className="page-container py-24">
      <Motion>
        <SectionHeading id="journey-title" title="My journey" />
      </Motion>

      <StaggerMotion
        className="relative ml-2 space-y-8 border-l-2 border-dashed border-ink pl-7 sm:ml-3 sm:pl-8"
        staggerDelay={0.12}
        threshold={0.05}
      >
        {experienceItems.map((item) => {
          const isExpanded = expandedIds.includes(item.id);
          const drawerId = `journey-drawer-${item.id}`;

          return (
            <StaggerItem key={item.id}>
              <div className="group relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-9 top-2 h-4 w-4 rounded-full border-2 border-ink bg-ink transition-transform duration-200 group-hover:scale-110 sm:-left-10"
                />
                <article>
                  <p className="font-hand text-hand-note leading-tight text-pen">{item.period}</p>
                  {item.refUrl ? (
                    <a href={item.refUrl} target="_blank" className="cursor-pointer group">
                      <h3 className="mt-0.5 font-hand text-2xl font-bold leading-tight text-ink sm:text-[1.7rem] group-hover:text-pen">
                        {item.title}
                        <span className="font-semibold">, {item.organization}</span>
                      </h3>
                    </a>
                  ) : (
                    <h3 className="mt-0.5 font-hand text-2xl font-bold leading-tight text-ink sm:text-[1.7rem]">
                      {item.title}
                      <span className="font-semibold">, {item.organization}</span>
                    </h3>
                  )}
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 font-sans text-body-sm text-ink-soft marker:text-ink-soft">
                    <li>{item.summary}</li>
                  </ul>

                  <div
                    id={drawerId}
                    inert={!isExpanded}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-300',
                      isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden">
                      <ul className="mt-2 list-disc space-y-1 pl-5 font-sans text-body-sm text-ink-soft marker:text-ink-soft">
                        {item.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={drawerId}
                    onClick={() => handleToggleItem(item.id)}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1 font-mono text-mono-tag text-ink-soft underline underline-offset-4 transition-colors hover:text-pen focus-visible:text-pen"
                  >
                    {isExpanded ? 'View less' : 'View more'}
                    {isExpanded ? (
                      <ChevronDown size={16} aria-hidden="true" />
                    ) : (
                      <ChevronRight size={16} aria-hidden="true" />
                    )}
                  </button>
                </article>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerMotion>
    </section>
  );
}
