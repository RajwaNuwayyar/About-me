import React from 'react';

/**
 * Minimal confirmation toast for one-click email copy feedback.
 */
export function Toast({ message, visible }) {
  return (
    <div
      id="toast"
      className={`toast${visible ? ' is-visible' : ''}`}
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
    >
      {message}
    </div>
  );
}
