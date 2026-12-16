import React, { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';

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
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                onClose();
                onReserve(suite.id);
              }}
            >
              <span>Select Residence</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
