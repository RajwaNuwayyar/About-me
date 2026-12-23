import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Initializes Lenis Smooth Scroll on fine-pointer desktop devices only.
 * On coarse-pointer touch devices (Android/iOS) or reduced motion, native
 * momentum scrolling drives ScrollTrigger directly with zero swipe lag.
 */
export function useLenisScroll({ paused = false, reducedMotion = false, isCoarsePointer = false } = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const onNativeScroll = () => {
      if (ScrollTrigger && typeof ScrollTrigger.update === 'function') {
        ScrollTrigger.update();
      }
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    if (reducedMotion || isCoarsePointer || typeof Lenis !== 'function') {
      lenisRef.current = null;
      return () => {
        window.removeEventListener('scroll', onNativeScroll);
      };
    }

    let lenis = null;
    let tickerFn = null;

    try {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.85,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', onNativeScroll);

      tickerFn = (time) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    } catch {
      lenisRef.current = null;
    }

    return () => {
      window.removeEventListener('scroll', onNativeScroll);
      if (tickerFn) {
        gsap.ticker.remove(tickerFn);
      }
      if (lenis && typeof lenis.destroy === 'function') {
        lenis.destroy();
      }
      lenisRef.current = null;
    };
  }, [reducedMotion, isCoarsePointer]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [paused]);

  const scrollToTop = useCallback(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { duration: 2.2 });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion]);

  return { lenisRef, scrollToTop };
}
