'use client';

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

const CURRENCIES: Currency[] = ['USD', 'KHR'];
const THEMES: CardTheme[] = ['khqr', 'light', 'dark', 'minimal'];
const STATUSES: PaymentStatus[] = ['pending', 'processing', 'paid', 'expired', 'failed', 'cancelled'];

function ControlGroup<T extends string>({
  label,
  options,
  value,
  activeClassName = 'bg-ink text-paper',
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  activeClassName?: string;
  onChange: (next: T) => void;
}) {
  return (
    <div>
      <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              'cursor-pointer px-2.5 py-1 font-mono text-xs font-medium capitalize transition-colors',
              value === option ? activeClassName : 'bg-paper text-ink-soft hover:text-ink',
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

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
      <ControlGroup label="Currency" options={CURRENCIES} value={currency} onChange={onCurrencyChange} />
      <ControlGroup
        label="Theme"
        options={THEMES}
        value={theme}
        activeClassName="bg-pen text-paper"
        onChange={onThemeChange}
      />
      <ControlGroup label="Status" options={STATUSES} value={status} onChange={onStatusChange} />
    </div>
  );
}
