import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TEMP_MEDIA_ASSETS } from '../config/tempMedia';
import { HOTEL_MEDIA } from '../config/hotelMedia';
import { CULINARY_MENUS } from '../data/hotelData';
import { GoldenFriezeBorder, GoldenSectionFrame, RoyalFiligreeRule } from './RoyalOrnament';

const MENU_KEYS = [
  { key: 'tasting', label: 'Evening Tasting' },
  { key: 'cellar', label: 'Cellar Archive' },
  { key: 'conservatory', label: 'Morning Conservatory' },
];

export default function CulinarySection({ onOpenBooking }) {
  const [activeMenuKey, setActiveMenuKey] = useState('tasting');
  const currentMenu = CULINARY_MENUS[activeMenuKey];

  return (
    <section id="culinary" className="culinary-section dark-framed-section">
      <GoldenFriezeBorder />
      <GoldenSectionFrame />
      <div className="container">
        <div className="culinary-grid">
          <div className="culinary-visual">
            <div className="media-frame media-frame--interactive culinary-visual__frame">
              <img
                src={TEMP_MEDIA_ASSETS.diningRoom.src}
                alt={TEMP_MEDIA_ASSETS.diningRoom.alt}
                loading="lazy"
              />
            </div>
            <div className="culinary-visual__plate">
              <span className="eyebrow eyebrow--ivory">
                <span className="eyebrow-rule" />
                L’Orangerie &amp; Heritage Kitchen
              </span>
              <p className="culinary-visual__quote">
                “Slow-simmered Indian handi curries, tandoor flatbreads, and coastal Bengal harvests
                paired with curated cellar pours.”
              </p>
            </div>

            <div className="culinary-dishes-row">
              <figure className="culinary-dish-card">
                <div className="media-frame media-frame--interactive culinary-dish-card__frame">
                  <img
                    src={HOTEL_MEDIA.culinaryHandi.src}
                    alt={HOTEL_MEDIA.culinaryHandi.alt}
                    loading="lazy"
                  />
                </div>
                <figcaption className="culinary-dish-card__caption">
                  SIGNATURE HANDI &amp; BUTTER NAAN
                </figcaption>
              </figure>
              <figure className="culinary-dish-card">
                <div className="media-frame media-frame--interactive culinary-dish-card__frame">
                  <img
                    src={HOTEL_MEDIA.diningThali.src}
                    alt={HOTEL_MEDIA.diningThali.alt}
                    loading="lazy"
                    style={{ objectPosition: 'center 58%' }}
                  />
                </div>
                <figcaption className="culinary-dish-card__caption">
                  TRADITIONAL KOLKATA THALI SERVICE
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="culinary-ledger">
            <span className="eyebrow eyebrow--ivory">
              <span className="eyebrow-rule" />
              03 · Culinary &amp; Cellar
            </span>
            <h2 className="display-heading culinary-ledger__title">
              Candlelit Dining Beneath <em>Smoked Walnut</em>
            </h2>

            <RoyalFiligreeRule tone="gold" showCrown />

            <div className="culinary-tabs" role="tablist" aria-label="Dining menus">
              {MENU_KEYS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeMenuKey === tab.key}
                  className={`culinary-tab ${
                    activeMenuKey === tab.key ? 'culinary-tab--active' : ''
                  }`}
                  onClick={() => setActiveMenuKey(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="culinary-menu-card">
              <div className="culinary-menu-card__head">
                <div>
                  <h3 className="display-heading culinary-menu-card__name">{currentMenu.title}</h3>
                  <p className="culinary-menu-card__sub">{currentMenu.subtitle}</p>
                </div>
                <div className="culinary-menu-card__hours">
                  <span>{currentMenu.hours}</span>
                  <span>{currentMenu.dressCode}</span>
                </div>
              </div>

              <div className="culinary-courses">
                {currentMenu.courses.map((item) => (
                  <div key={item.name} className="culinary-course">
                    <span className="culinary-course__num">{item.course}</span>
                    <div className="culinary-course__info">
                      <h4 className="culinary-course__name">{item.name}</h4>
                      <p className="culinary-course__notes">{item.notes}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="culinary-menu-card__foot">
                <button
                  type="button"
                  className="btn btn--outline-ivory"
                  onClick={() => onOpenBooking(undefined, ['tasting'])}
                >
                  <span>Include Chef’s Tasting in Stay</span>
                  <ArrowRight size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
