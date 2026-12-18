import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { HOTEL_BRAND, buildWhatsAppUrl } from '../data/hotelData';
import { RoyalFiligreeRule } from './RoyalOrnament';

const INQUIRY_TYPES = [
  'Room & Suite Reservation',
  'Banquet & Celebration Hall',
  'Corporate Conference / Seminar',
  'Dining & Private Table',
  'Airport Chauffeur Arrival',
];

export default function ContactSection({ onOpenBooking }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = Math.floor(1000 + Math.random() * 9000);
    const refId = `PV-INQ-${code}`;
    const lines = [
      `*${HOTEL_BRAND.name} — Concierge Inquiry*`,
      `Reference: ${refId}`,
      `Name: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
      `Subject: ${inquiryType}`,
      preferredDate ? `Preferred Date: ${preferredDate}` : null,
      `Message: ${message.trim()}`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedRef(refId);
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setWhatsappUrl('');
    setName('');
    setContact('');
    setPreferredDate('');
    setMessage('');
  };

  return (
    <section id="contact-desk" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-details">
            <span className="eyebrow">
              <span className="eyebrow-rule" />
              Direct Concierge Desk
            </span>
            <h2 className="display-heading contact-details__heading">
              Speak With Our <em>Esplanade</em> House Team
            </h2>
            <RoyalFiligreeRule tone="dark" />

            <p className="contact-details__lead">
              Whether arranging a quiet stay, reserving our grand banquet ballroom, or planning a
              corporate seminar near Park Street, our reception desk responds around the clock.
            </p>

            <div className="contact-ledger">
              <div className="contact-ledger__item">
                <MapPin size={17} strokeWidth={1.5} className="contact-ledger__icon" />
                <div>
                  <span className="contact-ledger__label">Hotel Address</span>
                  <span className="contact-ledger__val">{HOTEL_BRAND.address}</span>
                </div>
              </div>

              <div className="contact-ledger__item">
                <Phone size={17} strokeWidth={1.5} className="contact-ledger__icon" />
                <div>
                  <span className="contact-ledger__label">24-Hour Reception &amp; Reservations</span>
                  <a href={HOTEL_BRAND.phoneHref} className="contact-ledger__val contact-ledger__link">
                    +91 {HOTEL_BRAND.phone}
                  </a>
                </div>
              </div>

              <div className="contact-ledger__item">
                <Mail size={17} strokeWidth={1.5} className="contact-ledger__icon" />
                <div>
                  <span className="contact-ledger__label">Concierge Email</span>
                  <a
                    href={`mailto:${HOTEL_BRAND.email}`}
                    className="contact-ledger__val contact-ledger__link"
                  >
                    {HOTEL_BRAND.email}
                  </a>
                </div>
              </div>

              <div className="contact-ledger__item">
                <Clock size={17} strokeWidth={1.5} className="contact-ledger__icon" />
                <div>
                  <span className="contact-ledger__label">Reception Hours &amp; Timings</span>
                  <span className="contact-ledger__val">
                    Open 24 Hours · Check-in 14:00 · Departure 12:00
                  </span>
                </div>
              </div>
            </div>

            <div className="contact-details__actions">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${HOTEL_BRAND.name}, I would like to inquire about booking a stay.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--brass"
              >
                <MessageCircle size={15} strokeWidth={1.6} />
                <span>WhatsApp +91 {HOTEL_BRAND.phone}</span>
              </a>
              <a href={HOTEL_BRAND.phoneHref} className="btn btn--primary">
                <span>Call +91 {HOTEL_BRAND.phone}</span>
              </a>
              <a
                href={HOTEL_BRAND.googleMapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
              >
                <span>Get Directions</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
              <a
                href={HOTEL_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
              >
                <Instagram size={15} strokeWidth={1.6} />
                <span>Instagram</span>
              </a>
              <a
                href={HOTEL_BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
              >
                <Facebook size={15} strokeWidth={1.6} />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <div className="contact-form-card">
            <span className="eyebrow">
              <span className="eyebrow-rule" />
              Written Inquiry
            </span>
            <h3 className="display-heading contact-form-card__title">
              Send a Direct Message
            </h3>

            {submittedRef ? (
              <div className="contact-confirmed">
                <div className="booking-confirmed__badge">
                  <Check size={18} strokeWidth={1.6} />
                  <span>LOGGED · {submittedRef}</span>
                </div>
                <p className="contact-confirmed__copy">
                  Thank you, <strong>{name}</strong>. Your inquiry regarding{' '}
                  <strong>{inquiryType}</strong> has been received by our front desk. A senior
                  concierge will contact you at <strong>{contact}</strong> shortly.
                </p>
                <div className="contact-confirmed__btns">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--brass"
                    >
                      <MessageCircle size={15} strokeWidth={1.6} />
                      <span>Open WhatsApp</span>
                      <ArrowUpRight size={15} strokeWidth={1.5} />
                    </a>
                  )}
                  <button type="button" className="btn btn--primary" onClick={resetForm}>
                    Send Another Inquiry
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() => onOpenBooking()}
                  >
                    Open Room Reservation
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="booking-drawer__row-2">
                  <div>
                    <label htmlFor="contact-name" className="drawer-label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Anirban Chatterjee"
                      className="drawer-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone-email" className="drawer-label">
                      Phone or Email
                    </label>
                    <input
                      id="contact-phone-email"
                      type="text"
                      required
                      placeholder="+91 98300 00000"
                      className="drawer-input"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                    />
                  </div>
                </div>

                <div className="booking-drawer__row-2">
                  <div>
                    <label htmlFor="contact-type" className="drawer-label">
                      Inquiry Subject
                    </label>
                    <select
                      id="contact-type"
                      className="drawer-input"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                    >
                      {INQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-date" className="drawer-label">
                      Preferred Date (Optional)
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      className="drawer-input"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="drawer-label">
                    Details &amp; Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Share guest count, preferred dates, room requirements, or banquet seating details..."
                    className="drawer-input"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
                  <MessageCircle size={16} strokeWidth={1.6} />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
