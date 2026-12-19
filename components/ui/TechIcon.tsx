'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';

interface TechIconProps {
  src?: string;
  label: string;
  size?: number;
  className?: string;
}

export function TechIcon({ src, label, size = 14, className }: TechIconProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span
        aria-hidden="true"
        className={cn('inline-block shrink-0 border border-ink/20 bg-ink/25', className)}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      aria-label={label}
      className={cn('shrink-0 object-contain', className)}
      style={{ width: size, height: size }}
    />
  );
}
