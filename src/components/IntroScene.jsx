import React from 'react';

/**
 * ACT 1 (0% – 10%): Minimalist sky-teal intro with editorial typography and scroll cue.
 */
export function IntroScene() {
  return (
    <section id="scene-intro" className="scene" aria-label="Introduction">
      <div className="sky-atmosphere" aria-hidden="true">
        <div className="sky-horizon-glow" />
        <svg className="sky-mist-hills" viewBox="0 0 1600 400" preserveAspectRatio="none">
          <path
            d="M0 320 Q 260 220 560 275 T 1180 245 T 1600 285 L 1600 400 L 0 400 Z"
            fill="rgba(234, 227, 212, 0.24)"
          />
          <path
            d="M0 355 Q 420 270 840 315 T 1600 310 L 1600 400 L 0 400 Z"
            fill="rgba(239, 232, 220, 0.32)"
          />
        </svg>
      </div>

      <div id="intro-content" className="intro-content">
        <h1 className="intro-title">
          a website to <em>scroll down</em> slowly
        </h1>
        <div className="scroll-cue" aria-hidden="true">
          <span className="scroll-mouse">
            <span className="scroll-wheel" />
          </span>
          <svg className="scroll-chevron" width="14" height="9" viewBox="0 0 14 9" fill="none">
            <path
              d="M1.5 1.5L7 7L12.5 1.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
