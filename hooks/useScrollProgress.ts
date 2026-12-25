'use client';
import { useEffect, useRef, useState } from 'react';

const SCROLLED_THRESHOLD_PX = 8;

export function useScrollProgress() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const documentElement = document.documentElement;
    let scrollableHeight = 0;
    let scheduledFrame: number | null = null;

    const updateProgress = () => {
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
      }
      const nextIsScrolled = window.scrollY > SCROLLED_THRESHOLD_PX;
      setIsScrolled((current) => (current === nextIsScrolled ? current : nextIsScrolled));
    };

    const measureScrollableHeight = () => {
      scrollableHeight = Math.max(0, documentElement.scrollHeight - window.innerHeight);
      updateProgress();
    };

    const scheduleProgressUpdate = () => {
      if (scheduledFrame !== null) return;
      scheduledFrame = window.requestAnimationFrame(() => {
        scheduledFrame = null;
        updateProgress();
      });
    };

    const resizeObserver = new ResizeObserver(measureScrollableHeight);
    resizeObserver.observe(documentElement);
    if (document.body) resizeObserver.observe(document.body);

    measureScrollableHeight();
    window.addEventListener('scroll', scheduleProgressUpdate, { passive: true });
    window.addEventListener('resize', measureScrollableHeight);

    return () => {
      if (scheduledFrame !== null) window.cancelAnimationFrame(scheduledFrame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleProgressUpdate);
      window.removeEventListener('resize', measureScrollableHeight);
    };
  }, []);

  return { isScrolled, progressBarRef };
}
