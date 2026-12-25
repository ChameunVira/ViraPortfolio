'use client';

import { KHQRBrandMark } from '../khqr/KHQRBrandMark';
import { SAMPLE_KHQR } from '../khqr/khqrConstants';
import { useGeneratedQR } from '../khqr/useGeneratedQR';

export function KHQRMiniPreview() {
  const svg = useGeneratedQR(SAMPLE_KHQR, 140);

  return (
    <div className="flex w-full max-w-[270px] overflow-hidden rounded-xl bg-white text-zinc-900">
      <div className="w-1.5 shrink-0 bg-[#e1232e]" aria-hidden="true" />
      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between bg-[#e1232e] px-3.5 py-2 text-white">
          <KHQRBrandMark className="h-3.5 w-auto" />
          <span className="font-mono text-[10px] font-semibold tracking-wider text-white/90">20:29</span>
        </div>

        <div className="flex items-center gap-3 p-3.5">
          <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-md bg-white p-0.5">
            {svg ? (
              <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
            ) : (
              <div className="h-full w-full animate-pulse rounded bg-zinc-100" />
            )}
            <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black text-[10px] font-bold text-white">
              $
            </span>
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              CHAMREUN VIRA
            </p>
            <p className="flex items-baseline gap-1 font-sans text-lg font-extrabold leading-none text-zinc-900">
              <span>$0.10</span>
              <span className="text-[10px] font-semibold text-zinc-500">USD</span>
            </p>
            <span className="inline-flex items-center gap-1.5 pt-0.5 font-sans text-[11px] font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Ready to scan
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
