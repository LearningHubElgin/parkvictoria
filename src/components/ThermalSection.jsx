import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TEMP_MEDIA_ASSETS } from '../config/tempMedia';
import { THERMAL_RITUALS } from '../data/hotelData';
import { GoldenFriezeBorder, GoldenSectionFrame } from './RoyalOrnament';

export default function ThermalSection({ onOpenBooking }) {
  return (
    <section id="thermal" className="thermal-section dark-framed-section">
      <GoldenFriezeBorder />
      <GoldenSectionFrame />
      <div className="container">
        <div className="thermal-grid">
          <div className="thermal-copy">
            <span className="eyebrow eyebrow--ivory">
              <span className="eyebrow-rule" />
              04 · Subterranean Sanctuary
            </span>
            <h2 className="display-heading thermal-copy__title">
              Carved Basalt, <em>Mineral Steam</em> &amp; Stillness.
            </h2>
            <p className="thermal-copy__lead">
              Two floors below the courtyard lies our private thermal bathhouse. Illuminated solely
              by vertical shafts of filtered daylight and low bronze lanterns, access is strictly
              limited to eight resident guests per hour.
            </p>

            <div className="thermal-rituals">
              {THERMAL_RITUALS.map((ritual) => (
                <div key={ritual.code} className="thermal-ritual">
                  <div className="thermal-ritual__top">
                    <span className="thermal-ritual__code">{ritual.code}</span>
                    <h3 className="thermal-ritual__name">{ritual.name}</h3>
                    <span className="thermal-ritual__meta">
                      {ritual.duration} · ₹{ritual.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="thermal-ritual__desc">{ritual.description}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn btn--brass"
              onClick={() => onOpenBooking(undefined, ['nocturnal-spa'])}
            >
              <span>Reserve Private Thermal Access</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>

          <div className="thermal-visual">
            <div className="media-frame media-frame--interactive thermal-visual__frame">
              <img
                src={TEMP_MEDIA_ASSETS.spaBath.src}
                alt={TEMP_MEDIA_ASSETS.spaBath.alt}
                loading="lazy"
              />
            </div>
            <div className="thermal-visual__caption">
              <span>THERMAL POOL · 38°C MINERAL WATER</span>
              <span>RESIDENT ACCESS 06:30 – 23:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
