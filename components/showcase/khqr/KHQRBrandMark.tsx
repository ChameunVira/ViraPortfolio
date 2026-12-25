import { KHQR_LOGO_PATHS } from './khqrConstants';

export function KHQRBrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 166 40" className={className} fill="none" role="img" aria-label="KHQR">
      {KHQR_LOGO_PATHS.map((d, i) => (
        <path key={i} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}
