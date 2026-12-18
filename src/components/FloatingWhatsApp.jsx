import React from 'react';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { HOTEL_BRAND, buildWhatsAppUrl } from '../data/hotelData';

export default function FloatingWhatsApp() {
  const defaultHref = buildWhatsAppUrl(
    `Hello ${HOTEL_BRAND.name}, I would like to inquire about a room reservation.`
  );

  return (
    <div className="floating-dock" aria-label="Direct Messaging & Social Channels">
      <div className="floating-dock__socials">
        <a
          href={HOTEL_BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${HOTEL_BRAND.name} on Instagram`}
          title="Instagram"
          className="floating-social-btn"
        >
          <Instagram size={16} strokeWidth={1.6} />
        </a>
        <a
          href={HOTEL_BRAND.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${HOTEL_BRAND.name} on Facebook`}
          title="Facebook"
          className="floating-social-btn"
        >
          <Facebook size={16} strokeWidth={1.6} />
        </a>
      </div>

      <a
        href={defaultHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${HOTEL_BRAND.name} on WhatsApp (+91 ${HOTEL_BRAND.phone})`}
        className="floating-wa"
      >
        <span className="floating-wa__icon-box" aria-hidden="true">
          <MessageCircle size={17} strokeWidth={1.6} />
        </span>
        <span className="floating-wa__text">
          <span className="floating-wa__label">WhatsApp</span>
          <span className="floating-wa__sub">Concierge</span>
        </span>
      </a>
    </div>
  );
}
