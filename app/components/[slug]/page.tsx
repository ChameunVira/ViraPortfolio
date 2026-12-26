import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ComponentApiTables } from '@/components/showcase/detail/ComponentApiTables';
import { CssThemeCard, InstallCodeCard, UsageCodeCard } from '@/components/showcase/detail/ComponentCodeBlocks';
import { KHQRBrandMark } from '@/components/showcase/khqr/KHQRBrandMark';
import { KHQRWorkbench } from '@/components/showcase/khqr/KHQRWorkbench';
import { BuildingComponentWorkbench } from '@/components/showcase/previews/BuildingComponentWorkbench';
import { StatusPill } from '@/components/showcase/shared/StatusPill';
import { TechIconList } from '@/components/showcase/shared/TechIconList';
import { BackLink } from '@/components/ui/BackLink';
import { SketchDivider } from '@/components/ui/SketchDivider';
import { getComponentBySlug, portfolioComponents } from '@/data/componentData';

const KHQR_SLUG = 'qrkit-khqr';
const INLINE_CODE_CLASS = 'bg-card px-1.5 py-0.5 font-mono text-mono-tag';

interface ComponentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioComponents.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: ComponentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getComponentBySlug(slug);

  if (!item) return { title: 'Component not found' };

  return { title: `${item.title} — Components`, description: item.subtitle };
}

export default async function ComponentDetailPage({ params }: ComponentDetailPageProps) {
  const { slug } = await params;
  const item = getComponentBySlug(slug);

  if (!item) notFound();

  const isKhqr = item.slug === KHQR_SLUG;
  const isReady = item.status === 'ready';

  let workbenchNote: string | null = null;
  if (!isReady) {
    workbenchNote = `Work in progress. I’m still extracting this from ${item.sourceProject ?? 'a production app'}.`;
  } else if (isKhqr) {
    workbenchNote = 'Try USD, KHR and the themes. The QR code is a sample, not a real payment.';
  }

  return (
    <article className="page-container pb-24 pt-8">
      <BackLink href="/components">back to components</BackLink>

      <header className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-mono-tag text-ink-soft">
            {isKhqr && (
              <span className="inline-flex items-center rounded bg-[#e1232e] px-2 py-0.5 text-white">
                <KHQRBrandMark className="h-2.5 w-auto" />
              </span>
            )}
            <span>v{item.version}</span>
            <StatusPill status={item.status} />
          </div>

          <h1 className="mt-2.5 font-hand text-title text-ink">{item.title}</h1>
          <p className="mt-3 font-sans text-body text-ink-soft">{item.subtitle}</p>
        </div>

        <TechIconList items={item.techStack} variant="labeled" label="Supported stack" />
      </header>

      <DocSection id="workbench" title="Try it" className="mt-12">
        {isKhqr ? <KHQRWorkbench /> : <BuildingComponentWorkbench slug={item.slug} />}
        {workbenchNote && <p className="font-mono text-mono-tag text-ink-soft">{workbenchNote}</p>}
      </DocSection>

      <div className="my-14">
        <SketchDivider />
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <DocSection id="install" title="Install">
          <InstallCodeCard commands={item.installCommands} />
          {isKhqr ? (
            <p className="font-sans text-sm text-ink-soft">
              Using Vue 3? Swap <code className={INLINE_CODE_CLASS}>@chamreun_vira/react</code> for{' '}
              <code className={INLINE_CODE_CLASS}>@chamreun_vira/vue</code>. For the logic alone, install{' '}
              <code className={INLINE_CODE_CLASS}>@chamreun_vira/core</code>.
            </p>
          ) : (
            !isReady && <p className="font-sans text-sm text-ink-soft">Not published yet. The API may still change.</p>
          )}
        </DocSection>

        <DocSection id="design-notes" title="Design notes">
          <NoteList notes={item.highlights} />
        </DocSection>
      </div>

      <DocSection id="usage" title="Usage" className="mt-14">
        <UsageCodeCard snippets={item.snippets} />
      </DocSection>

      <DocSection id="api" title="API reference" className="mt-14">
        <ComponentApiTables propsList={item.props} eventsList={item.events} />
      </DocSection>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <DocSection id="customize" title="Customize">
          <CssThemeCard css={item.cssSnippet} />
        </DocSection>

        <DocSection id="accessibility" title="Accessibility">
          <NoteList notes={item.accessibility} />
        </DocSection>
      </div>
    </article>
  );
}

interface DocSectionProps {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}

function DocSection({ id, title, className = '', children }: DocSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section aria-labelledby={headingId} className={`space-y-4 ${className}`}>
      <h2 id={headingId} className="font-hand text-hand-heading text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

function NoteList({ notes }: { notes: string[] }) {
  return (
    <ul className="list-disc space-y-2.5 bg-card py-5 pl-9 pr-5 marker:text-pen">
      {notes.map((note) => (
        <li key={note} className="font-sans text-sm leading-relaxed text-ink-soft">
          {note}
        </li>
      ))}
    </ul>
  );
}
