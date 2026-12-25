'use client';

import type { ReactNode } from 'react';
import { CircleDollarSign, Coins, Palette, Activity } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { CardTheme, Currency, PaymentStatus } from './khqrConstants';

interface KHQRControlsProps {
  currency: Currency;
  theme: CardTheme;
  status: PaymentStatus;
  onCurrencyChange: (currency: Currency) => void;
  onThemeChange: (theme: CardTheme) => void;
  onStatusChange: (status: PaymentStatus) => void;
}

const CURRENCY_OPTIONS: { value: Currency; icon: ReactNode }[] = [
  { value: 'USD', icon: <CircleDollarSign className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" /> },
  { value: 'KHR', icon: <Coins className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" /> },
];

const THEME_OPTIONS: { value: CardTheme; dotClass: string }[] = [
  { value: 'khqr', dotClass: 'bg-[#e1232e]' },
  { value: 'light', dotClass: 'bg-zinc-200' },
  { value: 'dark', dotClass: 'bg-zinc-900' },
  { value: 'minimal', dotClass: 'bg-zinc-400' },
];

const STATUS_OPTIONS: { value: PaymentStatus; dotClass: string }[] = [
  { value: 'pending', dotClass: 'bg-sky-500' },
  { value: 'processing', dotClass: 'bg-blue-500' },
  { value: 'paid', dotClass: 'bg-emerald-500' },
  { value: 'expired', dotClass: 'bg-zinc-400' },
  { value: 'failed', dotClass: 'bg-rose-500' },
  { value: 'cancelled', dotClass: 'bg-amber-500' },
];

export function KHQRControls({
  currency,
  theme,
  status,
  onCurrencyChange,
  onThemeChange,
  onStatusChange,
}: KHQRControlsProps) {
  return (
    <div className="grid gap-4 bg-card p-4 sm:grid-cols-3">
      <div>
        <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
          <CircleDollarSign className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          Currency
        </p>
        <div className="flex flex-wrap gap-1.5">
          {CURRENCY_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onCurrencyChange(option.value)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 font-mono text-xs font-medium transition-colors',
                currency === option.value ? 'bg-ink/10 text-ink' : 'bg-paper text-ink-soft hover:text-ink',
              )}
            >
              {option.icon}
              {option.value}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
          <Palette className="h-3.5 w-3.5 text-[#e1232e]" aria-hidden="true" />
          Theme
        </p>
        <div className="flex flex-wrap gap-1.5">
          {THEME_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onThemeChange(option.value)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 font-mono text-xs font-medium capitalize transition-colors',
                theme === option.value ? 'bg-ink/10 text-ink' : 'bg-paper text-ink-soft hover:text-ink',
              )}
            >
              <span className={cn('h-2.5 w-2.5 rounded-full', option.dotClass)} aria-hidden="true" />
              {option.value}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
          <Activity className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
          Status
        </p>
        <div className="flex flex-wrap gap-1.5">
          {STATUS_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onStatusChange(option.value)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 px-2 py-0.5 font-mono text-[11px] font-medium capitalize transition-colors',
                status === option.value ? 'bg-ink/10 text-ink' : 'bg-paper text-ink-soft hover:text-ink',
              )}
            >
              <span className={cn('h-1.5 w-1.5 rounded-full', option.dotClass)} aria-hidden="true" />
              {option.value}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
