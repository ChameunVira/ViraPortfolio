'use client';

import { useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, LayoutGrid } from 'lucide-react';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { Section } from '@/components/ui/Section';
import { Motion, StaggerMotion, StaggerItem } from '@/components/ui/Motion';
import { useDismissible } from '@/hooks/useDismissible';
import { projectFilters, projects } from '@/data/projectData';
import { cn } from '@/lib/cn';
import type { ProjectFilter } from '@/types';

function FilterIcon({ filter }: { filter: ProjectFilter }) {
  if (filter.icon) {
    return (
      <img
        src={filter.icon}
        alt=""
        aria-hidden="true"
        className="h-5 w-5 shrink-0 rounded-full bg-white/80 object-contain p-0.5"
      />
    );
  }
  return <LayoutGrid className="h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />;
}

export function ProjectsSection() {
  const [activeFilterId, setActiveFilterId] = useState<string>('all');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeFilter = useMemo(
    () => projectFilters.find((filter) => filter.id === activeFilterId) ?? projectFilters[0],
    [activeFilterId],
  );

  const visibleProjects = useMemo(
    () =>
      activeFilterId === 'all' ? projects : projects.filter((project) => project.techStackIds.includes(activeFilterId)),
    [activeFilterId],
  );

  useDismissible({
    enabled: isOpen,
    ref: dropdownRef,
    onDismiss: () => setIsOpen(false),
    returnFocusTo: triggerRef,
  });

  function handleSelectFilter(filterId: string) {
    setActiveFilterId(filterId);
    setIsOpen(false);
  }

  return (
    <Section id="projects" title="Projects" note="// stuff i actually built">
      {/* Filter Dropdown */}
      <Motion delay={0.1} className="relative z-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-ink/20 pb-4">
          <div ref={dropdownRef} className="relative">
            <button
              ref={triggerRef}
              id="project-filter"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isOpen}
              aria-controls="project-filter-listbox"
              onClick={() => setIsOpen((prev) => !prev)}
              className="inline-flex min-w-44 cursor-pointer items-center justify-between gap-3 bg-card px-4 py-2 font-mono text-mono-tag text-ink shadow outline-none transition-colors hover:bg-paper"
            >
              <span className="inline-flex items-center gap-2.5">
                <FilterIcon filter={activeFilter} />
                <span>{activeFilter.label}</span>
              </span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 shrink-0 text-ink-soft transition-transform duration-200',
                  isOpen && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <ul
                id="project-filter-listbox"
                role="listbox"
                aria-label="Filter projects by technology"
                className="absolute left-0 top-full z-30 mt-2 min-w-52 bg-paper p-1.5 shadow-md outline-none"
              >
                {projectFilters.map((filter) => {
                  const isSelected = filter.id === activeFilterId;
                  return (
                    <li key={filter.id} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        onClick={() => handleSelectFilter(filter.id)}
                        className={cn(
                          'flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left font-mono text-mono-tag outline-none transition-colors',
                          isSelected ? 'bg-card font-semibold text-ink' : 'text-ink-soft hover:bg-card hover:text-ink',
                        )}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <FilterIcon filter={filter} />
                          <span>{filter.label}</span>
                        </span>
                        {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-pen" aria-hidden="true" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <span className="font-hand text-hand-note text-red-500/90 -rotate-1">// Let's see my work ✦</span>
        </div>
      </Motion>

      <StaggerMotion
        key={activeFilterId}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-8"
        staggerDelay={0.07}
      >
        {visibleProjects.map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerMotion>
    </Section>
  );
}
