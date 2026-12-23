import { useEffect, useState } from 'react';

function readMediaMatch(query) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  try {
    return window.matchMedia(query).matches;
  } catch {
    return false;
  }
}

function subscribeMediaQuery(query, handler) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  try {
    const mq = window.matchMedia(query);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
    if (typeof mq.addListener === 'function') {
      mq.addListener(handler);
      return () => mq.removeListener(handler);
    }
  } catch {
    return () => {};
  }
  return () => {};
}

/**
 * Tracks debounced viewport dimensions (ignoring small vertical mobile URL-bar jitter),
 * live prefers-reduced-motion state, and coarse-pointer (touch) detection.
 */
export function useViewportResize(delay = 180) {
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  const [reducedMotion, setReducedMotion] = useState(() =>
    readMediaMatch('(prefers-reduced-motion: reduce)')
  );

  const [isCoarsePointer, setIsCoarsePointer] = useState(() =>
    readMediaMatch('(pointer: coarse)')
  );

  useEffect(() => {
    let timer = null;
    const handleResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setViewport((prev) => {
          const nextW = window.innerWidth;
          const nextH = window.innerHeight;
          const widthChanged = prev.width !== nextW;
          const heightJumped = Math.abs(nextH - prev.height) > 120;
          // Ignore vertical address-bar expand/collapse on mobile to prevent scroll jumps
          if (!widthChanged && !heightJumped) return prev;
          return { width: nextW, height: nextH };
        });
      }, delay);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    const unsubMotion = subscribeMediaQuery('(prefers-reduced-motion: reduce)', (e) => {
      setReducedMotion(e.matches);
    });
    const unsubPointer = subscribeMediaQuery('(pointer: coarse)', (e) => {
      setIsCoarsePointer(e.matches);
    });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      unsubMotion();
      unsubPointer();
    };
  }, [delay]);

  return { viewport, reducedMotion, isCoarsePointer };
}
