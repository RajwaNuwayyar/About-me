import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Initializes Lenis Smooth Scroll tightly synced with GSAP's ticker and ScrollTrigger.
 * Cleans up safely under React 19 StrictMode so no duplicate RAF loops ever spawn.
 */
export function useLenisScroll({ paused = false, reducedMotion = false } = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const onNativeScroll = () => {
      ScrollTrigger.update();
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    if (reducedMotion) {
      lenisRef.current = null;
      return () => {
        window.removeEventListener('scroll', onNativeScroll);
      };
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('scroll', onNativeScroll);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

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
