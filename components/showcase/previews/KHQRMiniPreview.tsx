'use client';

import { KHQRBrandMark } from '../khqr/KHQRBrandMark';
import { SAMPLE_KHQR } from '../khqr/khqrConstants';
import { useGeneratedQR } from '../khqr/useGeneratedQR';

export function KHQRMiniPreview() {
  const svg = useGeneratedQR(SAMPLE_KHQR, 140);

  return (
    <div className="mt-5 grid w-full max-w-67 grid-cols-[116px_minmax(0,1fr)] items-center gap-2.5 font-sans text-zinc-900">
      <div style={{ aspectRatio: '20 / 29' }} className="flex w-full flex-col overflow-hidden rounded-xl bg-zinc-100">
        <div className="relative flex shrink-0 items-center justify-center bg-[#e1232e] px-2 py-1.5 text-white">
          <KHQRBrandMark className="h-2.5 w-auto" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 right-0 h-0 w-0 border-b-[6px] border-r-8 border-b-transparent border-r-[#e1232e]"
          />
        </div>

        <div className="flex shrink-0 flex-col border-b border-dashed border-zinc-300/80 bg-zinc-50 px-2 pb-1 pt-1.5">
          <span className="truncate text-[6px] font-semibold uppercase tracking-wider text-zinc-400">
            CHAMREUN VIRA
          </span>
          <div className="flex items-baseline gap-1 tabular-nums">
            <span className="text-[11px] font-extrabold leading-tight text-zinc-900">$0.10</span>
            <span className="text-[6.5px] font-semibold uppercase text-zinc-400">USD</span>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center bg-zinc-50 p-1.5">
          <div className="relative aspect-square w-full max-w-18 overflow-hidden rounded bg-white p-0.5">
            {svg ? (
              <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
            ) : (
              <div className="h-full w-full animate-pulse rounded bg-zinc-100" />
            )}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 flex h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-black text-[7px] font-bold text-white"
            >
              $
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between bg-zinc-900 px-2 py-1 font-mono text-[6.5px] text-zinc-200">
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            SVG
          </span>
          <span className="text-zinc-400">20:29</span>
        </div>
      </div>

      {/* Right: stacked feature micro-tiles */}
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex items-center justify-between gap-1 rounded-lg bg-zinc-100 px-2.5 py-1.5">
          <div className="flex items-center gap-1 font-mono text-[8px] font-bold">
            <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-white">USD</span>
            <span className="rounded bg-white px-1.5 py-0.5 text-zinc-500">KHR</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e1232e]" title="KHQR" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-900" title="Dark" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" title="Minimal" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-zinc-100 px-2.5 py-1.5 font-mono text-[8px]">
          <span className="inline-flex items-center gap-1 text-zinc-700">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
            Wait
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Paid
          </span>
          <span className="inline-flex items-center gap-1 text-rose-600">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Exp
          </span>
        </div>

        <div className="rounded-lg bg-zinc-900 px-2.5 py-2 text-white">
          <div className="flex items-center justify-between font-mono text-[8px]">
            <span className="text-zinc-400">Countdown</span>
            <span className="font-bold tabular-nums">04:59</span>
          </div>
          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-zinc-700">
            <div className="h-full w-3/4 rounded-full bg-sky-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
