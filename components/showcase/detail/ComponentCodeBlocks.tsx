import { Terminal } from 'lucide-react';
import type { PortfolioComponentItem } from '@/data/componentTypes';
import { TabbedCodeCard } from '../shared/TabbedCodeCard';

export function InstallCodeCard({ commands }: { commands: PortfolioComponentItem['installCommands'] }) {
  return (
    <TabbedCodeCard
      leadingIcon={<Terminal className="mr-1.5 h-3.5 w-3.5 text-ink-soft" aria-hidden="true" />}
      codeTextClassName="text-sm"
      tabs={[
        { id: 'pnpm', label: 'pnpm', code: commands.pnpm },
        { id: 'npm', label: 'npm', code: commands.npm },
        { id: 'bun', label: 'bun', code: commands.bun },
      ]}
    />
  );
}

export function UsageCodeCard({ snippets }: { snippets: PortfolioComponentItem['snippets'] }) {
  return (
    <TabbedCodeCard
      tabs={snippets.map((snippet) => ({
        id: snippet.id,
        label: snippet.label,
        meta: snippet.filename,
        code: snippet.code,
      }))}
    />
  );
}

export function CssThemeCard({ css }: { css: string }) {
  return (
    <TabbedCodeCard
      tabs={[
        {
          id: 'css',
          label: 'custom-theme.css',
          code: css,
        },
      ]}
    />
  );
}
