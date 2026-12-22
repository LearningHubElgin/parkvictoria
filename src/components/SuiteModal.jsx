import React, { useEffect } from 'react';
import { ArrowRight, Check, MessageCircle, Phone, X } from 'lucide-react';
import { HOTEL_BRAND, buildWhatsAppUrl } from '../data/hotelData';

export default function SuiteModal({ suite, onClose, onReserve }) {
  useEffect(() => {
    if (!suite) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [suite, onClose]);

  if (!suite) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={suite.name}
      onClick={onClose}
    >
      <div className="suite-modal" onClick={(e) => e.stopPropagation()}>
        <div className="suite-modal__media">
          <img src={suite.image.src} alt={suite.image.alt} />
        </div>

        <div className="suite-modal__content">
          <div className="suite-modal__topbar">
            <span className="eyebrow">
              <span className="eyebrow-rule" />
              {suite.wing}
            </span>
            <button
              type="button"
              className="suite-modal__close"
              aria-label="Close suite details"
              onClick={onClose}
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <h2 className="display-heading suite-modal__title">{suite.name}</h2>
          <p className="suite-modal__summary">{suite.summary}</p>

          <div className="suite-modal__dimensions">
            <div>
              <span className="suite-modal__dim-label">Floor Area</span>
              <span className="suite-modal__dim-val">
                {suite.sizeSqM} m² ({suite.sizeSqFt})
              </span>
            </div>
            <div>
              <span className="suite-modal__dim-label">Aspect</span>
              <span className="suite-modal__dim-val">{suite.view}</span>
            </div>
            <div>
              <span className="suite-modal__dim-label">Configuration</span>
              <span className="suite-modal__dim-val">{suite.bedding}</span>
            </div>
          </div>

          <div className="suite-modal__amenities">
            <h3 className="suite-modal__amenities-title">Architectural Inclusions</h3>
            <ul>
              {suite.features.map((feat) => (
                <li key={feat}>
                  <Check size={14} strokeWidth={1.75} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="suite-modal__footer">
            <div>
              <span className="suite-modal__rate">₹{suite.rate.toLocaleString('en-IN')}</span>
              <span className="suite-modal__unit"> per night · incl. Conservatory breakfast</span>
            </div>
            <div className="suite-modal__actions">
              <a
                href={HOTEL_BRAND.phoneHref}
                className="btn btn--outline-dark"
                aria-label={`Book ${suite.name} via Call (+91 ${HOTEL_BRAND.phone})`}
              >
                <Phone size={15} strokeWidth={1.6} />
                <span>Book via Call</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  `*${HOTEL_BRAND.name} — Quick Room Inquiry*\nResidence: ${suite.name} (₹${suite.rate.toLocaleString('en-IN')}/night)\nPlease share availability and booking confirmation.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--brass"
              >
                <MessageCircle size={15} strokeWidth={1.6} />
                <span>WhatsApp Book</span>
              </a>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  onClose();
                  onReserve(suite.id);
                }}
              >
                <span>Reserve Stay</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
