import { ArrowLeftRight } from 'lucide-react';

export function CurrencyInputMiniPreview() {
  return (
    <div className="w-full max-w-[265px] rounded-xl bg-paper p-3.5 text-ink">
      <div className="flex items-center justify-between font-mono text-[11px] text-ink-soft">
        <span>Tender Amount</span>
        <span className="inline-flex items-center gap-1 text-pen">
          <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />1 USD = 4,050 ៛
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between rounded-lg bg-card px-3 py-2">
        <span className="font-sans text-lg font-bold tabular-nums text-ink">$12.50</span>
        <span className="rounded bg-ink px-2 py-0.5 font-mono text-[10px] font-semibold text-paper">USD</span>
      </div>

      <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-ink-soft">
        <span>≈ 50,625 ៛ KHR</span>
        <div className="flex gap-1">
          {['$5', '$10', '$20'].map((chip) => (
            <span key={chip} className="rounded bg-card px-1.5 py-0.5 text-[10px] text-ink">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
