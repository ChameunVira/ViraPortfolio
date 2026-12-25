import type { ReactNode } from 'react';
import { FileCode2, Terminal } from 'lucide-react';
import type { PortfolioComponentItem } from '@/data/componentTypes';
import { TabbedCodeCard } from '../shared/TabbedCodeCard';

const FRAMEWORK_ICONS: Record<string, ReactNode> = {
  react: (
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
      alt=""
      aria-hidden="true"
      className="h-3.5 w-3.5 object-contain"
    />
  ),
  vue: (
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg"
      alt=""
      aria-hidden="true"
      className="h-3.5 w-3.5 object-contain"
    />
  ),
  core: (
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
      alt=""
      aria-hidden="true"
      className="h-3.5 w-3.5 rounded-xs object-contain"
    />
  ),
};

const INSTALL_MANAGER_ICONS: Record<string, ReactNode> = {
  pnpm: (
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pnpm/pnpm-original.svg"
      alt=""
      aria-hidden="true"
      className="h-3.5 w-3.5 object-contain"
    />
  ),
  npm: (
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg"
      alt=""
      aria-hidden="true"
      className="h-3.5 w-7 object-contain"
    />
  ),
  bun: (
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bun/bun-original.svg"
      alt=""
      aria-hidden="true"
      className="h-3.5 w-3.5 object-contain"
    />
  ),
};

export function InstallCodeCard({ commands }: { commands: PortfolioComponentItem['installCommands'] }) {
  return (
    <TabbedCodeCard
      leadingIcon={<Terminal className="mr-1.5 h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />}
      codeTextClassName="text-sm"
      tabs={[
        {
          id: 'pnpm',
          label: 'pnpm',
          icon: INSTALL_MANAGER_ICONS.pnpm,
          code: commands.pnpm,
        },
        {
          id: 'npm',
          label: 'npm',
          icon: INSTALL_MANAGER_ICONS.npm,
          code: commands.npm,
        },
        {
          id: 'bun',
          label: 'bun',
          icon: INSTALL_MANAGER_ICONS.bun,
          code: commands.bun,
        },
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
        icon: FRAMEWORK_ICONS[snippet.id],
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
          icon: <FileCode2 className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />,
          code: css,
        },
      ]}
    />
  );
}
