type OpenToWorkRibbonProps = {
  label?: string;
  className?: string;
};

export function OpenToWorkRibbon({ label = '#OpenToWork', className = '' }: OpenToWorkRibbonProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -left-16 bottom-6.5 flex h-7 w-52 rotate-45 items-center justify-center bg-open-to-work ${className}`}
    >
      <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white">{label}</span>
    </div>
  );
}
