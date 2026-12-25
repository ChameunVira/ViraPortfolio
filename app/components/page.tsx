import type { Metadata } from 'next';

import { Annotation } from '@/components/ui/Annotation';
import { SketchDivider } from '@/components/ui/SketchDivider';
import { ComponentCatalog } from '@/components/showcase/catalog/ComponentCatalog';
import { portfolioComponents } from '@/data/componentData';

export const metadata: Metadata = {
  title: 'Components',
  description: 'Reusable UI components and utilities extracted from real projects for React, Next.js, and Vue 3.',
};

export default function ComponentsPage() {
  return (
    <section className="page-container pb-24 pt-12">
      <header className="relative mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-hand text-hand-note text-pen">// workshop bench</p>
          <h1 className="mt-2 font-hand text-hand-hero text-ink">Components</h1>
          <p className="mt-3 font-sans text-lg text-ink-soft">
            Reusable UI pieces extracted from my real projects — built for React, Next.js, and Vue 3 with shared
            TypeScript logic.
          </p>
        </div>

        <Annotation tilt="right" className="hidden sm:block">
          click a card for the live lab ✦
        </Annotation>
      </header>

      <ComponentCatalog items={portfolioComponents} />

      <div className="my-14">
        <SketchDivider />
      </div>

      <p className="max-w-xl font-sans text-sm text-ink-soft">
        Every component here started inside a shipping app first, then got cleaned up into a small, documented package.
      </p>
    </section>
  );
}
