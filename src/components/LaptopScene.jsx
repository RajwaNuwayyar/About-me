import React from 'react';
import { thumbUrl, handleImageError } from '../data/portfolio';

function handlePropKeyDown(e, key, onOpenModal) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onOpenModal(key, e.currentTarget);
  }
}

/**
 * ACT 6 (70% – 88%): High-DPI laptop OS overlay with 3 cascading project windows
 * and the scrub-typed terminal plot twist.
 */
export function LaptopScene({ onOpenModal, termTypedRef, termOutputRef }) {
  return (
    <section id="scene-laptop" className="scene" aria-label="Laptop desktop showcase and terminal">
      <div className="laptop-stage-wrap">
        <div className="laptop-bezel">
          <div className="laptop-webcam" aria-hidden="true" />
          <div className="laptop-screen">
            {/* Minimalist OS Top Menu Bar */}
            <header className="os-menubar">
              <div className="os-menu-left">
                <span className="os-avatar-chip">
                  <img
                    src={thumbUrl('Saya.png')}
                    alt="Rajwa Nuwayyar Saif Lawahidz"
                    onError={(e) => handleImageError(e, 'avatar')}
                  />
                </span>
                <span className="os-brand">Rajwa OS</span>
                <span className="os-divider" aria-hidden="true">
                  ·
                </span>
                <span className="os-path">~/selected-works</span>
              </div>
              <div className="os-menu-right" aria-hidden="true">
                <span className="os-status-loc">Solo, ID</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                  <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                  <circle cx="12" cy="20" r="1" fill="currentColor" />
                </svg>
                <span className="os-battery">
                  <span />
                </span>
              </div>
            </header>

            {/* Desktop Workspace with 3 Cascading Minimalist Project Windows */}
            <div className="os-desktop">
              {/* Window 1: MAN 2 Surakarta */}
              <article
                id="win-man2"
                className="os-window os-window--1"
                role="button"
                tabIndex={0}
                aria-label="Inspect MAN 2 Surakarta School Correspondence Management System"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal('project-man2', e.currentTarget);
                }}
                onKeyDown={(e) => handlePropKeyDown(e, 'project-man2', onOpenModal)}
              >
                <div className="os-win-bar">
                  <div className="os-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="os-win-title">man2surakarta.sch.id — Correspondence System</span>
                  <span className="os-win-action">Inspect ↗</span>
                </div>
                <div className="os-win-body">
                  <img
                    src={thumbUrl('MAN 2 DashBoard.PNG')}
                    alt="MAN 2 Surakarta School Correspondence Management Dashboard"
                    onError={(e) => handleImageError(e, 'project-man2')}
                  />
                  <div className="os-win-caption">
                    <strong>MAN 2 Surakarta</strong>
                    <span>School Correspondence Management System</span>
                  </div>
                </div>
              </article>

              {/* Window 2: Ahmad Computer */}
              <article
                id="win-ahmad"
                className="os-window os-window--2"
                role="button"
                tabIndex={0}
                aria-label="Inspect Ahmad Computer Automated WhatsApp Service System"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal('project-ahmad', e.currentTarget);
                }}
                onKeyDown={(e) => handlePropKeyDown(e, 'project-ahmad', onOpenModal)}
              >
                <div className="os-win-bar">
                  <div className="os-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="os-win-title">ahmadcomputer.id — Automated WA Service</span>
                  <span className="os-win-action">Inspect ↗</span>
                </div>
                <div className="os-win-body">
                  <img
                    src={thumbUrl('Web Ahmad Listrik.PNG')}
                    alt="Ahmad Computer Automated WhatsApp Repair Monitoring System"
                    onError={(e) => handleImageError(e, 'project-ahmad')}
                  />
                  <div className="os-win-caption">
                    <strong>Ahmad Computer</strong>
                    <span>Automated WhatsApp Repair &amp; Customer Service</span>
                  </div>
                </div>
              </article>

              {/* Window 3: YOKBANGUN.ID (Stylized Luxury Architecture Browser Window) */}
              <article
                id="win-yokbangun"
                className="os-window os-window--3"
                role="button"
                tabIndex={0}
                aria-label="Inspect YOKBANGUN.ID Construction and Architecture Company Profile"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal('project-yokbangun', e.currentTarget);
                }}
                onKeyDown={(e) => handlePropKeyDown(e, 'project-yokbangun', onOpenModal)}
              >
                <div className="os-win-bar os-win-bar--dark">
                  <div className="os-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="os-win-title">yokbangun.id — Architecture &amp; Build</span>
                  <span className="os-win-action">Inspect ↗</span>
                </div>
                <div className="os-win-body os-win-body--yokbangun">
                  <div className="yb-preview">
                    <div className="yb-grid-bg" aria-hidden="true" />
                    <div className="yb-nav-mock" aria-hidden="true">
                      <span>PORTFOLIO</span>
                      <span>SERVICES</span>
                      <span>ESTIMATE</span>
                    </div>
                    <div className="yb-hero">
                      <img
                        className="yb-logo"
                        src={thumbUrl('LOGO YOK BAGUN.ID.png')}
                        alt="YOKBANGUN.ID Gold Architectural Logo"
                        onError={(e) => handleImageError(e, 'logo-yokbangun')}
                      />
                      <p className="yb-tagline">Modern Construction &amp; Architectural Precision</p>
                    </div>
                  </div>
                  <div className="os-win-caption os-win-caption--dark">
                    <strong>YOKBANGUN.ID</strong>
                    <span>Construction &amp; Architecture Company Profile</span>
                  </div>
                </div>
              </article>

              {/* THE TERMINAL PLOT TWIST WINDOW */}
              <div id="terminal-window" className="os-terminal" aria-live="off">
                <div className="os-win-bar os-win-bar--term">
                  <div className="os-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="os-win-title">rajwa@portfolio — zsh</span>
                </div>
                <div className="term-body">
                  <div className="term-line term-meta">Last login: Tue Dec 23 23:41:08 on ttys002</div>
                  <div className="term-line term-cmd">
                    <span className="term-prompt">rajwa@portfolio ~ %</span>
                    <span id="term-typed" ref={termTypedRef} />
                    <span id="term-cursor" className="term-cursor" aria-hidden="true" />
                  </div>
                  <div id="term-output" ref={termOutputRef} className="term-line term-output" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tactile Foreground Coffee Mug Edge (Bottom-Right Corner of Laptop Framing) */}
        <svg className="foreground-mug" viewBox="0 0 220 200" aria-hidden="true">
          <g transform="translate(36, 56)">
            <path
              className="steam-curl"
              d="M56 12 C42 -16, 72 -32, 58 -58"
              fill="none"
              stroke="rgba(248, 243, 232, 0.38)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              className="steam-curl-alt"
              d="M88 6 C102 -20, 76 -40, 92 -66"
              fill="none"
              stroke="rgba(248, 243, 232, 0.28)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M130 56 C168 56, 168 118, 130 118"
              fill="none"
              stroke="#CFC2AC"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path d="M16 32 L134 32 L128 148 L22 148 Z" fill="#E8DEC9" />
            <path d="M16 32 L54 32 L50 148 L22 148 Z" fill="#D5C8B0" opacity="0.55" />
            <ellipse cx="75" cy="32" rx="59" ry="18" fill="#F4ECDC" />
            <ellipse cx="75" cy="33" rx="48" ry="13.5" fill="#3C2417" />
            <path d="M48 31 Q75 24 102 31" fill="none" stroke="#6E4730" strokeWidth="2" opacity="0.65" />
          </g>
        </svg>
      </div>
    </section>
  );
}
