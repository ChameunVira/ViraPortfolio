'use client';

import { Ban, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { KHQRBrandMark } from './KHQRBrandMark';
import {
  formatClock,
  formatMoney,
  getCurrencySymbol,
  STATUS_META,
  type CardTheme,
  type Currency,
  type PaymentStatus,
} from './khqrConstants';

interface KHQRCardPreviewProps {
  qrSvg: string;
  currency: Currency;
  status: PaymentStatus;
  theme: CardTheme;
  secondsLeft: number;
}

function StatusIcon({ status }: { status: PaymentStatus }) {
  switch (status) {
    case 'pending':
    case 'processing':
      return (
        <span
          aria-hidden="true"
          className="h-3 w-3 animate-spin rounded-full border-2 border-sky-200 border-t-sky-500"
        />
      );
    case 'paid':
      return <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />;
    case 'expired':
      return <Clock className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />;
    case 'failed':
      return <XCircle className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />;
    case 'cancelled':
      return <Ban className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />;
  }
}

export function KHQRCardPreview({ qrSvg, currency, status, theme, secondsLeft }: KHQRCardPreviewProps) {
  const isDark = theme === 'dark';
  const amount = currency === 'USD' ? 0.1 : 4000;
  const statusInfo = STATUS_META[status];

  const headerClass =
    theme === 'khqr'
      ? 'bg-[#e1232e] text-white'
      : isDark
        ? 'bg-zinc-800 text-zinc-50'
        : theme === 'minimal'
          ? 'border-b border-zinc-200 bg-transparent text-zinc-900'
          : 'bg-zinc-100 text-zinc-900';

  const statusClass = status === 'pending' ? (isDark ? 'text-zinc-300' : 'text-zinc-600') : statusInfo.className;
  const mutedTextClass = isDark ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <div
      style={{ aspectRatio: '20 / 29' }}
      className={cn(
        'relative flex w-full max-w-67.5 flex-col overflow-hidden rounded-2xl font-sans shadow transition-colors',
        isDark ? 'bg-zinc-900 text-zinc-50' : 'bg-white text-zinc-900',
      )}
    >
      <div className={cn('relative flex shrink-0 items-center justify-center px-5 py-3', headerClass)}>
        <KHQRBrandMark className="h-4.5 w-auto" />
        {theme === 'khqr' && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3.5 right-0 h-0 w-0 border-b-14 border-r-18 border-b-transparent border-r-[#e1232e]"
          />
        )}
      </div>

      <div
        className={cn(
          'flex shrink-0 flex-col gap-0.5 border-b border-dashed px-5 pb-2.5 pt-3.5',
          isDark ? 'border-zinc-700' : 'border-zinc-300',
        )}
      >
        <span className={cn('truncate text-[11px] font-semibold uppercase tracking-wide', mutedTextClass)}>
          CHAMREUN VIRA
        </span>
        <div className="flex items-baseline gap-1.5 tabular-nums">
          <span className="text-xl font-extrabold leading-tight">{formatMoney(amount, currency)}</span>
          <span className={cn('text-[11px] font-semibold uppercase', mutedTextClass)}>{currency}</span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-4 py-3 [container-type:size]">
        <div className="relative size-[min(100cqw,100cqh,12rem)] shrink-0 overflow-hidden rounded-lg bg-white p-1.5">
          {qrSvg ? (
            <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: qrSvg }} />
          ) : (
            <div className="h-full w-full animate-pulse rounded bg-zinc-100" />
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-black text-sm font-bold text-white"
          >
            {getCurrencySymbol(currency)}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-center gap-2 px-4 pb-3.5 pt-1">
        <span
          role="status"
          aria-live="polite"
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium',
            statusClass,
          )}
        >
          <StatusIcon status={status} />
          {statusInfo.label}
        </span>
        <span role="timer" className={cn('font-mono text-[11px] font-semibold tabular-nums', mutedTextClass)}>
          {formatClock(secondsLeft)}
        </span>
      </div>
    </div>
  );
}
