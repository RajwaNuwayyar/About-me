import { useEffect, useState } from 'react';

/**
 * Tracks debounced viewport dimensions and live prefers-reduced-motion state
 * so useGSAP() can cleanly rebuild camera scales & ScrollTrigger bounds on resize.
 */
export function useViewportResize(delay = 180) {
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    let timer = null;
    const handleResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setViewport((prev) => {
          const nextW = window.innerWidth;
          const nextH = window.innerHeight;
          if (prev.width === nextW && prev.height === nextH) return prev;
          return { width: nextW, height: nextH };
        });
      }, delay);
    };

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e) => {
      setReducedMotion(e.matches);
    };

    window.addEventListener('resize', handleResize);
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleMotionChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleMotionChange);
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handleMotionChange);
      } else if (typeof mediaQuery.removeListener === 'function') {
        mediaQuery.removeListener(handleMotionChange);
      }
    };
  }, [delay]);

  return { viewport, reducedMotion };
}
