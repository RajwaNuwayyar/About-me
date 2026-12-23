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
import { LaptopScene } from './components/LaptopScene';
import { FinaleScene } from './components/FinaleScene';
import { SubtitleBar } from './components/SubtitleBar';
import { BookTooltip } from './components/BookTooltip';
import { LightboxModal } from './components/LightboxModal';
import { Toast } from './components/Toast';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function applyCamera(el, cam) {
  if (!el) return;
  const tx = (800 - cam.cx) * cam.scale;
  const ty = (450 - cam.cy) * cam.scale;
  gsap.set(el, { x: tx, y: ty, scale: cam.scale, force3D: true });
}

function computeResponsiveScales(vw, vh) {
  const isNarrow = vw < 768;

  const containScale = Math.min(vw / 1600, vh / 900);
  const studioFullScale = isNarrow ? Math.max(containScale, vw / 1180) : Math.max(containScale * 1.03, vh / 920);
  const deskZoomScale = isNarrow ? Math.max(vw / 420, 0.85) : Math.min(vw / 640, vh / 390);

  const horizonFullBleedScale = Math.max(vw / 544, vh / 306) * 1.08;
  const wallFullScale = isNarrow ? Math.max(containScale, vw / 1080) : Math.max(containScale * 1.04, vh / 900);

  const targetScreenW = Math.min(vw * 0.92, 1140);
  const targetScreenH = Math.min(vh * 0.76, 650);
  const laptopZoomScale = isNarrow
    ? Math.max(targetScreenW / 256, (vh * 0.42) / 154)
    : Math.max(targetScreenW / 256, targetScreenH / 154);

  return {
    studioFullScale,
    deskZoomScale,
    horizonFullBleedScale,
    wallFullScale,
    laptopZoomScale,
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
  const bookTooltipVisibleRef = useRef(false);
  const toastTimerRef = useRef(null);

  const [activeModal, setActiveModal] = useState(null);
  const [bookTooltip, setBookTooltip] = useState({ book: null, visible: false, x: 0, y: 0 });
  const [toast, setToast] = useState({ message: 'Email copied to clipboard', visible: false });

  const { viewport, reducedMotion } = useViewportResize(180);
  const { scrollToTop } = useLenisScroll({ paused: Boolean(activeModal), reducedMotion });

  const hideBookTooltip = useCallback(() => {
    if (!bookTooltipVisibleRef.current) return;
    bookTooltipVisibleRef.current = false;
    setBookTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  const showBookTooltip = useCallback((bookKey, el) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clamp(rect.left + rect.width / 2, 140, window.innerWidth - 140);
    const y = Math.max(84, rect.top - 6);
    bookTooltipVisibleRef.current = true;
    setBookTooltip({ book: bookKey, visible: true, x, y });
  }, []);

  const toggleBookTooltip = useCallback(
    (bookKey, el) => {
      setBookTooltip((prev) => {
        if (prev.visible && prev.book === bookKey) {
          bookTooltipVisibleRef.current = false;
          return { ...prev, visible: false };
        }
        const rect = el.getBoundingClientRect();
        const x = clamp(rect.left + rect.width / 2, 140, window.innerWidth - 140);
        const y = Math.max(84, rect.top - 6);
        bookTooltipVisibleRef.current = true;
        return { book: bookKey, visible: true, x, y };
      });
    },
    []
  );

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
      const temp = document.createElement('textarea');
      temp.value = EMAIL_ADDRESS;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      showToast(`Email copied: ${EMAIL_ADDRESS}`);
    }
  }, [showToast]);

  // Dismiss book tooltip on outside click or Escape
  useEffect(() => {
    const handleDocClick = (e) => {
      if (bookTooltipVisibleRef.current && !e.target.closest('.hero-book')) {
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

  // Master 7-Act GSAP ScrollTrigger Choreography
  useGSAP(
    () => {
      const runwayEl = runwayRef.current;
      const studioCameraEl = studioCameraRef.current;
      const wallCameraEl = wallCameraRef.current;
      const subtitleBarEl = subtitleBarRef.current;
      const subtitleTextEl = subtitleTextRef.current;
      const termTypedEl = termTypedRef.current;
      const termOutputEl = termOutputRef.current;

      const sceneIntro = runwayEl.querySelector('#scene-intro');
      const sceneStudio = runwayEl.querySelector('#scene-studio');
      const sceneWall = runwayEl.querySelector('#scene-wall');
      const sceneLaptop = runwayEl.querySelector('#scene-laptop');
      const sceneFinale = runwayEl.querySelector('#scene-finale');

      const S = computeResponsiveScales(viewport.width, viewport.height);
      const studioCam = { cx: 800, cy: 468, scale: S.deskZoomScale };
      const wallCam = { cx: 800, cy: 335, scale: S.horizonFullBleedScale };

      // Reset ref guards on rebuild so initial state renders cleanly
      activeSubIndexRef.current = -1;
      lastTypedLenRef.current = -1;
      lastOutputShownRef.current = false;

      const updateInteractiveLayers = (p) => {
        sceneIntro.style.pointerEvents = p < 0.09 ? 'auto' : 'none';
        sceneStudio.style.pointerEvents = p >= 0.235 && p < 0.385 ? 'auto' : 'none';
        sceneWall.style.pointerEvents = p >= 0.445 && p < 0.725 ? 'auto' : 'none';
        sceneLaptop.style.pointerEvents = p >= 0.735 && p < 0.878 ? 'auto' : 'none';
        sceneFinale.style.pointerEvents = p >= 0.88 ? 'auto' : 'none';

        if ((p < 0.47 || p > 0.575) && bookTooltipVisibleRef.current) {
          bookTooltipVisibleRef.current = false;
          setBookTooltip((prev) => ({ ...prev, visible: false }));
        }
      };

      const updateSubtitles = (p) => {
        if (!subtitleBarEl || !subtitleTextEl) return;

        if (p < 0.102 || p >= 0.872) {
          if (activeSubIndexRef.current !== -1) {
            activeSubIndexRef.current = -1;
          }
          subtitleBarEl.style.opacity = '0';
          subtitleBarEl.style.transform = 'translateX(-50%) translateY(8px)';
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

        if (foundIdx !== -1) {
          if (foundIdx !== activeSubIndexRef.current) {
            activeSubIndexRef.current = foundIdx;
            subtitleTextEl.textContent = SUBTITLES[foundIdx].text;
          }
          const lift = (1 - opacity) * 6;
          subtitleBarEl.style.opacity = opacity.toFixed(3);
          subtitleBarEl.style.transform = `translateX(-50%) translateY(${lift.toFixed(1)}px)`;
        } else {
          subtitleBarEl.style.opacity = '0';
          subtitleBarEl.style.transform = 'translateX(-50%) translateY(6px)';
        }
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

      // Reset initial SVG stroke states
      const wirePaths = gsap.utils.toArray('#desk-wireframe .wire-path');
      gsap.set(wirePaths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set('#hello-path', { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set('#hello-dot', { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' });

      // Initial scene states
      gsap.set('#scene-intro', { opacity: 1 });
      gsap.set('#intro-content', { opacity: 1, y: 0 });
      gsap.set('#scene-studio', { opacity: 0 });
      gsap.set('#studio-blueprint-bg', { opacity: 1 });
      gsap.set('#studio-room-bg', { opacity: 0 });
      gsap.set('#desk-wireframe', { opacity: 1 });
      gsap.set('#desk-color', { opacity: 0 });
      gsap.set('#studio-surroundings', { opacity: 0 });

      gsap.set('#sky-sweep', { opacity: 0, yPercent: 100 });
      gsap.set('#scene-wall', { opacity: 0 });
      gsap.set('#horizon-clouds-back', { x: -32 });
      gsap.set('#horizon-clouds-front', { x: 26 });
      gsap.set('#horizon-balloon', { x: -16, y: 26 });
      gsap.set('#night-ambient-overlay', { opacity: 0 });
      gsap.set('#lamp-light-cone', { opacity: 0 });
      gsap.set('#laptop-table-glow', { opacity: 0 });
      gsap.set('#lounge-laptop-screen-glow', { opacity: 0.25 });

      gsap.set('#scene-laptop', { opacity: 0 });
      gsap.set('#win-man2', { opacity: 0, y: 34, scale: 0.92 });
      gsap.set('#win-ahmad', { opacity: 0, y: 38, scale: 0.92 });
      gsap.set('#win-yokbangun', { opacity: 0, y: 42, scale: 0.92 });
      gsap.set('#terminal-window', { opacity: 0, scale: 0.88, y: 22 });
      gsap.set('#glitch-flash', { opacity: 0 });
      gsap.set('#scene-finale', { opacity: 0 });
      gsap.set('.finale-inner', { opacity: 0, y: 12 });

      applyCamera(studioCameraEl, studioCam);
      applyCamera(wallCameraEl, wallCam);

      // Master Timeline spanning exact 0 → 100 timeline units
      const masterTL = gsap.timeline({ defaults: { ease: 'none' } });

      // ACT 1 (0 → 10): Minimalist Intro Dissolve
      masterTL.to('#intro-content', { y: -72, opacity: 0, duration: 7.5, ease: 'power2.inOut' }, 1.2);
      masterTL.to('#scene-studio', { opacity: 1, duration: 4.5, ease: 'power1.inOut' }, 6.0);
      masterTL.to('#scene-intro', { opacity: 0, duration: 4.0, ease: 'power1.inOut' }, 6.5);

      // ACT 2 (10 → 24): Wireframe-to-Color Maker's Desk + Cursive "hello"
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
      masterTL.to('#desk-color', { opacity: 1, duration: 3.4, ease: 'power2.inOut' }, 16.4);
      masterTL.to('#studio-room-bg', { opacity: 1, duration: 3.6, ease: 'power2.inOut' }, 16.4);
      masterTL.to('#studio-blueprint-bg', { opacity: 0, duration: 3.6, ease: 'power2.inOut' }, 16.4);
      masterTL.to('#desk-wireframe', { opacity: 0, duration: 2.8, ease: 'power1.out' }, 17.5);
      masterTL.to('#hello-path', { strokeDashoffset: 0, duration: 4.4, ease: 'power1.inOut' }, 18.8);
      masterTL.to('#hello-dot', { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)' }, 23.0);

      // ACT 3 (24 → 38): Seamless Camera Zoom-Out — The Dual-World Studio
      masterTL.to(
        studioCam,
        {
          cx: 800,
          cy: 465,
          scale: S.studioFullScale,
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
      masterTL.set('#scene-wall', { opacity: 1 }, 38.7);
      masterTL.set('#scene-studio', { opacity: 0 }, 38.9);
      masterTL.to('#sky-sweep', { yPercent: -100, opacity: 0, duration: 2.6, ease: 'power2.inOut' }, 39.0);

      // ACT 4 (38 → 54): Golden-Hour Horizon → Match-Cut Pull-Back → Bookshelf Pan
      masterTL.to('#horizon-clouds-back', { x: 42, duration: 10.5, ease: 'none' }, 38.2);
      masterTL.to('#horizon-clouds-front', { x: -38, duration: 10.5, ease: 'none' }, 38.2);
      masterTL.to('#horizon-balloon', { x: 24, y: -34, duration: 10.5, ease: 'sine.inOut' }, 38.2);

      masterTL.to(
        wallCam,
        {
          cx: 800,
          cy: 416,
          scale: S.wallFullScale,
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
          scale: S.wallFullScale,
          duration: 4.6,
          ease: 'power1.inOut',
          onUpdate: () => applyCamera(wallCameraEl, wallCam),
        },
        48.4
      );

      // ACT 5 (54 → 70): Continuous Pan to Cozy Lounge + Day-to-Night Lighting Shift
      masterTL.to(
        wallCam,
        {
          cx: 800,
          cy: 2385,
          scale: S.wallFullScale,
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

      // ACT 6 (70 → 88): Zoom-In to Laptop Screen → 3 OS Windows → Terminal Twist
      masterTL.to(
        wallCam,
        {
          cx: 780,
          cy: 2487,
          scale: S.laptopZoomScale,
          duration: 5.4,
          ease: 'power2.inOut',
          onUpdate: () => applyCamera(wallCameraEl, wallCam),
        },
        70.0
      );

      masterTL.to('#scene-laptop', { opacity: 1, duration: 2.0, ease: 'power1.inOut' }, 73.6);
      masterTL.set('#scene-wall', { opacity: 0 }, 75.7);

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

      // ACT 7 (88 → 100): Instant Matte-Black Error Twist & Clean Contact Finale
      masterTL.set('#scene-laptop', { opacity: 0 }, 88.22);
      masterTL.set('#scene-finale', { opacity: 1 }, 88.22);
      masterTL.to('#glitch-flash', { opacity: 0, duration: 0.28 }, 88.24);
      masterTL.to('.finale-inner', { opacity: 1, y: 0, duration: 1.6, ease: 'power2.out' }, 88.35);

      masterTL.to({}, { duration: 10.0 }, 90.0);

      const trigger = ScrollTrigger.create({
        trigger: runwayEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reducedMotion ? true : 0.9,
        animation: masterTL,
        onUpdate: (self) => {
          const p = self.progress;
          updateInteractiveLayers(p);
          updateSubtitles(p);
          updateTerminalScrub(p);
        },
      });

      // Immediately sync current scroll progress after mount or resize
      const syncNow = () => {
        const pNow = trigger.progress;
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
    },
    {
      scope: runwayRef,
      dependencies: [viewport.width, viewport.height, reducedMotion],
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

          <WallScene
            wallCameraRef={wallCameraRef}
            activeBook={bookTooltip.visible ? bookTooltip.book : null}
            onOpenModal={openModal}
            onBookHover={showBookTooltip}
            onBookLeave={hideBookTooltip}
            onBookToggle={toggleBookTooltip}
          />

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
