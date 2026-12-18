import React, { useState } from 'react';
import { ArrowRight, Check, Facebook, Instagram } from 'lucide-react';
import { HOTEL_BRAND, NAV_PAGES } from '../data/hotelData';
import BrandLogo from './BrandLogo';
import { GoldenFriezeBorder, GoldenSectionFrame } from './RoyalOrnament';

export default function Footer({ onNavigate, onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleLink = (e, pageId) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(pageId);
  };

  return (
    <footer className="site-footer dark-framed-section">
      <GoldenFriezeBorder />
      <GoldenSectionFrame />
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <div className="footer-logo-wrap">
              <BrandLogo size="footer" />
            </div>
            <p className="footer-brand-col__desc">
              A quiet sanctuary in Esplanade, Kolkata — <em>{HOTEL_BRAND.motto}</em>. Private
              residences, heritage Indian &amp; continental dining, and grand banquet salons.
            </p>
            <div className="footer-brand-actions">
              <button type="button" className="btn btn--brass" onClick={() => onOpenBooking()}>
                Begin a Reservation
              </button>
              <div className="footer-socials">
                <a
                  href={HOTEL_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="footer-social-btn"
                >
                  <Instagram size={16} strokeWidth={1.6} />
                  <span>Instagram</span>
                </a>
                <a
                  href={HOTEL_BRAND.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="footer-social-btn"
                >
                  <Facebook size={16} strokeWidth={1.6} />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__heading">The Estate</h3>
            <ul className="footer-links">
              {NAV_PAGES.map((page) => (
                <li key={page.id}>
                  <a href={page.path} onClick={(e) => handleLink(e, page.id)}>
                    {page.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__heading">Concierge &amp; Arrival</h3>
            <div className="footer-contact">
              <p>{HOTEL_BRAND.address}</p>
              <p>{HOTEL_BRAND.coordinatesFormatted}</p>
              <p>
                <a href={HOTEL_BRAND.phoneHref}>+91 {HOTEL_BRAND.phone}</a>
                <br />
                <a href={`mailto:${HOTEL_BRAND.email}`}>{HOTEL_BRAND.email}</a>
              </p>
              <p>
                <a
                  href={HOTEL_BRAND.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-map-link"
                >
                  View on Google Maps →
                </a>
              </p>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__heading">Seasonal Dispatches</h3>
            <p className="footer-newsletter__copy">
              Receive quarterly notes on cellar releases, private concerts, and walled-garden
              seasons.
            </p>
            {subscribed ? (
              <div className="footer-newsletter__confirmed">
                <Check size={15} strokeWidth={1.75} />
                <span>Registered for seasonal dispatches.</span>
              </div>
            ) : (
              <form className="footer-newsletter" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  required
                  aria-label="Email address for seasonal dispatches"
                  placeholder="YOUR EMAIL ADDRESS"
                  className="footer-newsletter__input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="footer-newsletter__btn"
                  aria-label="Subscribe to dispatches"
                >
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {HOTEL_BRAND.name}. All Rights Reserved.
          </span>
          <span>Check-in 14:00 · Departure 12:00 · Esplanade, Kolkata</span>
        </div>
      </div>
    </footer>
  );
}
