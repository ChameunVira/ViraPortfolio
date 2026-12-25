'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { cn } from '@/lib/cn';
import { KHQRCardPreview } from './KHQRCardPreview';
import { KHQRCheckoutModal } from './KHQRCheckoutModal';
import { KHQRControls } from './KHQRControls';
import {
  SAMPLE_KHQR,
  TOTAL_COUNTDOWN_SECONDS,
  type CardTheme,
  type Currency,
  type PaymentStatus,
  type WorkbenchMode,
} from './khqrConstants';
import { useCountdownSeconds } from './useCountdownSeconds';
import { useGeneratedQR } from './useGeneratedQR';

export function KHQRWorkbench() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [status, setStatus] = useState<PaymentStatus>('pending');
  const [theme, setTheme] = useState<CardTheme>('khqr');
  const [mode, setMode] = useState<WorkbenchMode>('modal');

  const qrSvg = useGeneratedQR(SAMPLE_KHQR, 220);
  const { secondsLeft, reset } = useCountdownSeconds(TOTAL_COUNTDOWN_SECONDS);

  const cardNode = (
    <KHQRCardPreview qrSvg={qrSvg} currency={currency} status={status} theme={theme} secondsLeft={secondsLeft} />
  );

  return (
    <div className="space-y-4">
      <div className="bg-card p-4 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex bg-card p-1 font-mono text-xs">
            {(['modal', 'card'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={cn(
                  'cursor-pointer px-3 py-1 font-medium transition-colors',
                  mode === m ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink',
                )}
              >
                {m === 'modal' ? 'Checkout modal' : 'Card only'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              reset();
              setStatus('pending');
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 bg-card px-3 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset timer
          </button>
        </div>

        <div className="flex items-center justify-center py-2">
          {mode === 'modal' ? <KHQRCheckoutModal theme={theme} secondsLeft={secondsLeft} card={cardNode} /> : cardNode}
        </div>
      </div>

      <KHQRControls
        currency={currency}
        theme={theme}
        status={status}
        onCurrencyChange={setCurrency}
        onThemeChange={setTheme}
        onStatusChange={setStatus}
      />
    </div>
  );
}
