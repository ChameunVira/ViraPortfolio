'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { CornerDownLeft, Search } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { blogPosts } from '@/data/blogData';
import { profile } from '@/data/profileData';
import { projects } from '@/data/projectData';
import { cn } from '@/lib/cn';
import { RESUME_URL } from '@/lib/site';

type CommandGroup = 'Page' | 'Project' | 'Blog' | 'Action';

interface Command {
  id: string;
  label: string;
  group: CommandGroup;
  run: () => string | void;
}

const FEEDBACK_DURATION_MS = 900;

const PAGE_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'activity', label: 'Activity' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
] as const;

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
    setFeedback('');
    triggerRef.current?.focus();
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      ...PAGE_LINKS.map(({ id, label }) => ({
        id: `page-${id}`,
        label,
        group: 'Page' as const,
        run: () => router.push(`/#${id}`),
      })),
      ...projects.map((project) => ({
        id: `project-${project.slug}`,
        label: project.title,
        group: 'Project' as const,
        run: () => router.push(`/projects/${project.slug}`),
      })),
      ...blogPosts.map((post) => ({
        id: `blog-${post.slug}`,
        label: post.title,
        group: 'Blog' as const,
        run: () => router.push(`/blog/${post.slug}`),
      })),
      {
        id: 'action-copy-email',
        label: 'Copy email',
        group: 'Action' as const,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          return 'Email copied';
        },
      },
      {
        id: 'action-toggle-theme',
        label: 'Toggle light / dark theme',
        group: 'Action' as const,
        run: () => setTheme(mode === 'dark' ? 'light' : 'dark'),
      },
      {
        id: 'action-open-resume',
        label: 'Open résumé (PDF)',
        group: 'Action' as const,
        run: () => {
          window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
        },
      },
    ],
    [router, mode, setTheme],
  );

  const filteredCommands = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return commands.filter((command) => command.label.toLowerCase().includes(normalizedQuery));
  }, [commands, query]);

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
          className="group absolute right-0 top-0 z-10 px-3 inline-flex h-9 cursor-pointer items-center justify-center rounded-full bg-paper text-ink transition-colors hover:bg-ink/5 hover:px-3 hover:py-1.5 focus-visible:outline-pen"
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />

          <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity] duration-300 ease-out group-hover:max-w-44 group-hover:opacity-100 group-focus-visible:max-w-44 group-focus-visible:opacity-100">
            <span className="flex items-center gap-2 pl-2">
              Jump to…
              {/* <kbd className="border border-ink/30 bg-paper px-1.5 text-xs">{shortcutLabel}</kbd> */}
              <div className="inline-flex text-sm gap-1 *:bg-paper *:py-0.5 *:px-1 *:rounded">
                <kbd>{shortcutLabel}</kbd>
                <kbd>K</kbd>
              </div>
            </span>
          </span>
        </button>
      </div>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-ink/55 px-4 pt-[12vh]"
            onMouseDown={(event) => event.target === event.currentTarget && closePalette()}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              onKeyDown={handleKeyDown}
              className="w-full max-w-xl bg-paper shadow-[6px_6px_0_0] shadow-ink/25"
            >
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
                placeholder="Jump to a page or run a command…"
                autoComplete="off"
                className="w-full border-b border-dashed border-ink/50 bg-transparent p-4 font-mono text-base text-ink placeholder:text-ink-soft/60 focus:outline-none!"
              />

              <ul id="command-listbox" role="listbox" className="max-h-80 overflow-y-auto p-1.5">
                {filteredCommands.length === 0 && (
                  <li className="px-3 py-3 font-mono text-sm text-ink-soft">Nothing matches. Try “projects”.</li>
                )}
                {filteredCommands.map((command, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <li
                      key={command.id}
                      id={`command-option-${index}`}
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => runCommand(command)}
                      className={cn(
                        'flex cursor-pointer items-center justify-between gap-4 px-3 py-2 font-mono text-sm',
                        isActive ? 'bg-card text-ink shadow-[inset_3px_0_0_0] shadow-pen' : 'text-ink-soft',
                      )}
                    >
                      <span className="truncate">{command.label}</span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-ink-soft">
                        {command.group}
                        {isActive && <CornerDownLeft className="h-3 w-3" aria-hidden="true" />}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <p
                role="status"
                className="min-h-6 border-t border-dashed border-ink/30 px-3 py-1.5 font-mono text-xs text-pen"
              >
                {feedback}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
