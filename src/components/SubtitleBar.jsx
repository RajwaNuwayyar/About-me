import React from 'react';

/**
 * Minimal fixed bottom-center narration pill updated directly via refs
 * so scrolling never triggers React re-renders.
 */
export function SubtitleBar({ barRef, textRef }) {
  return (
    <div id="subtitle-bar" ref={barRef} className="subtitle-bar" role="status" aria-live="polite" aria-atomic="true">
      <p id="subtitle-text" ref={textRef} className="subtitle-text" />
    </div>
  );
}
