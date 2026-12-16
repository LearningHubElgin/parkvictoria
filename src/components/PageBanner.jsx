import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { HOTEL_BRAND } from '../data/hotelData';
import { GoldenFriezeBorder, GoldenSectionFrame, RoyalFiligreeRule } from './RoyalOrnament';

export default function PageBanner({
  eyebrow,
  title,
  emphasis,
  subtitle,
  onNavigateHome,
  hideBottomFrieze = false,
}) {
  return (
    <section className="page-banner dark-framed-section">
      <GoldenSectionFrame />
      <div className="container page-banner__inner">
        <div className="page-banner__crumb-row">
          <button type="button" className="page-banner__back" onClick={onNavigateHome}>
            <ArrowLeft size={14} strokeWidth={1.5} />
            <span>Return Home</span>
          </button>
          <span className="page-banner__brand-note">
            {HOTEL_BRAND.name} · {HOTEL_BRAND.motto}
          </span>
        </div>

        <span className="eyebrow eyebrow--ivory">
          <span className="eyebrow-rule" />
          {eyebrow}
        </span>

        <h1 className="display-heading page-banner__title">
          {title} {emphasis && <em>{emphasis}</em>}
        </h1>

        <RoyalFiligreeRule tone="gold" showCrown />

        {subtitle && <p className="page-banner__subtitle">{subtitle}</p>}
      </div>
      {!hideBottomFrieze && <GoldenFriezeBorder />}
    </section>
  );
}
