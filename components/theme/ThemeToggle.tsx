'use client';

import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { useRef, useState } from 'react';
import { useDismissible } from '@/hooks/useDismissible';
import { useTheme, type ThemeMode } from './ThemeProvider';

const OPTIONS: { mode: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { mode: 'light', label: 'Light', Icon: Sun },
  { mode: 'dark', label: 'Dark', Icon: Moon },
  { mode: 'system', label: 'System', Icon: Monitor },
];

export function ThemeToggle() {
  const { mode, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const selected = OPTIONS.find((option) => option.mode === mode) ?? OPTIONS[0];
  const SelectedIcon = selected.Icon;

  useDismissible({
    enabled: isOpen,
    ref: menuRef,
    onDismiss: () => setIsOpen(false),
    returnFocusTo: buttonRef,
  });

  const selectTheme = (nextMode: ThemeMode, event: React.MouseEvent<HTMLButtonElement>) => {
    setTheme(nextMode, { x: event.clientX, y: event.clientY });
    setIsOpen(false);
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`Theme: ${selected.label}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls="theme-menu"
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-paper text-ink transition-colors hover:bg-ink/5 focus-visible:outline-pen"
      >
        <SelectedIcon aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.8} />
      </button>

      {isOpen && (
        <div
          id="theme-menu"
          role="group"
          aria-label="Color theme"
          className="absolute right-0 top-full z-50 mt-2 min-w-40 border border-ink/20 bg-paper p-1.5 text-ink shadow-[4px_4px_0_0_rgb(var(--ink)/0.14)]"
        >
          {OPTIONS.map(({ mode: optionMode, label, Icon }) => (
            <button
              key={optionMode}
              type="button"
              aria-pressed={mode === optionMode}
              onClick={(event) => selectTheme(optionMode, event)}
              className="flex w-full items-center gap-3 px-3 py-2 font-mono text-sm text-ink-soft transition-colors hover:bg-card hover:text-ink focus-visible:bg-card"
            >
              <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              <span className="flex-1 text-left">{label}</span>
              {mode === optionMode && <Check aria-hidden="true" className="h-4 w-4 text-pen" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
