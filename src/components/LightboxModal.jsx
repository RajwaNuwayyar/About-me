import React, { useEffect, useRef, useState } from 'react';
import { MODAL_DATA, handleImageError } from '../data/portfolio';

/**
 * Clean minimal lightbox dialog opened only when a visitor clicks an interactive prop.
 * Supports image tabs (BNSP Front/Back, MAN 2 Dashboard/Login), education timeline,
 * skill tags, external action links, Escape close, and focus restoration.
 */
export function LightboxModal({ modalKey, onClose, triggerRef }) {
  const data = modalKey ? MODAL_DATA[modalKey] : null;
  const isOpen = Boolean(data);
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setActiveTabIndex(0);
  }, [modalKey]);

  useEffect(() => {
    if (!isOpen) return undefined;

    closeBtnRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (triggerRef?.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose, triggerRef]);

  const images = Array.isArray(data?.images) ? data.images : [];
  const activeImage = images[activeTabIndex] || images[0] || null;

  return (
    <div
      id="lightbox"
      className={`lightbox${isOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-labelledby="lightbox-title"
    >
      <div className="lightbox-backdrop" onClick={onClose} />
      <div className="lightbox-dialog">
        <button
          ref={closeBtnRef}
          type="button"
          className="lightbox-close"
          aria-label="Close detail view"
          onClick={onClose}
        >
          ×
        </button>

        <div className="lightbox-scroll">
          <div id="lightbox-media" className="lightbox-media">
            {activeImage && (
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt || ''}
                onError={(e) => handleImageError(e, activeImage.alt || activeImage.label)}
              />
            )}
          </div>

          {images.length > 1 ? (
            <div id="lightbox-tabs" className="lightbox-tabs">
              {images.map((imgObj, idx) => (
                <button
                  key={imgObj.label}
                  type="button"
                  className={`lightbox-tab${idx === activeTabIndex ? ' is-active' : ''}`}
                  onClick={() => setActiveTabIndex(idx)}
                >
                  {imgObj.label}
                </button>
              ))}
            </div>
          ) : (
            <div id="lightbox-tabs" className="lightbox-tabs" hidden />
          )}

          <div className="lightbox-copy">
            <p id="lightbox-eyebrow" className="lightbox-eyebrow">
              {data?.eyebrow ?? ''}
            </p>
            <h3 id="lightbox-title" className="lightbox-title">
              {data?.title ?? ''}
            </h3>
            <p id="lightbox-desc" className="lightbox-desc">
              {data?.desc ?? ''}
            </p>

            <div id="lightbox-extra" className="lightbox-extra">
              {Array.isArray(data?.timeline) && (
                <div className="edu-timeline">
                  {data.timeline.map((row) => (
                    <div key={row.year} className="edu-row">
                      <span className="edu-year">{row.year}</span>
                      <div className="edu-school">
                        <strong>{row.school}</strong>
                        <span>{row.note}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!data?.timeline && Array.isArray(data?.tags) && (
                <div className="lightbox-tags">
                  {data.tags.map((tag) => (
                    <span key={tag} className="lightbox-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div id="lightbox-actions" className="lightbox-actions">
              {Array.isArray(data?.links) &&
                data.links.map((link) => (
                  <a
                    key={link.href}
                    className="lightbox-btn"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
