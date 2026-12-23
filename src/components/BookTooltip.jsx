import React from 'react';
import { BOOK_TOOLTIPS } from '../data/portfolio';

/**
 * Sleek floating tooltip for the 4 hero bookshelf spines in Act 4.
 */
export function BookTooltip({ tooltip }) {
  const data = tooltip?.book ? BOOK_TOOLTIPS[tooltip.book] : null;
  const isVisible = Boolean(data && tooltip?.visible);

  return (
    <div
      id="book-tooltip"
      className={`book-tooltip${isVisible ? ' is-visible' : ''}`}
      role="tooltip"
      aria-hidden={!isVisible}
      style={isVisible ? { left: `${tooltip.x}px`, top: `${tooltip.y}px` } : undefined}
    >
      <span id="book-tooltip-title" className="book-tooltip-title">
        {data?.title ?? ''}
      </span>
      <span id="book-tooltip-desc" className="book-tooltip-desc">
        {data?.desc ?? ''}
      </span>
    </div>
  );
}
