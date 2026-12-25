import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Tape } from '@/components/ui/Tape';
import type { PortfolioComponentItem } from '@/data/componentTypes';
import { KHQRBrandMark } from '../khqr/KHQRBrandMark';
import { ComponentMiniPreview } from '../previews/ComponentMiniPreview';
import { CategoryIcon } from '../shared/CategoryIcon';
import { StatusPill } from '../shared/StatusPill';
import { TechIconList } from '../shared/TechIconList';

interface ComponentCardProps {
  item: PortfolioComponentItem;
}

export function ComponentCard({ item }: ComponentCardProps) {
  return (
    <Link
      href={`/components/${item.slug}`}
      className="group relative flex flex-col bg-card transition-transform duration-200 hover:-translate-y-1"
    >
      <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-1" />

      <div className="relative flex min-h-54 items-center justify-center overflow-hidden bg-white p-6">
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 bg-paper/90 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-soft">
          {item.slug === 'qrkit-khqr' ? (
            <KHQRBrandMark className="h-2.5 w-auto text-[#e1232e]" />
          ) : (
            <>
              <CategoryIcon category={item.category} />
              <span>{item.brandTag}</span>
            </>
          )}
        </span>

        <StatusPill status={item.status} className="absolute right-3 top-3" />

        <ComponentMiniPreview slug={item.slug} />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            {/* <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-soft">
              // {item.index} · {item.category}
              {item.sourceProject ? ` · from ${item.sourceProject}` : ''}
            </p> */}
            <h2 className="mt-1 font-hand text-2xl font-bold leading-tight tracking-wide text-red-600">{item.title}</h2>
          </div>

          <ArrowUpRight
            className="h-5 w-5 shrink-0 text-ink-soft transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        </div>

        <p className="font-sans text-sm leading-relaxed text-ink-soft">{item.subtitle}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-ink/20 pt-3">
          <TechIconList items={item.techStack} label={`${item.title} supported frameworks`} />
          <span className="font-mono text-[11px] text-ink-soft">v{item.version}</span>
        </div>
      </div>
    </Link>
  );
}
