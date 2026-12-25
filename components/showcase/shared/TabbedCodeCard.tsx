'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { CopyButton } from './CopyButton';

export interface CodeTab {
  id: string;
  label: string;
  icon?: ReactNode;
  meta?: string;
  code: string;
}

const CODE_TOKEN_PATTERN = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:async|await|const|default|export|extends|false|function|from|import|interface|let|new|null|return|true|type|var)\b|\b\d+(?:\.\d+)?\b)/g;

function renderCode(code: string) {
  return code.split(CODE_TOKEN_PATTERN).map((part, index) => {
    if (!part) return null;

    let className = '';
    if (part.startsWith('//')) {
      className = 'text-ink-soft/70 italic';
    } else if (/^(?:"|'|`)/.test(part)) {
      className = 'text-emerald-700 dark:text-emerald-300';
    } else if (/^\d/.test(part)) {
      className = 'text-amber-700 dark:text-amber-300';
    } else if (/^(?:async|await|const|default|export|extends|false|function|from|import|interface|let|new|null|return|true|type|var)$/.test(part)) {
      className = 'font-semibold text-pen';
    }

    return className ? (
      <span key={index} className={className}>
        {part}
      </span>
    ) : (
      part
    );
  });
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
                  'inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 font-mono text-xs font-medium transition-colors',
                  tab.id === active.id ? 'bg-ink/10 text-ink' : 'text-ink-soft hover:bg-paper hover:text-ink',
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))
          ) : (
            <span className="inline-flex items-center gap-1.5 px-1 font-mono text-xs font-medium text-ink-soft">
              {active.icon}
              {active.label}
            </span>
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
        <code>{renderCode(active.code)}</code>
      </pre>
    </div>
  );
}
