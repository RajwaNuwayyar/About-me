import React from 'react';
import { CONTACT_LINKS, EMAIL_ADDRESS, GITHUB_URL } from '../data/portfolio';

function ContactIcon({ id }) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case 'email':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      );
    case 'github':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    default:
      return null;
  }
}

/**
 * ACT 7 (88% – 100%): Micro glitch bridge + matte-black error twist & contact finale.
 */
export function FinaleScene({ onCopyEmail, onScrollTop }) {
  return (
    <>
      <div id="glitch-flash" aria-hidden="true">
        <div className="glitch-slice glitch-slice--1" />
        <div className="glitch-slice glitch-slice--2" />
      </div>

      <section id="scene-finale" className="scene" aria-label="Contact Rajwa Nuwayyar Saif Lawahidz">
        <div className="finale-inner">
          <svg className="finale-warning-icon" width="38" height="34" viewBox="0 0 38 34" fill="none" aria-hidden="true">
            <path d="M19 2.5L36 31.5H2L19 2.5Z" stroke="#E53935" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="19" y1="12.5" x2="19" y2="21.5" stroke="#E53935" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="19" cy="26.2" r="1.2" fill="#E53935" />
          </svg>

          <div className="finale-error-block">
            <p className="finale-ohno">OH NO!</p>
            <p className="finale-suberr">SOMETHING WRONG WITH THE CONTACT PAGE.</p>
          </div>

          <div className="finale-contact-head">
            <h2 className="finale-contact-title">CONTACT ME!</h2>
            <p className="finale-witty">Just kidding — reach me directly below.</p>
          </div>

          <nav className="finale-links" aria-label="Direct contact channels">
            {CONTACT_LINKS.map((item) => {
              const linkEl = (
                <a
                  key={item.id}
                  className="contact-link"
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                >
                  <ContactIcon id={item.id} />
                  <span>{item.label}</span>
                  <small>{item.handle}</small>
                </a>
              );

              if (item.hasCopyButton) {
                return (
                  <div key={item.id} className="contact-link-group">
                    {linkEl}
                    <button
                      type="button"
                      id="copy-email-btn"
                      className="copy-email-btn"
                      aria-label={`Copy email address ${EMAIL_ADDRESS}`}
                      title="Copy email"
                      onClick={onCopyEmail}
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    </button>
                  </div>
                );
              }

              return linkEl;
            })}
          </nav>

          <footer className="finale-footer">
            <a className="finale-source" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              *source code on GitHub
            </a>
            <button type="button" id="scroll-top-btn" className="finale-top-btn" onClick={onScrollTop}>
              ↑ Scroll to Top
            </button>
          </footer>
        </div>
      </section>
    </>
  );
}
