'use client';

import type { ReactNode } from 'react';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatClock, TOTAL_COUNTDOWN_SECONDS, type CardTheme } from './khqrConstants';

interface KHQRCheckoutModalProps {
  theme: CardTheme;
  secondsLeft: number;
  card: ReactNode;
}

const BAKONG_STEPS = ['Open Bakong App', 'Tap "QR PAY"', 'Scan the KHQR code', 'Confirm and Done'];
const BANK_STEPS = ['Open any Mobile Banking App that supports KHQR', 'Scan QR Code', 'Confirm and Done'];

export function KHQRCheckoutModal({ theme, secondsLeft, card }: KHQRCheckoutModalProps) {
  const isDark = theme === 'dark';
  const progressPct = Math.max(0, Math.min(100, (secondsLeft / TOTAL_COUNTDOWN_SECONDS) * 100));
  const stepListClass = cn('list-decimal space-y-1.5 pl-5 text-sm', isDark ? 'text-zinc-300' : 'text-zinc-600');

  return (
    <div
      className={cn(
        'grid w-full shadow max-w-170 gap-6 rounded-2xl p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:p-7',
        isDark ? 'bg-zinc-950 text-zinc-50' : 'bg-white text-zinc-900',
      )}
    >
      <div className="flex justify-center">{card}</div>

      <div className="flex h-full flex-col justify-between gap-5 font-sans">
        <div>
          <h3 className="text-xl font-bold tracking-tight">How to make payment?</h3>
          <ol className={cn('mt-3', stepListClass)}>
            {BAKONG_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <div className="my-3.5 flex items-center gap-3 text-xs text-zinc-400">
            <span className={cn('h-px flex-1', isDark ? 'bg-zinc-800' : 'bg-zinc-200')} />
            or
            <span className={cn('h-px flex-1', isDark ? 'bg-zinc-800' : 'bg-zinc-200')} />
          </div>

          <ol className={stepListClass}>
            {BANK_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="space-y-3">
          <div className={cn('h-1.5 w-full overflow-hidden rounded-full', isDark ? 'bg-zinc-800' : 'bg-zinc-200')}>
            <div
              className="h-full rounded-full bg-sky-500 transition-[width] duration-700 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium tabular-nums',
                isDark ? 'bg-zinc-900 text-zinc-200' : 'bg-zinc-100 text-zinc-700',
              )}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatClock(secondsLeft)}
            </span>
            <span className={cn('text-xs font-medium', isDark ? 'text-zinc-400' : 'text-zinc-500')}>
              KHQR | Scan, Pay, Done
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
