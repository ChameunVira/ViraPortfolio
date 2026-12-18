'use client';

import { useEffect, useRef, type RefObject } from 'react';

interface UseDismissibleOptions<T extends HTMLElement = HTMLElement> {
  enabled: boolean;
  ref?: RefObject<T | null>;
  onDismiss?: () => void;
  returnFocusTo?: RefObject<HTMLElement | null>;
  keyMap?: Record<string, (event: KeyboardEvent) => void>;
}

export function useDismissible<T extends HTMLElement = HTMLElement>({
  enabled,
  ref,
  onDismiss,
  returnFocusTo,
  keyMap,
}: UseDismissibleOptions<T>) {
  const latestRef = useRef({ onDismiss, returnFocusTo, keyMap });
  latestRef.current = { onDismiss, returnFocusTo, keyMap };

  useEffect(() => {
    if (!enabled) return;

    function handlePointerDown(event: PointerEvent) {
      const container = ref?.current;
      if (container && !container.contains(event.target as Node)) {
        latestRef.current.onDismiss?.();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        latestRef.current.onDismiss?.();
        latestRef.current.returnFocusTo?.current?.focus();
        return;
      }

      const keyHandler = latestRef.current.keyMap?.[event.key];
      if (keyHandler) {
        keyHandler(event);
      }
    }

    if (ref) {
      document.addEventListener('pointerdown', handlePointerDown);
    }
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      if (ref) {
        document.removeEventListener('pointerdown', handlePointerDown);
      }
      
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled, ref]);
}
