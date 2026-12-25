import type { ComponentStatus } from '@/data/componentTypes';
import { cn } from '@/lib/cn';

interface StatusPillProps {
  status: ComponentStatus;
  className?: string;
}

export function StatusPill({ status, className }: StatusPillProps) {
  const isReady = status === 'ready';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider',
        isReady
          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
          : 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          isReady ? 'bg-emerald-500' : 'animate-pulse bg-amber-500',
        )}
      />
      {isReady ? 'Ready' : 'Building'}
    </span>
  );
}
