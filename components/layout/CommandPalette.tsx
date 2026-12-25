'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import {
  Activity,
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  Component,
  Copy,
  CornerDownLeft,
  FileText,
  FolderKanban,
  Home,
  Mail,
  Monitor,
  Moon,
  Route,
  Search,
  Sun,
} from 'lucide-react';
import { useTheme, type ThemeMode } from '@/components/theme/ThemeProvider';
import { blogPosts } from '@/data/blogData';
import { portfolioComponents } from '@/data/componentData';
import { profile } from '@/data/profileData';
import { projects } from '@/data/projectData';
import { cn } from '@/lib/cn';
import { RESUME_URL } from '@/lib/site';

type CommandGroup = 'Pages' | 'Projects' | 'Writing' | 'Theme' | 'Actions';

interface Command {
  id: string;
  label: string;
  description?: string;
  meta?: string;
  searchText?: string;
  group: CommandGroup;
  icon: ReactNode;
  isActiveOption?: boolean;
  run: () => string | void;
}

const FEEDBACK_DURATION_MS = 1000;

const GROUP_ORDER: CommandGroup[] = ['Projects', 'Pages', 'Writing', 'Theme', 'Actions'];

const PAGE_LINKS = [
  { id: 'top', label: 'Home', description: 'Back to the top', icon: Home },
  { id: 'projects', label: 'Projects', description: 'Selected builds & case studies', icon: FolderKanban },
  { id: 'journey', label: 'Journey', description: 'Experience & timeline', icon: Route },
  { id: 'activity', label: 'Activity', description: 'GitHub contributions', icon: Activity },
  { id: 'blog', label: 'Writing', description: 'Notes & technical posts', icon: BookOpen },
  { id: 'contact', label: 'Contact', description: 'Say hi or send a note', icon: Mail },
] as const;

const THEME_OPTIONS: { mode: ThemeMode; label: string; icon: typeof Sun }[] = [
  { mode: 'light', label: 'Light', icon: Sun },
  { mode: 'dark', label: 'Dark', icon: Moon },
  { mode: 'system', label: 'System', icon: Monitor },
];

function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function CommandPalette() {
  const router = useRouter();
  const { mode, setTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [shortcutLabel, setShortcutLabel] = useState('Ctrl');

  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closePalette = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setActiveIndex(0);
    setFeedback('');
    triggerRef.current?.focus();
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      ...projects.map((project) => ({
        id: `project-${project.slug}`,
        label: project.title,
        description: project.tagline,
        searchText: [project.title, project.tagline, project.summary, ...project.techStackIds].join(' '),
        group: 'Projects' as const,
        icon: project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt=""
            className="h-5 w-5 rounded object-cover ring-1 ring-ink/10"
          />
        ) : (
          <FolderKanban className="h-4 w-4 text-ink-soft" aria-hidden="true" />
        ),
        run: () => router.push(`/projects/${project.slug}`),
      })),
      {
        id: 'page-components',
        label: 'Components',
        description: 'Reusable UI kit & live labs',
        searchText: 'components ui kit qrkit khqr library',
        group: 'Pages' as const,
        icon: <Component className="h-4 w-4 text-ink-soft" aria-hidden="true" />,
        run: () => router.push('/components'),
      },
      ...portfolioComponents.map((item) => ({
        id: `component-${item.slug}`,
        label: item.title,
        description: item.subtitle,
        searchText: [item.title, item.category, item.brandTag, ...item.techStack.map((t) => t.name)].join(' '),
        group: 'Pages' as const,
        icon: <Component className="h-4 w-4 text-ink-soft" aria-hidden="true" />,
        run: () => router.push(`/components/${item.slug}`),
      })),
      ...PAGE_LINKS.map(({ id, label, description, icon: Icon }) => ({
        id: `page-${id}`,
        label,
        description,
        group: 'Pages' as const,
        icon: <Icon className="h-4 w-4 text-ink-soft" aria-hidden="true" />,
        run: () => router.push(`/#${id}`),
      })),
      ...blogPosts.map((post) => ({
        id: `blog-${post.slug}`,
        label: post.title,
        meta: formatShortDate(post.date),
        searchText: [post.title, post.excerpt, ...post.tags].join(' '),
        group: 'Writing' as const,
        icon: <FileText className="h-4 w-4 text-ink-soft" aria-hidden="true" />,
        run: () => router.push(`/blog/${post.slug}`),
      })),
      ...THEME_OPTIONS.map(({ mode: themeMode, label, icon: Icon }) => ({
        id: `theme-${themeMode}`,
        label,
        searchText: `theme ${label} appearance color mode`,
        group: 'Theme' as const,
        isActiveOption: mode === themeMode,
        icon: <Icon className="h-4 w-4 text-ink-soft" aria-hidden="true" />,
        run: () => setTheme(themeMode),
      })),
      {
        id: 'action-copy-email',
        label: 'Copy email',
        meta: profile.email,
        searchText: `copy email contact ${profile.email}`,
        group: 'Actions' as const,
        icon: <Copy className="h-4 w-4 text-ink-soft" aria-hidden="true" />,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          return 'Email copied';
        },
      },
      {
        id: 'action-open-resume',
        label: 'Open résumé',
        meta: 'PDF',
        searchText: 'resume cv pdf download',
        group: 'Actions' as const,
        icon: <FileText className="h-4 w-4 text-ink-soft" aria-hidden="true" />,
        run: () => {
          window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
        },
      },
    ],
    [router, mode, setTheme],
  );

  const filteredCommands = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return commands;

    return commands.filter((command) => {
      const haystack = `${command.label} ${command.description ?? ''} ${command.meta ?? ''} ${command.group} ${command.searchText ?? ''}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [commands, query]);

  const groupedCommands = useMemo(() => {
    const groups = new Map<CommandGroup, { command: Command; flatIndex: number }[]>();

    filteredCommands.forEach((command, flatIndex) => {
      const bucket = groups.get(command.group);
      if (bucket) {
        bucket.push({ command, flatIndex });
      } else {
        groups.set(command.group, [{ command, flatIndex }]);
      }
    });

    return GROUP_ORDER.filter((group) => groups.has(group)).map((group) => ({
      group,
      items: groups.get(group)!,
    }));
  }, [filteredCommands]);

  const runCommand = useCallback(
    (command: Command | undefined) => {
      if (!command) return;
      const message = command.run();

      if (message) {
        setFeedback(message);
        if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = setTimeout(closePalette, FEEDBACK_DURATION_MS);
        return;
      }
      closePalette();
    },
    [closePalette],
  );

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setShortcutLabel(/Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘' : 'Ctrl');

    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (activeIndex >= filteredCommands.length) {
      setActiveIndex(0);
    }
  }, [filteredCommands.length, activeIndex]);

  useEffect(() => {
    document.getElementById(`command-option-${activeIndex}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const lastIndex = Math.max(filteredCommands.length - 1, 0);

    switch (event.key) {
      case 'Escape':
        closePalette();
        break;
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((index) => (index >= lastIndex ? 0 : index + 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((index) => (index <= 0 ? lastIndex : index - 1));
        break;
      case 'Enter':
        event.preventDefault();
        runCommand(filteredCommands[activeIndex]);
        break;
    }
  }

  return (
    <>
      <div className="relative h-9 w-9">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open command palette"
          aria-haspopup="dialog"
          className="group absolute right-0 top-0 z-10 inline-flex h-9 cursor-pointer items-center justify-center rounded-full bg-paper px-3 text-ink transition-colors hover:bg-ink/5 hover:px-3 hover:py-1.5 focus-visible:outline-pen"
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />

          <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity] duration-300 ease-out group-hover:max-w-44 group-hover:opacity-100 group-focus-visible:max-w-44 group-focus-visible:opacity-100">
            <span className="flex items-center gap-2 pl-2 text-sm text-ink-soft">
              Search
              <span className="inline-flex gap-1 text-xs *:rounded *:border *:border-ink/15 *:bg-card *:px-1.5 *:py-0.5 *:font-mono *:text-ink-soft">
                <kbd>{shortcutLabel}</kbd>
                <kbd>K</kbd>
              </span>
            </span>
          </span>
        </button>
      </div>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-paper/70 px-4 pt-[12vh] backdrop-blur-[2px]"
            onMouseDown={(event) => event.target === event.currentTarget && closePalette()}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              onKeyDown={handleKeyDown}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-ink/15 bg-card shadow-2xl shadow-ink/15"
            >
              {/* Search input */}
              <div className="p-2.5 pb-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-ink/10 bg-paper px-3 py-2.5">
                  <Search className="h-4 w-4 shrink-0 text-ink-soft/70" aria-hidden="true" />
                  <input
                    ref={inputRef}
                    type="text"
                    role="combobox"
                    aria-expanded="true"
                    aria-controls="command-listbox"
                    aria-activedescendant={filteredCommands.length ? `command-option-${activeIndex}` : undefined}
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setActiveIndex(0);
                    }}
                    placeholder="Search projects, pages, writing and actions"
                    autoComplete="off"
                    className="w-full bg-transparent font-sans text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none!"
                  />
                </div>
              </div>

              {/* Grouped command list */}
              <div
                id="command-listbox"
                role="listbox"
                className="max-h-[22rem] overflow-y-auto px-2 pb-2"
              >
                {groupedCommands.length === 0 ? (
                  <p className="px-3 py-8 text-center font-sans text-sm text-ink-soft">
                    No results found for “{query}”.
                  </p>
                ) : (
                  groupedCommands.map(({ group, items }, groupIdx) => (
                    <div key={group} role="group" aria-label={group} className={cn(groupIdx > 0 && 'mt-2.5')}>
                      <div className="px-2.5 pb-1 pt-1 font-sans text-xs font-medium text-ink-soft/80">
                        {group}
                      </div>
                      <ul>
                        {items.map(({ command, flatIndex }) => {
                          const isActive = flatIndex === activeIndex;
                          return (
                            <li
                              key={command.id}
                              id={`command-option-${flatIndex}`}
                              role="option"
                              aria-selected={isActive}
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              onClick={() => runCommand(command)}
                              className={cn(
                                'flex cursor-pointer items-center justify-between gap-4 rounded-lg px-2.5 py-2 text-sm transition-colors',
                                isActive ? 'bg-ink/[0.06] text-ink' : 'text-ink-soft hover:bg-ink/[0.04]',
                              )}
                            >
                              <span className="flex min-w-0 shrink-0 items-center gap-2.5">
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                                  {command.icon}
                                </span>
                                <span className={cn('truncate font-medium', isActive ? 'text-ink' : 'text-ink')}>
                                  {command.label}
                                </span>
                              </span>

                              <span className="flex min-w-0 items-center justify-end gap-2">
                                {command.description && (
                                  <span className="hidden truncate text-xs text-ink-soft sm:inline">
                                    {command.description}
                                  </span>
                                )}
                                {command.meta && (
                                  <span className="shrink-0 text-xs text-ink-soft/80">{command.meta}</span>
                                )}
                                {command.isActiveOption && (
                                  <Check className="h-3.5 w-3.5 shrink-0 text-ink" aria-label="Selected" />
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between gap-3 border-t border-ink/10 bg-card px-3 py-2">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-5 w-5 items-center justify-center rounded bg-ink font-mono text-[10px] font-semibold text-paper"
                  >
                    CV
                  </span>
                  {feedback && (
                    <span role="status" className="text-xs font-medium text-pen">
                      {feedback}
                    </span>
                  )}
                </div>

                <div className="hidden items-center gap-3 text-xs text-ink-soft sm:flex">
                  <span className="inline-flex items-center gap-1">
                    <kbd className="inline-flex h-5 w-5 items-center justify-center rounded border border-ink/15 bg-paper">
                      <ArrowUp className="h-3 w-3" aria-hidden="true" />
                    </kbd>
                    <kbd className="inline-flex h-5 w-5 items-center justify-center rounded border border-ink/15 bg-paper">
                      <ArrowDown className="h-3 w-3" aria-hidden="true" />
                    </kbd>
                    <span className="ml-0.5">to move</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="inline-flex h-5 w-5 items-center justify-center rounded border border-ink/15 bg-paper">
                      <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
                    </kbd>
                    <span className="ml-0.5">to open</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="inline-flex h-5 items-center justify-center rounded border border-ink/15 bg-paper px-1.5 font-mono text-[11px]">
                      esc
                    </kbd>
                    <span className="ml-0.5">to close</span>
                  </span>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
