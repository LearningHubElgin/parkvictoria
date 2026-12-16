import React from 'react';
import { TEMP_MEDIA_ASSETS } from '../config/tempMedia';
import { ESTATE_FACTS } from '../data/hotelData';

export default function ManifestoSection() {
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
              Crafted from Portland Stone, <em>Smoked Oak</em>, and Quiet Proportion.
            </h2>

            <p className="manifesto-copy__lead">
              Originally commissioned as a private botanical club in 1928, The Park Hotel restores
              classic orthogonal masonry into an intimate modern residence. No curved ornaments, no
              theatrical excess—only honed travertine, quiet shadows, and views into an ancient
              walled courtyard.
            </p>

            <p className="manifesto-copy__body">
              Each corridor is calibrated to absorb city noise, guiding guests from the sunlit
              double-height reception monolith toward forty-two private chambers, a subterranean
              basalt bathhouse, and our candlelit evening dining room.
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
                  src={TEMP_MEDIA_ASSETS.lobbyAtrium.src}
                  alt={TEMP_MEDIA_ASSETS.lobbyAtrium.alt}
                  loading="lazy"
                />
              </div>
              <figcaption className="manifesto-visual__caption">
                <span>FIG. 01 — MAIN RECEPTION MONOLITH &amp; OAK LIBRARY</span>
                <span>NATURAL DAYLIGHT · NORTH WING</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
