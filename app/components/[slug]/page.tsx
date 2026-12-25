import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Annotation } from '@/components/ui/Annotation';
import { BackLink } from '@/components/ui/BackLink';
import { SketchDivider } from '@/components/ui/SketchDivider';
import { ComponentApiTables } from '@/components/showcase/detail/ComponentApiTables';
import {
  CssThemeCard,
  InstallCodeCard,
  UsageCodeCard,
} from '@/components/showcase/detail/ComponentCodeBlocks';
import { KHQRBrandMark } from '@/components/showcase/khqr/KHQRBrandMark';
import { KHQRWorkbench } from '@/components/showcase/khqr/KHQRWorkbench';
import { BuildingComponentWorkbench } from '@/components/showcase/previews/BuildingComponentWorkbench';
import { StatusPill } from '@/components/showcase/shared/StatusPill';
import { TechIconList } from '@/components/showcase/shared/TechIconList';
import { getComponentBySlug, portfolioComponents } from '@/data/componentData';

interface ComponentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioComponents.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: ComponentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getComponentBySlug(slug);
  return item ? { title: `${item.title} — Components`, description: item.subtitle } : { title: 'Component not found' };
}

export default async function ComponentDetailPage({ params }: ComponentDetailPageProps) {
  const { slug } = await params;
  const item = getComponentBySlug(slug);

  if (!item) notFound();

  return (
    <article className="page-container pb-24 pt-8">
      <BackLink href="/components">back to components</BackLink>

      <header className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-ink-soft">
            <span className="font-semibold text-pen">// {item.index}</span>
            <span>·</span>
            <span className="uppercase tracking-wider">{item.category}</span>
            <span>·</span>
            <span>v{item.version}</span>
            <StatusPill status={item.status} />
          </div>

          <h1 className="mt-2 flex flex-wrap items-center gap-3 font-hand text-title text-ink">
            {item.slug === 'qrkit-khqr' && (
              <span className="inline-flex items-center justify-center rounded-lg bg-[#e1232e] px-2.5 py-1 text-white">
                <KHQRBrandMark className="h-4 w-auto" />
              </span>
            )}
            <span>{item.title}</span>
          </h1>
          <p className="mt-3 font-sans text-body text-ink-soft">{item.subtitle}</p>
        </div>

        <TechIconList items={item.techStack} variant="labeled" label="Supported stack" />
      </header>

      <section aria-labelledby="workbench-heading" className="mt-12">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id="workbench-heading" className="font-hand text-hand-heading text-ink">
            // Interactive Workbench
          </h2>
          <Annotation tilt="right" className="hidden sm:block">
            {item.status === 'ready' ? 'try USD / KHR & themes ✦' : 'work in progress ✦'}
          </Annotation>
        </div>

        {item.slug === 'qrkit-khqr' ? <KHQRWorkbench /> : <BuildingComponentWorkbench slug={item.slug} />}

        <p className="mt-3 font-mono text-xs text-ink-soft">
          {item.status === 'ready'
            ? 'Note: The QR payload above is a sample for UI demonstration only — not a real payment.'
            : `Status: Currently extracting and refining this component from ${item.sourceProject ?? 'production'}.`}
        </p>
      </section>

      <div className="my-14">
        <SketchDivider />
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <section aria-labelledby="install-heading" className="space-y-4">
          <h2 id="install-heading" className="font-hand text-hand-heading text-ink">
            // Install
          </h2>
          <InstallCodeCard commands={item.installCommands} />
          <p className="font-sans text-sm text-ink-soft">
            {item.slug === 'qrkit-khqr' ? (
              <>
                Swap <code className="bg-card px-1.5 py-0.5 font-mono text-xs">@qrkit/react</code> for{' '}
                <code className="bg-card px-1.5 py-0.5 font-mono text-xs">@qrkit/vue</code> if you&apos;re using Vue 3, or install{' '}
                <code className="bg-card px-1.5 py-0.5 font-mono text-xs">@qrkit/core</code> standalone.
              </>
            ) : (
              'Package publishing is in progress while finalizing the public API.'
            )}
          </p>
        </section>

        <section aria-labelledby="highlights-heading" className="bg-card p-5">
          <h2 id="highlights-heading" className="font-hand text-hand-note text-ink">
            Why it&apos;s built this way
          </h2>
          <ul className="mt-4 space-y-2.5">
            {item.highlights.map((point) => (
              <li key={point} className="flex gap-3 font-sans text-sm leading-relaxed text-ink-soft">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-pen" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="usage-heading" className="mt-14 space-y-4">
        <h2 id="usage-heading" className="font-hand text-hand-heading text-ink">
          // Usage
        </h2>
        <UsageCodeCard snippets={item.snippets} />
      </section>

      <section aria-labelledby="api-heading" className="mt-14 space-y-6">
        <h2 id="api-heading" className="font-hand text-hand-heading text-ink">
          // API Reference
        </h2>
        <ComponentApiTables propsList={item.props} eventsList={item.events} />
      </section>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="custom-heading" className="space-y-4">
          <h2 id="custom-heading" className="font-hand text-hand-heading text-ink">
            // Customize
          </h2>
          <CssThemeCard css={item.cssSnippet} />
        </section>

        <section aria-labelledby="a11y-heading" className="space-y-4">
          <h2 id="a11y-heading" className="font-hand text-hand-heading text-ink">
            // Accessibility
          </h2>
          <ul className="space-y-2.5 bg-card p-5">
            {item.accessibility.map((note) => (
              <li key={note} className="flex gap-3 font-sans text-sm leading-relaxed text-ink-soft">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-pen" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
