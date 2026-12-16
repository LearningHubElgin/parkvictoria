import React from 'react';
import { ArrowUpRight, Compass, MapPin, Phone } from 'lucide-react';
import { HOTEL_BRAND } from '../data/hotelData';
import { GoldenFriezeBorder, GoldenSectionFrame, RoyalFiligreeRule } from './RoyalOrnament';

export default function LocationSection({ onOpenBooking }) {
  return (
    <section id="location" className="location-section dark-framed-section">
      <GoldenFriezeBorder />
      <GoldenSectionFrame />
      <div className="container">
        <div className="location-grid">
          <div className="location-info">
            <span className="eyebrow eyebrow--ivory">
              <span className="eyebrow-rule" />
              Arrival &amp; Directions
            </span>
            <h2 className="display-heading location-info__title">
              Esplanade &amp; <em>Free School Street</em>, Kolkata
            </h2>
            <RoyalFiligreeRule tone="gold" showCrown />

            <p className="location-info__lead">
              Positioned in the historic heart of Esplanade, Hotel Park Victoria sits minutes from
              Park Street, New Market, and the Victoria Memorial—a quiet architectural sanctuary
              within West Bengal’s cultural quarter.
            </p>

            <div className="location-ledger">
              <div className="location-ledger__row">
                <MapPin size={16} strokeWidth={1.5} className="location-ledger__icon" />
                <div>
                  <span className="location-ledger__label">Estate Address</span>
                  <span className="location-ledger__val">{HOTEL_BRAND.address}</span>
                </div>
              </div>

              <div className="location-ledger__row">
                <Phone size={16} strokeWidth={1.5} className="location-ledger__icon" />
                <div>
                  <span className="location-ledger__label">Concierge Desk</span>
                  <a href={HOTEL_BRAND.phoneHref} className="location-ledger__val location-ledger__link">
                    +91 {HOTEL_BRAND.phone}
                  </a>
                </div>
              </div>

              <div className="location-ledger__row">
                <Compass size={16} strokeWidth={1.5} className="location-ledger__icon" />
                <div>
                  <span className="location-ledger__label">Coordinates</span>
                  <span className="location-ledger__val">
                    {HOTEL_BRAND.coordinates} ({HOTEL_BRAND.coordinatesFormatted})
                  </span>
                </div>
              </div>
            </div>

            <div className="location-actions">
              <a
                href={HOTEL_BRAND.googleMapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--brass"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
              {onOpenBooking && (
                <button
                  type="button"
                  className="btn btn--outline-ivory"
                  onClick={() => onOpenBooking(undefined, ['chauffeur'])}
                >
                  Request Chauffeur Transfer
                </button>
              )}
            </div>
          </div>

          <div className="location-map-wrap">
            <div className="location-map-frame">
              <iframe
                title="Hotel Park Victoria — Esplanade, Kolkata Location Map"
                src={HOTEL_BRAND.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="location-map-iframe"
              />
            </div>
            <div className="location-map-caption">
              <span>{HOTEL_BRAND.name.toUpperCase()} · KOLKATA 700016</span>
              <span>{HOTEL_BRAND.coordinatesFormatted}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
