import { CheckCircle2, ShieldCheck } from 'lucide-react';

const STEPS = [
  { label: 'Order #0194 placed', time: '11:12', done: true },
  { label: 'KHQR payment received', time: '11:13', done: true },
  { label: 'HMAC webhook verified', time: 'now', done: false },
];

export function OrderStepperMiniPreview() {
  return (
    <div className="w-full max-w-[265px] rounded-xl bg-paper p-3.5 text-ink">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-ink">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          Settlement Trace
        </span>
        <span className="font-mono text-[10px] text-emerald-600">200 OK</span>
      </div>

      <div className="space-y-2">
        {STEPS.map((step) => (
          <div key={step.label} className="flex items-center justify-between gap-2 font-sans text-xs">
            <span className="flex items-center gap-2 text-ink">
              {step.done ? (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-sky-500" aria-hidden="true" />
              )}
              <span className="truncate">{step.label}</span>
            </span>
            <span className="font-mono text-[10px] text-ink-soft">{step.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
