import React, { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { SUITES_DATA } from '../data/hotelData';

const WING_FILTERS = ['All Residences', 'Penthouse', 'Garden Wing', 'Atelier Suites'];

export default function SuitesSection({ onInspectSuite, onReserveSuite }) {
  const [activeWing, setActiveWing] = useState('All Residences');

  const visibleSuites =
    activeWing === 'All Residences'
      ? SUITES_DATA
      : SUITES_DATA.filter((suite) => suite.wing === activeWing);

  return (
    <section id="suites" className="suites-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-rule" />
              02 · Private Accommodations
            </span>
            <h2 className="display-heading section-header__title">
              Suites &amp; <em>Garden Pavilions</em>
            </h2>
          </div>

          <div className="wing-tabs" role="tablist" aria-label="Filter accommodations by wing">
            {WING_FILTERS.map((wing) => (
              <button
                key={wing}
                type="button"
                role="tab"
                aria-selected={activeWing === wing}
                className={`wing-tab ${activeWing === wing ? 'wing-tab--active' : ''}`}
                onClick={() => setActiveWing(wing)}
              >
                {wing}
              </button>
            ))}
          </div>
        </div>

        <div className="suites-grid">
          {visibleSuites.map((suite, index) => (
            <article key={suite.id} className="suite-card">
              <div
                className="media-frame media-frame--interactive suite-card__media"
                onClick={() => onInspectSuite(suite)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectSuite(suite);
                  }
                }}
                aria-label={`Inspect ${suite.name}`}
              >
                <img src={suite.image.src} alt={suite.image.alt} loading="lazy" />
                <div className="suite-card__index">0{index + 1}</div>
                <div className="suite-card__inspect-hint">
                  <Maximize2 size={13} strokeWidth={1.5} />
                  <span>Inspect</span>
                </div>
              </div>

              <div className="suite-card__body">
                <div className="suite-card__meta-row">
                  <span className="suite-card__wing">{suite.wing}</span>
                  <span className="suite-card__size">
                    {suite.sizeSqM} m² · {suite.sizeSqFt}
                  </span>
                </div>

                <h3 className="display-heading suite-card__title">{suite.name}</h3>
                <p className="suite-card__summary">{suite.summary}</p>

                <div className="suite-card__specs">
                  <div>
                    <span className="suite-card__spec-label">Orientation</span>
                    <span className="suite-card__spec-val">{suite.view}</span>
                  </div>
                  <div>
                    <span className="suite-card__spec-label">Bedding</span>
                    <span className="suite-card__spec-val">{suite.bedding}</span>
                  </div>
                </div>

                <div className="suite-card__footer">
                  <div className="suite-card__rate">
                    <span className="suite-card__rate-amount">
                      ₹{suite.rate.toLocaleString('en-IN')}
                    </span>
                    <span className="suite-card__rate-unit"> / night</span>
                  </div>

                  <div className="suite-card__actions">
                    <button
                      type="button"
                      className="btn btn--outline-dark suite-card__btn"
                      onClick={() => onInspectSuite(suite)}
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      className="btn btn--primary suite-card__btn"
                      onClick={() => onReserveSuite(suite.id)}
                    >
                      <span>Reserve</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
