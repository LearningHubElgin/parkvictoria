import React, { useEffect, useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { BOOKING_ENHANCEMENTS, HOTEL_BRAND, SUITES_DATA } from '../data/hotelData';

function computeNights(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return Number.isFinite(diff) && diff > 0 ? diff : 1;
}

export default function ReservationDrawer({
  isOpen,
  onClose,
  bookingDraft,
  onUpdateDraft,
}) {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmationRef, setConfirmationRef] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const selectedSuite = useMemo(
    () => SUITES_DATA.find((s) => s.id === bookingDraft.suiteId) || SUITES_DATA[0],
    [bookingDraft.suiteId]
  );

  const nights = computeNights(bookingDraft.checkIn, bookingDraft.checkOut);
  const roomSubtotal = selectedSuite.rate * nights;
  const enhancementsTotal = BOOKING_ENHANCEMENTS.reduce(
    (sum, item) => (bookingDraft.enhancements.includes(item.id) ? sum + item.price : sum),
    0
  );
  const totalEstimate = roomSubtotal + enhancementsTotal;

  const toggleEnhancement = (id) => {
    const exists = bookingDraft.enhancements.includes(id);
    const next = exists
      ? bookingDraft.enhancements.filter((item) => item !== id)
      : [...bookingDraft.enhancements, id];
    onUpdateDraft({ enhancements: next });
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmationRef(`PV-2026-${randomCode}`);
  };

  const handleResetAndClose = () => {
    setConfirmationRef(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Reservation Concierge"
      onClick={handleResetAndClose}
    >
      <aside className="booking-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="booking-drawer__header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-rule" />
              Direct Reservation Desk
            </span>
            <h2 className="display-heading booking-drawer__title">
              {confirmationRef ? 'Reservation Confirmed' : 'Curate Your Stay'}
            </h2>
          </div>
          <button
            type="button"
            className="booking-drawer__close"
            aria-label="Close reservation drawer"
            onClick={handleResetAndClose}
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {confirmationRef ? (
          <div className="booking-confirmed">
            <div className="booking-confirmed__badge">
              <Check size={20} strokeWidth={1.5} />
              <span>REFERENCE · {confirmationRef}</span>
            </div>

            <p className="booking-confirmed__lead">
              Thank you, <strong>{guestName}</strong>. Your private request for{' '}
              <strong>{selectedSuite.name}</strong> has been logged with our Head Concierge.
            </p>

            <div className="booking-summary-box">
              <div className="booking-summary-box__row">
                <span>Stay Window</span>
                <span>
                  {bookingDraft.checkIn} → {bookingDraft.checkOut} ({nights}{' '}
                  {nights === 1 ? 'night' : 'nights'})
                </span>
              </div>
              <div className="booking-summary-box__row">
                <span>Guests</span>
                <span>{bookingDraft.guests}</span>
              </div>
              <div className="booking-summary-box__row booking-summary-box__total">
                <span>Estimated Total</span>
                <span>₹{totalEstimate.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <p className="booking-confirmed__note">
              A formal itinerary and arrival dossier will be dispatched to{' '}
              <strong>{guestEmail}</strong>. For immediate changes, reach +91 {HOTEL_BRAND.phone}.
            </p>

            <button
              type="button"
              className="btn btn--primary"
              style={{ width: '100%' }}
              onClick={handleResetAndClose}
            >
              Return to Estate
            </button>
          </div>
        ) : (
          <form className="booking-drawer__form" onSubmit={handleConfirm}>
            <div className="booking-drawer__section">
              <label htmlFor="drawer-suite" className="drawer-label">
                Selected Residence
              </label>
              <select
                id="drawer-suite"
                className="drawer-input"
                value={bookingDraft.suiteId}
                onChange={(e) => onUpdateDraft({ suiteId: e.target.value })}
              >
                {SUITES_DATA.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — ₹{s.rate.toLocaleString('en-IN')}/night
                  </option>
                ))}
              </select>
            </div>

            <div className="booking-drawer__row-2">
              <div>
                <label htmlFor="drawer-checkin" className="drawer-label">
                  Arrival Date
                </label>
                <input
                  id="drawer-checkin"
                  type="date"
                  className="drawer-input"
                  value={bookingDraft.checkIn}
                  onChange={(e) => onUpdateDraft({ checkIn: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="drawer-checkout" className="drawer-label">
                  Departure Date
                </label>
                <input
                  id="drawer-checkout"
                  type="date"
                  className="drawer-input"
                  value={bookingDraft.checkOut}
                  min={bookingDraft.checkIn}
                  onChange={(e) => onUpdateDraft({ checkOut: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="booking-drawer__section">
              <span className="drawer-label">Estate Enhancements (Optional)</span>
              <div className="enhancement-list">
                {BOOKING_ENHANCEMENTS.map((item) => {
                  const checked = bookingDraft.enhancements.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`enhancement-item ${checked ? 'enhancement-item--active' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleEnhancement(item.id)}
                      />
                      <span className="enhancement-item__text">{item.label}</span>
                      <span className="enhancement-item__price">
                        +₹{item.price.toLocaleString('en-IN')}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="booking-drawer__row-2">
              <div>
                <label htmlFor="guest-name" className="drawer-label">
                  Full Name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  placeholder="Eleanor Vance"
                  className="drawer-input"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="guest-email" className="drawer-label">
                  Email Address
                </label>
                <input
                  id="guest-email"
                  type="email"
                  required
                  placeholder="eleanor@example.com"
                  className="drawer-input"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="booking-drawer__section">
              <label htmlFor="guest-notes" className="drawer-label">
                Arrival &amp; Dietary Preferences
              </label>
              <textarea
                id="guest-notes"
                rows={2}
                placeholder="Quiet courtyard wing, evening herbal tea, flight arrival time..."
                className="drawer-input"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="booking-summary-box">
              <div className="booking-summary-box__row">
                <span>
                  {selectedSuite.name} × {nights} {nights === 1 ? 'night' : 'nights'}
                </span>
                <span>₹{roomSubtotal.toLocaleString('en-IN')}</span>
              </div>
              {enhancementsTotal > 0 && (
                <div className="booking-summary-box__row">
                  <span>Curated Enhancements</span>
                  <span>₹{enhancementsTotal.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="booking-summary-box__row booking-summary-box__total">
                <span>Total Estimate (Taxes Included)</span>
                <span>₹{totalEstimate.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button type="submit" className="btn btn--brass" style={{ width: '100%' }}>
              Confirm Private Request
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
