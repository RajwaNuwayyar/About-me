import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { EMAIL_ADDRESS, SUBTITLES, TERMINAL_CMD } from './data/portfolio';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useViewportResize } from './hooks/useViewportResize';

import { IntroScene } from './components/IntroScene';
import { StudioScene } from './components/StudioScene';
import { WallScene } from './components/WallScene';
import { MobileWallActs } from './components/MobileWallActs';
import { LaptopScene } from './components/LaptopScene';
import { FinaleScene } from './components/FinaleScene';
import { SubtitleBar } from './components/SubtitleBar';
import { BookTooltip } from './components/BookTooltip';
import { LightboxModal } from './components/LightboxModal';
import { Toast } from './components/Toast';

if (gsap && typeof gsap.registerPlugin === 'function') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}
if (ScrollTrigger && typeof ScrollTrigger.config === 'function') {
  // Prevent iOS Safari / Android Chrome URL bar expand/collapse from recalculating pin offsets
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const SCENE_GROUNDS = [
  { max: 0.08, color: '#7da6b3' }, // Act 1 sky-teal
  { max: 0.17, color: '#2d4555' }, // Act 2 blueprint slate
  { max: 0.61, color: '#efe8dc' }, // Acts 2 color, 3 studio, 4 horizon/bookshelf, 5 day lounge
  { max: 0.72, color: '#282a34' }, // Act 5 twilight lounge
  { max: 0.88, color: '#0a111d' }, // Act 6 Laptop OS
  { max: 1.01, color: '#0a0a0a' }, // Act 7 matte-black finale
];

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function applyCamera(el, cam) {
  if (!el) return;
  const tx = (800 - cam.cx) * cam.scale;
  const ty = (450 - cam.cy) * cam.scale;
  gsap.set(el, { x: tx, y: ty, scale: cam.scale, force3D: true });
}

function computeDesktopCameraProfile(vw, vh, isMobileLandscape) {
  const containScale = Math.min(vw / 1600, vh / 900);

  if (isMobileLandscape) {
    return {
      deskZoomScale: Math.min(vw / 560, vh / 340),
      studioFullScale: containScale * 0.98,
      horizonStartCx: 800,
      horizonFullBleedScale: Math.max(vw / 544, vh / 306) * 1.05,
      wallShelfScale: containScale * 1.0,
      bookshelfScale: containScale * 1.02,
      loungeCx: 800,
      loungeScale: containScale * 1.0,
      laptopZoomScale: Math.min(Math.max((vw * 0.85) / 256, (vh * 0.72) / 154), 2.4),
    };
  }

  // Tablet & Desktop — exact approved Phase 1/2 framing (100% untouched)
  const wallFullScale = Math.max(containScale * 1.04, vh / 900);
  const targetScreenW = Math.min(vw * 0.92, 1140);
  const targetScreenH = Math.min(vh * 0.76, 650);

  return {
    deskZoomScale: Math.min(vw / 640, vh / 390),
    studioFullScale: Math.max(containScale * 1.03, vh / 920),
    horizonStartCx: 800,
    horizonFullBleedScale: Math.max(vw / 544, vh / 306) * 1.08,
    wallShelfScale: wallFullScale,
    bookshelfScale: wallFullScale,
    loungeCx: 800,
    loungeScale: wallFullScale,
    laptopZoomScale: Math.max(targetScreenW / 256, targetScreenH / 154),
  };
}

export default function App() {
  const runwayRef = useRef(null);
  const studioCameraRef = useRef(null);
  const wallCameraRef = useRef(null);
  const subtitleBarRef = useRef(null);
  const subtitleTextRef = useRef(null);
  const termTypedRef = useRef(null);
  const termOutputRef = useRef(null);
  const lastFocusedTriggerRef = useRef(null);

  const activeSubIndexRef = useRef(-1);
  const lastTypedLenRef = useRef(-1);
  const lastOutputShownRef = useRef(false);
  const lastGroundColorRef = useRef('');
  const bookTooltipVisibleRef = useRef(false);
  const toastTimerRef = useRef(null);

  const [activeModal, setActiveModal] = useState(null);
  const [bookTooltip, setBookTooltip] = useState({ book: null, visible: false, x: 0, y: 0 });
  const [toast, setToast] = useState({ message: 'Email copied to clipboard', visible: false });

  const { viewport, reducedMotion, isCoarsePointer } = useViewportResize(180);
  const isMobilePortraitView = viewport.width < 768;

  const { scrollToTop } = useLenisScroll({
    paused: Boolean(activeModal),
    reducedMotion,
    isCoarsePointer,
  });

  const hideBookTooltip = useCallback(() => {
    if (!bookTooltipVisibleRef.current) return;
    bookTooltipVisibleRef.current = false;
    setBookTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  const showBookTooltip = useCallback((bookKey, el) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clamp(rect.left + rect.width / 2, 132, window.innerWidth - 132);
    const y = Math.max(88, rect.top - 6);
    bookTooltipVisibleRef.current = true;
    setBookTooltip({ book: bookKey, visible: true, x, y });
  }, []);

  const toggleBookTooltip = useCallback((bookKey, el) => {
    if (!el) return;
    setBookTooltip((prev) => {
      if (prev.visible && prev.book === bookKey) {
        bookTooltipVisibleRef.current = false;
        return { ...prev, visible: false };
      }
      const rect = el.getBoundingClientRect();
      const x = clamp(rect.left + rect.width / 2, 132, window.innerWidth - 132);
      const y = Math.max(88, rect.top - 6);
      bookTooltipVisibleRef.current = true;
      return { book: bookKey, visible: true, x, y };
    });
  }, []);

  const openModal = useCallback(
    (key, triggerEl) => {
      lastFocusedTriggerRef.current = triggerEl || document.activeElement;
      hideBookTooltip();
      setActiveModal(key);
    },
    [hideBookTooltip]
  );

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2400);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      showToast(`Email copied: ${EMAIL_ADDRESS}`);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = EMAIL_ADDRESS;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        // Clipboard unavailable — silently fall through
      }
      showToast(`Email: ${EMAIL_ADDRESS}`);
    }
  }, [showToast]);

  // Dismiss book tooltip on outside click/tap or Escape
  useEffect(() => {
    const handleDocClick = (e) => {
      if (bookTooltipVisibleRef.current && !e.target?.closest?.('.hero-book')) {
        hideBookTooltip();
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        hideBookTooltip();
      }
    };
    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleEsc);
      window.clearTimeout(toastTimerRef.current);
    };
  }, [hideBookTooltip]);

  // Master 7-Act GSAP ScrollTrigger Choreography with gsap.matchMedia()
  useGSAP(
    () => {
      const runwayEl = runwayRef.current;
      const studioCameraEl = studioCameraRef.current;
      if (!runwayEl || !studioCameraEl) return;

      const sceneIntro = runwayEl.querySelector('#scene-intro');
      const sceneStudio = runwayEl.querySelector('#scene-studio');
      const sceneLaptop = runwayEl.querySelector('#scene-laptop');
      const sceneFinale = runwayEl.querySelector('#scene-finale');
      if (!sceneIntro || !sceneStudio || !sceneLaptop || !sceneFinale) return;

      const subtitleBarEl = subtitleBarRef.current;
      const subtitleTextEl = subtitleTextRef.current;
      const termTypedEl = termTypedRef.current;
      const termOutputEl = termOutputRef.current;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobilePortrait: '(max-width: 767px)',
          isMobileLandscape: '(max-height: 480px) and (min-width: 481px)',
          isTablet: '(min-width: 768px) and (max-width: 1023px) and (min-height: 481px)',
          isDesktop: '(min-width: 1024px) and (min-height: 481px)',
          isCoarse: '(pointer: coarse)',
          isReduced: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const conditions = context.conditions || {};
          const { isMobilePortrait, isMobileLandscape, isCoarse, isReduced } = conditions;
          const vw = window.innerWidth || viewport.width;
          const vh = window.innerHeight || viewport.height;

          activeSubIndexRef.current = -1;
          lastTypedLenRef.current = -1;
          lastOutputShownRef.current = false;
          lastGroundColorRef.current = '';

          const syncGroundColor = (p) => {
            let color = '#0a0a0a';
            for (let i = 0; i < SCENE_GROUNDS.length; i++) {
              if (p < SCENE_GROUNDS[i].max) {
                color = SCENE_GROUNDS[i].color;
                break;
              }
            }
            if (color !== lastGroundColorRef.current) {
              lastGroundColorRef.current = color;
              document.documentElement.style.backgroundColor = color;
              document.body.style.backgroundColor = color;
            }
          };

          const updateSubtitles = (p) => {
            if (!subtitleBarEl || !subtitleTextEl) return;

            if (p < 0.102 || p >= 0.872) {
              activeSubIndexRef.current = -1;
              subtitleBarEl.style.opacity = '0';
              subtitleBarEl.style.visibility = 'hidden';
              subtitleBarEl.setAttribute('aria-hidden', 'true');
              return;
            }

            let foundIdx = -1;
            let opacity = 0;

            for (let i = 0; i < SUBTITLES.length; i++) {
              const cue = SUBTITLES[i];
              if (p >= cue.start && p <= cue.end) {
                foundIdx = i;
                const fadeLen = Math.min(0.011, (cue.end - cue.start) * 0.22);
                const fadeIn = clamp((p - cue.start) / fadeLen, 0, 1);
                const fadeOut = clamp((cue.end - p) / fadeLen, 0, 1);
                opacity = Math.min(fadeIn, fadeOut);
                break;
              }
            }

            const text = foundIdx !== -1 ? SUBTITLES[foundIdx].text.trim() : '';

            // Strictly hide the ENTIRE pill whenever text is empty or opacity is near zero
            if (!text || opacity < 0.02) {
              subtitleBarEl.style.opacity = '0';
              subtitleBarEl.style.visibility = 'hidden';
              subtitleBarEl.setAttribute('aria-hidden', 'true');
              return;
            }

            if (foundIdx !== activeSubIndexRef.current) {
              activeSubIndexRef.current = foundIdx;
              subtitleTextEl.textContent = text;
            }
            const lift = (1 - opacity) * 6;
            subtitleBarEl.style.visibility = 'visible';
            subtitleBarEl.style.opacity = opacity.toFixed(3);
            subtitleBarEl.style.transform = `translateX(-50%) translateY(${lift.toFixed(1)}px)`;
            subtitleBarEl.setAttribute('aria-hidden', 'false');
          };

          const updateTerminalScrub = (p) => {
            if (!termTypedEl || !termOutputEl) return;

            const start = 0.852;
            const end = 0.872;
            const ratio = clamp((p - start) / (end - start), 0, 1);
            const charCount = Math.round(ratio * TERMINAL_CMD.length);

            if (charCount !== lastTypedLenRef.current) {
              lastTypedLenRef.current = charCount;
              termTypedEl.textContent = TERMINAL_CMD.slice(0, charCount);
            }

            const showOutput = p >= 0.874 && p < 0.883;
            if (showOutput !== lastOutputShownRef.current) {
              lastOutputShownRef.current = showOutput;
              termOutputEl.textContent = showOutput ? "rm: removing './contact-page'..." : '';
            }
          };

          // Defensive SVG stroke initialization for Acts 2–3
          const wirePaths = gsap.utils.toArray('#desk-wireframe .wire-path');
          if (wirePaths.length > 0) {
            gsap.set(wirePaths, { strokeDasharray: 1, strokeDashoffset: 1 });
          }
          const helloPath = runwayEl.querySelector('#hello-path');
          if (helloPath) {
            gsap.set(helloPath, { strokeDasharray: 1, strokeDashoffset: 1 });
          }
          gsap.set('#hello-dot', { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' });

          // Shared initial states (Acts 1–3, Sky Sweep, Acts 6–7)
          gsap.set(sceneIntro, { opacity: 1 });
          gsap.set('#intro-content', { opacity: 1, y: 0 });
          gsap.set(sceneStudio, { opacity: 0 });
          gsap.set('#studio-blueprint-bg', { opacity: 1 });
          gsap.set('#studio-room-bg', { opacity: 0 });
          gsap.set('#desk-wireframe', { opacity: 1 });
          gsap.set('#desk-color', { opacity: 0 });
          gsap.set('#studio-surroundings', { opacity: 0 });
          gsap.set('#sky-sweep', { opacity: 0, yPercent: 100 });

          gsap.set(sceneLaptop, { opacity: 0, scale: isMobilePortrait ? 0.9 : 1 });
          gsap.set('#win-man2', { opacity: 0, y: 24, scale: 0.95 });
          gsap.set('#win-ahmad', { opacity: 0, y: 28, scale: 0.95 });
          gsap.set('#win-yokbangun', { opacity: 0, y: 32, scale: 0.95 });
          gsap.set('#terminal-window', { opacity: 0, scale: 0.9, y: 20 });
          gsap.set('#glitch-flash', { opacity: 0 });
          gsap.set(sceneFinale, { opacity: 0 });
          gsap.set('.finale-inner', { opacity: 0, y: 12 });

          // Compute Studio camera scales (boosted ~18% on mobile portrait so studio & Polaroids look crisp)
          const desktopProfile = computeDesktopCameraProfile(vw, vh, isMobileLandscape);
          const mobileDeskScale = Math.min((vw * 0.9) / 360, (vh * 0.45) / 340);
          const mobileStudioScale = Math.min((vw * 1.07) / 1180, (vh * 0.56) / 720);

          const studioCam = {
            cx: 800,
            cy: 468,
            scale: isMobilePortrait ? mobileDeskScale : desktopProfile.deskZoomScale,
          };
          applyCamera(studioCameraEl, studioCam);

          // Master Timeline spanning exact 0 → 100 timeline units
          const masterTL = gsap.timeline({ defaults: { ease: 'none' } });

          // ACT 1 (0 → 10): Minimalist Intro Dissolve
          masterTL.to('#intro-content', { y: -72, opacity: 0, duration: 7.5, ease: 'power2.inOut' }, 1.2);
          masterTL.to(sceneStudio, { opacity: 1, duration: 4.5, ease: 'power1.inOut' }, 6.0);
          masterTL.to(sceneIntro, { opacity: 0, duration: 4.0, ease: 'power1.inOut' }, 6.5);

          // ACT 2 (10 → 24): Wireframe-to-Color Maker's Desk + Cursive "hello"
          if (wirePaths.length > 0) {
            masterTL.to(
              wirePaths,
              {
                strokeDashoffset: 0,
                duration: 4.2,
                stagger: { amount: 2.3, from: 'start' },
                ease: 'power2.out',
              },
              10.2
            );
          }
          masterTL.to('#desk-color', { opacity: 1, duration: 3.4, ease: 'power2.inOut' }, 16.4);
          masterTL.to('#studio-room-bg', { opacity: 1, duration: 3.6, ease: 'power2.inOut' }, 16.4);
          masterTL.to('#studio-blueprint-bg', { opacity: 0, duration: 3.6, ease: 'power2.inOut' }, 16.4);
          masterTL.to('#desk-wireframe', { opacity: 0, duration: 2.8, ease: 'power1.out' }, 17.5);
          if (helloPath) {
            masterTL.to(helloPath, { strokeDashoffset: 0, duration: 4.4, ease: 'power1.inOut' }, 18.8);
          }
          masterTL.to('#hello-dot', { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)' }, 23.0);

          // ACT 3 (24 → 38): Seamless Camera Zoom-Out — The Dual-World Studio
          masterTL.to(
            studioCam,
            {
              cx: 800,
              cy: 465,
              scale: isMobilePortrait ? mobileStudioScale : desktopProfile.studioFullScale,
              duration: 7.5,
              ease: 'power2.inOut',
              onUpdate: () => applyCamera(studioCameraEl, studioCam),
            },
            24.2
          );
          masterTL.to('#studio-surroundings', { opacity: 1, duration: 5.5, ease: 'power2.out' }, 25.4);

          // Atmospheric Sky Sweep Transition (36.5 → 40.5)
          masterTL.fromTo(
            '#sky-sweep',
            { yPercent: 100, opacity: 1 },
            { yPercent: 0, opacity: 1, duration: 2.6, ease: 'power2.inOut' },
            36.5
          );
          masterTL.set(sceneStudio, { opacity: 0 }, 38.9);
          masterTL.to('#sky-sweep', { yPercent: -100, opacity: 0, duration: 2.6, ease: 'power2.inOut' }, 39.0);

          // ==================================================================
          // ACTS 4 & 5 BRANCH: GPU-SAFE MOBILE PORTRAIT vs FULL DESKTOP WALL
          // ==================================================================
          let updateInteractiveLayers = () => {};

          if (isMobilePortrait) {
            const mobileWall = runwayEl.querySelector('#scene-mobile-wall');
            const mHorizon = runwayEl.querySelector('#m-act4-horizon');
            const mBookshelf = runwayEl.querySelector('#m-act4-bookshelf');
            const mLounge = runwayEl.querySelector('#m-act5-lounge');

            if (mobileWall && mHorizon && mBookshelf && mLounge) {
              gsap.set(mobileWall, { opacity: 0 });
              gsap.set(mHorizon, { opacity: 1, y: 0 });
              gsap.set('#m-horizon-card', { scale: 1.24, y: 26 });
              gsap.set('#m-upper-shelf', { opacity: 0, y: 34 });
              gsap.set('#m-clouds-back', { x: -24 });
              gsap.set('#m-clouds-front', { x: 22 });
              gsap.set('#m-balloon', { x: -12, y: 20 });

              gsap.set(mBookshelf, { opacity: 0, y: 52 });
              gsap.set(mLounge, { opacity: 0, y: 52, scale: 1 });
              gsap.set('#m-night-overlay', { opacity: 0 });
              gsap.set('#m-lamp-glow', { opacity: 0 });
              gsap.set('#m-table-glow', { opacity: 0 });
              gsap.set('#m-laptop-screen-glow', { opacity: 0.32 });

              masterTL.set(mobileWall, { opacity: 1 }, 38.7);

              // Act 4A (38.2 → 48.2): Solo Horizon drift → shrink cleanly into walnut frame + wooden shelf
              masterTL.to('#m-clouds-back', { x: 30, duration: 9.5, ease: 'none' }, 38.2);
              masterTL.to('#m-clouds-front', { x: -26, duration: 9.5, ease: 'none' }, 38.2);
              masterTL.to('#m-balloon', { x: 18, y: -26, duration: 9.5, ease: 'sine.inOut' }, 38.2);

              masterTL.to('#m-horizon-card', { scale: 1, y: 0, duration: 4.2, ease: 'power2.inOut' }, 42.6);
              masterTL.to('#m-upper-shelf', { opacity: 1, y: 0, duration: 3.4, ease: 'power2.out' }, 43.4);

              // Act 4B (48.4 → 55.2): Smooth vertical glide from shelf to portrait bookshelf
              masterTL.to(mHorizon, { y: -56, opacity: 0, duration: 3.2, ease: 'power2.inOut' }, 48.4);
              masterTL.to(mBookshelf, { y: 0, opacity: 1, duration: 3.4, ease: 'power2.out' }, 49.0);

              // Act 5 (55.0 → 70.0): Smooth vertical glide into solid CSS Cozy Lounge + Twilight Shift
              masterTL.to(mBookshelf, { y: -56, opacity: 0, duration: 3.2, ease: 'power2.inOut' }, 55.0);
              masterTL.to(mLounge, { y: 0, opacity: 1, duration: 3.4, ease: 'power2.out' }, 55.6);

              masterTL.to('#m-night-overlay', { opacity: 1, duration: 7.0, ease: 'power1.inOut' }, 61.2);
              masterTL.to('#m-lamp-glow', { opacity: 1, duration: 4.6, ease: 'power2.out' }, 63.0);
              masterTL.to('#m-laptop-screen-glow', { opacity: 1, duration: 4.4, ease: 'power2.out' }, 63.4);
              masterTL.to('#m-table-glow', { opacity: 0.9, duration: 4.6, ease: 'power2.out' }, 63.6);

              // Act 5 → Act 6 (70.0 → 75.7): GPU-safe gentle scale (max 1.42) + crisp crossfade to Rajwa OS
              masterTL.to(mLounge, { scale: 1.42, y: -26, duration: 4.8, ease: 'power2.inOut' }, 70.0);
              masterTL.to(sceneLaptop, { opacity: 1, scale: 1, duration: 2.2, ease: 'power2.out' }, 73.2);
              masterTL.to(mobileWall, { opacity: 0, duration: 1.4, ease: 'power1.out' }, 74.2);

              updateInteractiveLayers = (p) => {
                sceneIntro.style.pointerEvents = p < 0.09 ? 'auto' : 'none';
                sceneStudio.style.pointerEvents = p >= 0.235 && p < 0.385 ? 'auto' : 'none';
                mobileWall.style.pointerEvents = p >= 0.435 && p < 0.725 ? 'auto' : 'none';
                mHorizon.style.pointerEvents = p >= 0.435 && p < 0.49 ? 'auto' : 'none';
                mBookshelf.style.pointerEvents = p >= 0.49 && p < 0.56 ? 'auto' : 'none';
                mLounge.style.pointerEvents = p >= 0.56 && p < 0.725 ? 'auto' : 'none';
                sceneLaptop.style.pointerEvents = p >= 0.735 && p < 0.878 ? 'auto' : 'none';
                sceneFinale.style.pointerEvents = p >= 0.88 ? 'auto' : 'none';

                sceneIntro.style.visibility = p < 0.12 ? 'visible' : 'hidden';
                sceneStudio.style.visibility = p >= 0.04 && p < 0.41 ? 'visible' : 'hidden';
                mobileWall.style.visibility = p >= 0.36 && p < 0.765 ? 'visible' : 'hidden';
                sceneLaptop.style.visibility = p >= 0.72 && p < 0.89 ? 'visible' : 'hidden';
                sceneFinale.style.visibility = p >= 0.87 ? 'visible' : 'hidden';

                if ((p < 0.485 || p > 0.565) && bookTooltipVisibleRef.current) {
                  bookTooltipVisibleRef.current = false;
                  setBookTooltip((prev) => ({ ...prev, visible: false }));
                }
              };
            }
          } else {
            // DESKTOP / TABLET / MOBILE LANDSCAPE — Original Unified Continuous Wall SVG (Untouched!)
            const sceneWall = runwayEl.querySelector('#scene-wall');
            const wallCameraEl = wallCameraRef.current;

            if (sceneWall && wallCameraEl) {
              const wallCam = {
                cx: desktopProfile.horizonStartCx,
                cy: 335,
                scale: desktopProfile.horizonFullBleedScale,
              };
              applyCamera(wallCameraEl, wallCam);

              gsap.set(sceneWall, { opacity: 0 });
              gsap.set('#horizon-clouds-back', { x: -32 });
              gsap.set('#horizon-clouds-front', { x: 26 });
              gsap.set('#horizon-balloon', { x: -16, y: 26 });
              gsap.set('#night-ambient-overlay', { opacity: 0 });
              gsap.set('#lamp-light-cone', { opacity: 0 });
              gsap.set('#laptop-table-glow', { opacity: 0 });
              gsap.set('#lounge-laptop-screen-glow', { opacity: 0.25 });

              masterTL.set(sceneWall, { opacity: 1 }, 38.7);

              // ACT 4 (38 → 54)
              masterTL.to('#horizon-clouds-back', { x: 42, duration: 10.5, ease: 'none' }, 38.2);
              masterTL.to('#horizon-clouds-front', { x: -38, duration: 10.5, ease: 'none' }, 38.2);
              masterTL.to('#horizon-balloon', { x: 24, y: -34, duration: 10.5, ease: 'sine.inOut' }, 38.2);

              masterTL.to(
                wallCam,
                {
                  cx: 800,
                  cy: 416,
                  scale: desktopProfile.wallShelfScale,
                  duration: 4.5,
                  ease: 'power2.inOut',
                  onUpdate: () => applyCamera(wallCameraEl, wallCam),
                },
                43.0
              );

              masterTL.to(
                wallCam,
                {
                  cx: 800,
                  cy: 1368,
                  scale: desktopProfile.bookshelfScale,
                  duration: 4.6,
                  ease: 'power1.inOut',
                  onUpdate: () => applyCamera(wallCameraEl, wallCam),
                },
                48.4
              );

              // ACT 5 (54 → 70)
              masterTL.to(
                wallCam,
                {
                  cx: desktopProfile.loungeCx,
                  cy: 2385,
                  scale: desktopProfile.loungeScale,
                  duration: 5.0,
                  ease: 'power1.inOut',
                  onUpdate: () => applyCamera(wallCameraEl, wallCam),
                },
                55.0
              );

              masterTL.to('#night-ambient-overlay', { opacity: 0.58, duration: 7.4, ease: 'power1.inOut' }, 61.2);
              masterTL.to('#lamp-light-cone', { opacity: 0.9, duration: 4.8, ease: 'power2.out' }, 63.2);
              masterTL.to('#lounge-laptop-screen-glow', { opacity: 1, duration: 4.5, ease: 'power2.out' }, 63.6);
              masterTL.to('#laptop-table-glow', { opacity: 0.85, duration: 4.8, ease: 'power2.out' }, 63.8);

              // ACT 6 Zoom-In (70 → 75.7)
              masterTL.to(
                wallCam,
                {
                  cx: 780,
                  cy: 2487,
                  scale: desktopProfile.laptopZoomScale,
                  duration: 5.4,
                  ease: 'power2.inOut',
                  onUpdate: () => applyCamera(wallCameraEl, wallCam),
                },
                70.0
              );

              masterTL.to(sceneLaptop, { opacity: 1, duration: 2.0, ease: 'power1.inOut' }, 73.6);
              masterTL.set(sceneWall, { opacity: 0 }, 75.7);

              updateInteractiveLayers = (p) => {
                sceneIntro.style.pointerEvents = p < 0.09 ? 'auto' : 'none';
                sceneStudio.style.pointerEvents = p >= 0.235 && p < 0.385 ? 'auto' : 'none';
                sceneWall.style.pointerEvents = p >= 0.445 && p < 0.725 ? 'auto' : 'none';
                sceneLaptop.style.pointerEvents = p >= 0.735 && p < 0.878 ? 'auto' : 'none';
                sceneFinale.style.pointerEvents = p >= 0.88 ? 'auto' : 'none';

                sceneIntro.style.visibility = p < 0.12 ? 'visible' : 'hidden';
                sceneStudio.style.visibility = p >= 0.04 && p < 0.41 ? 'visible' : 'hidden';
                sceneWall.style.visibility = p >= 0.36 && p < 0.77 ? 'visible' : 'hidden';
                sceneLaptop.style.visibility = p >= 0.72 && p < 0.89 ? 'visible' : 'hidden';
                sceneFinale.style.visibility = p >= 0.87 ? 'visible' : 'hidden';

                if ((p < 0.47 || p > 0.575) && bookTooltipVisibleRef.current) {
                  bookTooltipVisibleRef.current = false;
                  setBookTooltip((prev) => ({ ...prev, visible: false }));
                }
              };
            }
          }

          // ACT 6 (75.8 → 88.2): Project OS Windows Cascade & Terminal Plot Twist
          masterTL.to('#win-man2', { opacity: 1, y: 0, scale: 1, duration: 2.4, ease: 'power3.out' }, 75.8);
          masterTL.to('#win-ahmad', { opacity: 1, y: 0, scale: 1, duration: 2.4, ease: 'power3.out' }, 78.6);
          masterTL.to('#win-yokbangun', { opacity: 1, y: 0, scale: 1, duration: 2.4, ease: 'power3.out' }, 81.4);

          masterTL.to(
            ['#win-man2', '#win-ahmad', '#win-yokbangun'],
            { opacity: 0.3, scale: 0.97, duration: 1.4, ease: 'power2.out' },
            84.3
          );
          masterTL.to('#terminal-window', { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 84.4);

          masterTL.to('#glitch-flash', { opacity: 0.92, duration: 0.14 }, 87.85);
          masterTL.to('#glitch-flash', { opacity: 0.18, duration: 0.1 }, 87.99);
          masterTL.to('#glitch-flash', { opacity: 1, duration: 0.12 }, 88.09);

          // ACT 7 (88.2 → 100): Instant Matte-Black Error Twist & Clean Contact Finale
          masterTL.set(sceneLaptop, { opacity: 0 }, 88.22);
          masterTL.set(sceneFinale, { opacity: 1 }, 88.22);
          masterTL.to('#glitch-flash', { opacity: 0, duration: 0.28 }, 88.24);
          masterTL.to('.finale-inner', { opacity: 1, y: 0, duration: 1.6, ease: 'power2.out' }, 88.35);

          masterTL.to({}, { duration: 10.0 }, 90.0);

          const trigger = ScrollTrigger.create({
            trigger: runwayEl,
            start: 'top top',
            end: 'bottom bottom',
            scrub: isReduced ? true : isCoarse ? 0.5 : 0.9,
            animation: masterTL,
            onUpdate: (self) => {
              const p = self.progress;
              syncGroundColor(p);
              updateInteractiveLayers(p);
              updateSubtitles(p);
              updateTerminalScrub(p);
            },
          });

          const syncNow = () => {
            const pNow = trigger.progress;
            syncGroundColor(pNow);
            updateInteractiveLayers(pNow);
            updateSubtitles(pNow);
            updateTerminalScrub(pNow);
          };
          syncNow();

          const rafId = window.requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            syncNow();
          });

          return () => {
            window.cancelAnimationFrame(rafId);
          };
        }
      );

      return () => {
        mm.revert();
      };
    },
    {
      scope: runwayRef,
      dependencies: [viewport.width, viewport.height, reducedMotion, isMobilePortraitView],
      revertOnUpdate: true,
    }
  );

  return (
    <>
      <main
        id="scroll-runway"
        ref={runwayRef}
        aria-label="Interactive illustrated story of Rajwa Nuwayyar Saif Lawahidz"
      >
        <div id="stage">
          <IntroScene />
          <StudioScene studioCameraRef={studioCameraRef} onOpenModal={openModal} />

          {/* Sky Sweep Transition Curtain (Act 3 → Act 4) */}
          <div id="sky-sweep" aria-hidden="true" />

          {isMobilePortraitView ? (
            <MobileWallActs
              activeBook={bookTooltip.visible ? bookTooltip.book : null}
              onOpenModal={openModal}
              onBookToggle={toggleBookTooltip}
            />
          ) : (
            <WallScene
              wallCameraRef={wallCameraRef}
              activeBook={bookTooltip.visible ? bookTooltip.book : null}
              onOpenModal={openModal}
              onBookHover={showBookTooltip}
              onBookLeave={hideBookTooltip}
              onBookToggle={toggleBookTooltip}
            />
          )}

          <LaptopScene
            onOpenModal={openModal}
            termTypedRef={termTypedRef}
            termOutputRef={termOutputRef}
          />

          <FinaleScene onCopyEmail={handleCopyEmail} onScrollTop={scrollToTop} />

          <SubtitleBar barRef={subtitleBarRef} textRef={subtitleTextRef} />
          <BookTooltip tooltip={bookTooltip} />
        </div>
      </main>

      <LightboxModal
        modalKey={activeModal}
        onClose={closeModal}
        triggerRef={lastFocusedTriggerRef}
      />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
