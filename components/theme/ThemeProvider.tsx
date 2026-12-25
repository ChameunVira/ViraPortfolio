'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { domAnimation, LazyMotion } from 'framer-motion';
import { THEME_STORAGE_KEY } from '@/lib/theme';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextValue {
  mode: ThemeMode;
  setTheme: (mode: ThemeMode, origin?: { x: number; y: number }) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getResolvedTheme(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return mode;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');

  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') setMode(stored);
  }, []);

  useEffect(() => {
    if (mode !== 'system') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const syncSystemTheme = () => {
      document.documentElement.dataset.theme = media.matches ? 'dark' : 'light';
    };
    syncSystemTheme();
    media.addEventListener('change', syncSystemTheme);
    return () => media.removeEventListener('change', syncSystemTheme);
  }, [mode]);

  const setTheme = useCallback((nextMode: ThemeMode, origin?: { x: number; y: number }) => {
    const root = document.documentElement;
    const applyTheme = () => {
      flushSync(() => {
        setMode(nextMode);
        root.dataset.theme = getResolvedTheme(nextMode);
      });
    };

    window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
    const x = window.innerWidth;
    const y = 0;
    const endRadius = Math.hypot(window.innerWidth, window.innerHeight);
    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-radius', `${endRadius}px`);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const viewTransitionDocument = document as Document & {
      startViewTransition?: (update: () => void) => { finished: Promise<void> };
    };

    if (!reducedMotion && viewTransitionDocument.startViewTransition) {
      root.dataset.themeTransition = 'true';
      const clearTransition = () => {
        delete root.dataset.themeTransition;
        root.style.removeProperty('--theme-x');
        root.style.removeProperty('--theme-y');
        root.style.removeProperty('--theme-radius');
      };
      viewTransitionDocument.startViewTransition(applyTheme).finished.then(clearTransition, clearTransition);
    } else {
      applyTheme();
    }
  }, []);

  const value = useMemo(() => ({ mode, setTheme }), [mode, setTheme]);
  return (
    <LazyMotion features={domAnimation}>
      <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    </LazyMotion>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
