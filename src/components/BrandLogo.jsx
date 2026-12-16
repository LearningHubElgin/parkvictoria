import React from 'react';

/**
 * Official Park Victoria Hotel Crest & Heritage Typographic Lockup.
 * Uses the transparent-background antique gold crest emblem paired with
 * crisp architectural typography and the "A Home Away From Home" motto.
 */
export default function BrandLogo({ size = 'header' }) {
  const isFooter = size === 'footer';
  const isHero = size === 'hero';

  return (
    <span className={`brand-lockup brand-lockup--${size}`}>
      <img
        src="/brand/park-victoria-emblem.png"
        alt="Park Victoria Hotel Royal Crest"
        width={isFooter ? 86 : isHero ? 96 : 54}
        height={isFooter ? 86 : isHero ? 96 : 54}
        className="brand-emblem-img"
      />
      {!isHero && (
        <span className="brand-lockup__text">
          <span className="brand-lockup__title">PARK VICTORIA</span>
          <span className="brand-lockup__subrow">
            <span className="brand-lockup__rule" />
            <span className="brand-lockup__star" aria-hidden="true">★</span>
            <span className="brand-lockup__hotel">HOTEL</span>
            <span className="brand-lockup__star" aria-hidden="true">★</span>
            <span className="brand-lockup__rule" />
          </span>
          {isFooter && (
            <span className="brand-lockup__motto">A HOME AWAY FROM HOME</span>
          )}
        </span>
      )}
    </span>
  );
}
