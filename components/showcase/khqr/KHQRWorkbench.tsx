'use client';

import { useState } from 'react';
import { CreditCard, LayoutPanelLeft, RotateCcw } from 'lucide-react';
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
      <div className="bg-white p-4 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex bg-card p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setMode('modal')}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 px-3 py-1 font-medium transition-colors',
                mode === 'modal' ? 'bg-ink/10 text-ink' : 'text-ink-soft hover:bg-paper hover:text-ink',
              )}
            >
              Checkout modal
            </button>
            <button
              type="button"
              onClick={() => setMode('card')}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 px-3 py-1 font-medium transition-colors',
                mode === 'card' ? 'bg-ink/10 text-ink' : 'text-ink-soft hover:bg-paper hover:text-ink',
              )}
            >
              Card only
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              reset();
              setStatus('pending');
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 bg-card px-3 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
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
