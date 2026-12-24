'use client';
import { useEffect, useRef, useState } from 'react';

const SCROLLED_THRESHOLD_PX = 8;

export function useScrollProgress() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
      }
      setIsScrolled(window.scrollY > SCROLLED_THRESHOLD_PX);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return { isScrolled, progressBarRef };
}
