'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import { GradeCardMiniPreview } from './GradeCardMiniPreview';
import { OrderStepperMiniPreview } from './OrderStepperMiniPreview';

const PRESETS = [5, 12.5, 25, 50];

export function BuildingComponentWorkbench({ slug }: { slug: string }) {
  const [usd, setUsd] = useState(12.5);

  if (slug === 'dual-currency-input') {
    const khr = Math.round(usd * 4050);
    return (
      <div className="bg-grid-paper p-6 sm:p-10">
        <div className="mx-auto max-w-sm space-y-4 rounded-2xl bg-card p-6">
          <div className="flex items-center justify-between font-mono text-xs text-ink-soft">
            <span>Interactive Draft</span>
            <span>1 USD = 4,050 ៛</span>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-paper px-4 py-3">
            <span className="font-sans text-lg font-bold text-ink-soft">$</span>
            <input
              type="number"
              min={0}
              step={0.5}
              value={usd}
              onChange={(e) => setUsd(Math.max(0, Number(e.target.value) || 0))}
              className="w-full bg-transparent font-sans text-2xl font-bold tabular-nums text-ink focus:outline-none!"
            />
            <span className="rounded bg-ink px-2 py-0.5 font-mono text-xs font-semibold text-paper">USD</span>
          </div>

          <p className="font-mono text-sm text-ink-soft">
            Converted: <strong className="text-ink">{khr.toLocaleString('en-US')} ៛ KHR</strong>
          </p>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setUsd(preset)}
                className={cn(
                  'cursor-pointer rounded-md px-3 py-1 font-mono text-xs transition-colors',
                  usd === preset ? 'bg-ink/10 text-ink' : 'bg-paper text-ink-soft hover:text-ink',
                )}
              >
                ${preset}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center bg-grid-paper p-8 sm:p-12">
      <div className="scale-110">
        {slug === 'webhook-order-stepper' ? <OrderStepperMiniPreview /> : <GradeCardMiniPreview />}
      </div>
    </div>
  );
}
