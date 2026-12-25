'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { CopyButton } from './CopyButton';

export interface CodeTab {
  id: string;
  label: string;
  meta?: string;
  code: string;
}

interface TabbedCodeCardProps {
  tabs: CodeTab[];
  leadingIcon?: ReactNode;
  codeTextClassName?: string;
}

export function TabbedCodeCard({
  tabs,
  leadingIcon,
  codeTextClassName = 'text-[13px] leading-relaxed',
}: TabbedCodeCardProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  if (!active) return null;

  return (
    <div className="bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-ink/20 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1">
          {leadingIcon}
          {tabs.length > 1 ? (
            tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  'cursor-pointer px-2.5 py-1 font-mono text-xs font-medium transition-colors',
                  tab.id === active.id ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink',
                )}
              >
                {tab.label}
              </button>
            ))
          ) : (
            <span className="px-1 font-mono text-xs font-medium text-ink-soft">{active.label}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {active.meta && (
            <span className="hidden font-mono text-[11px] text-ink-soft sm:inline">{active.meta}</span>
          )}
          <CopyButton text={active.code} label={`Copy ${active.meta ?? active.label}`} />
        </div>
      </div>

      <pre className={cn('overflow-x-auto bg-paper/60 p-4 font-mono text-ink', codeTextClassName)}>
        <code>{active.code}</code>
      </pre>
    </div>
  );
}
