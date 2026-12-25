'use client';

import { useMemo, useState } from 'react';
import { COMPONENT_CATEGORIES, type ComponentCategory, type PortfolioComponentItem } from '@/data/componentTypes';
import { cn } from '@/lib/cn';
import { CategoryIcon } from '../shared/CategoryIcon';
import { ComponentCard } from './ComponentCard';

interface ComponentCatalogProps {
  items: PortfolioComponentItem[];
}

export function ComponentCatalog({ items }: ComponentCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ComponentCategory>('all');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-ink/20 pb-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter components by category">
          {COMPONENT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 px-3.5 py-1.5 font-mono text-xs font-medium transition-colors',
                  isActive ? 'bg-ink text-paper' : 'bg-card text-ink-soft hover:text-ink',
                )}
              >
                <CategoryIcon category={category.id} />
                {category.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-ink-soft">
          {filtered.length} {filtered.length === 1 ? 'component' : 'components'}
        </span>
      </div>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {filtered.map((item) => (
          <ComponentCard key={item.slug} item={item} />
        ))}
      </div>
    </div>
  );
}
