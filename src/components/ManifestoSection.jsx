import React from 'react';
import { HOTEL_MEDIA } from '../config/hotelMedia';
import { ARCHITECTURE_PILLARS, ESTATE_FACTS } from '../data/hotelData';
import { RoyalFiligreeRule } from './RoyalOrnament';

export default function ManifestoSection({ showPillars = false }) {
  return (
    <section id="architecture" className="manifesto-section">
      <div className="container">
        <div className="manifesto-grid">
          <div className="manifesto-copy">
            <span className="eyebrow">
              <span className="eyebrow-rule" />
              01 · The Architecture
            </span>

            <h2 className="display-heading manifesto-copy__heading">
              Crafted from Hand-Cut Stone, <em>Burmese Teak</em>, and Quiet Proportion.
            </h2>

            <RoyalFiligreeRule tone="dark" />

            <p className="manifesto-copy__lead">
              Originally commissioned as a private botanical club in 1928 off Free School Street,
              Hotel Park Victoria restores classic orthogonal masonry into an intimate Kolkata
              residence. No curved ornaments, no theatrical excess—only honed limestone, quiet
              shadows, and views into a shaded walled courtyard.
            </p>

            <p className="manifesto-copy__body">
              Each corridor is calibrated to hush Esplanade’s urban pulse, guiding guests from the
              sunlit reception desk toward private guest chambers, our grand celebration ballroom,
              and candlelit evening dining.
            </p>

            <div className="estate-ledger" aria-label="Estate Specifications">
              {ESTATE_FACTS.map((fact) => (
                <div key={fact.label} className="estate-ledger__cell">
                  <span className="estate-ledger__value">{fact.value}</span>
                  <span className="estate-ledger__label">{fact.label}</span>
                  <span className="estate-ledger__detail">{fact.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="manifesto-visual">
            <figure className="manifesto-visual__figure">
              <div className="media-frame media-frame--interactive manifesto-visual__frame">
                <img
                  src={HOTEL_MEDIA.receptionLounge.src}
                  alt={HOTEL_MEDIA.receptionLounge.alt}
                  loading="lazy"
                />
              </div>
              <figcaption className="manifesto-visual__caption">
                <span>FIG. 01 — MAIN RECEPTION DESK &amp; PARK VICTORIA CREST WALL</span>
                <span>ESPLANADE · KOLKATA</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {showPillars && (
          <div className="architecture-pillars">
            {ARCHITECTURE_PILLARS.map((pillar) => (
              <article key={pillar.code} className="architecture-pillar-card">
                <span className="experience-card__tag">{pillar.code}</span>
                <h3 className="display-heading architecture-pillar-card__title">{pillar.title}</h3>
                <p className="architecture-pillar-card__desc">{pillar.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
