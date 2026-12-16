import React, { useRef, useState } from 'react';
import { ArrowRight, Film, Image as ImageIcon } from 'lucide-react';
import { TEMP_MEDIA_ASSETS } from '../config/tempMedia';
import { HOTEL_BRAND, SUITES_DATA } from '../data/hotelData';
import { RoyalFiligreeRule } from './RoyalOrnament';

export default function Hero({ bookingDraft, onUpdateDraft, onOpenBooking }) {
  const [playFilm, setPlayFilm] = useState(true);
  const videoRef = useRef(null);

  const toggleMediaMode = () => {
    const next = !playFilm;
    setPlayFilm(next);
    if (videoRef.current) {
      if (next) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  };

  const handleCheckAvailability = (e) => {
    e.preventDefault();
    onOpenBooking(bookingDraft.suiteId);
  };

  return (
    <section id="top" className="hero">
      <div className="hero__backdrop">
        {playFilm ? (
          <video
            ref={videoRef}
            className="hero__media"
            autoPlay
            loop
            muted
            playsInline
            poster={TEMP_MEDIA_ASSETS.heroFilm.poster}
            aria-label={TEMP_MEDIA_ASSETS.heroFilm.alt}
          >
            <source src={TEMP_MEDIA_ASSETS.heroFilm.src} type="video/webm" />
          </video>
        ) : (
          <img
            src={TEMP_MEDIA_ASSETS.heroFacade.src}
            alt={TEMP_MEDIA_ASSETS.heroFacade.alt}
            className="hero__media"
          />
        )}
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="container hero__content">
        <div className="hero__top-meta fade-in-up">
          <span className="eyebrow eyebrow--ivory">
            <span className="eyebrow-rule" />
            {HOTEL_BRAND.shortLocation}
          </span>
          <button
            type="button"
            className="hero__media-toggle"
            onClick={toggleMediaMode}
            title="Switch between architectural ambient film and still photography"
          >
            {playFilm ? <ImageIcon size={14} strokeWidth={1.5} /> : <Film size={14} strokeWidth={1.5} />}
            <span>{playFilm ? 'View Still' : 'Play Film'}</span>
          </button>
        </div>

        <div className="hero__headline-wrap fade-in-up">
          <div className="hero__motto-plaque">
            <RoyalFiligreeRule tone="gold" showCrown />
            <span>{HOTEL_BRAND.motto}</span>
          </div>
          <h1 className="display-heading hero__title">
            A Quiet <em>Architectural</em>
            <br />
            Sanctuary in Stone.
          </h1>
          <p className="hero__subtitle">
            Forty-two limestone suites and walled garden pavilions tucked off Free School Street in
            historic Esplanade, Kolkata. Designed for unhurried stays, nocturnal dining, and quiet
            restoration.
          </p>
        </div>

        {/* Sharp 90-Degree Horizontal Booking Bar */}
        <form className="booking-bar fade-in-up" onSubmit={handleCheckAvailability}>
          <div className="booking-bar__field">
            <label htmlFor="hero-checkin" className="booking-bar__label">
              Arrival
            </label>
            <input
              id="hero-checkin"
              type="date"
              className="booking-bar__input"
              value={bookingDraft.checkIn}
              onChange={(e) => onUpdateDraft({ checkIn: e.target.value })}
              required
            />
          </div>

          <div className="booking-bar__field">
            <label htmlFor="hero-checkout" className="booking-bar__label">
              Departure
            </label>
            <input
              id="hero-checkout"
              type="date"
              className="booking-bar__input"
              value={bookingDraft.checkOut}
              min={bookingDraft.checkIn}
              onChange={(e) => onUpdateDraft({ checkOut: e.target.value })}
              required
            />
          </div>

          <div className="booking-bar__field">
            <label htmlFor="hero-guests" className="booking-bar__label">
              Guests
            </label>
            <select
              id="hero-guests"
              className="booking-bar__input"
              value={bookingDraft.guests}
              onChange={(e) => onUpdateDraft({ guests: Number(e.target.value) })}
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
            </select>
          </div>

          <div className="booking-bar__field">
            <label htmlFor="hero-suite" className="booking-bar__label">
              Residence
            </label>
            <select
              id="hero-suite"
              className="booking-bar__input"
              value={bookingDraft.suiteId}
              onChange={(e) => onUpdateDraft({ suiteId: e.target.value })}
            >
              {SUITES_DATA.map((suite) => (
                <option key={suite.id} value={suite.id}>
                  {suite.name}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn--brass booking-bar__submit">
            <span>Check Availability</span>
            <ArrowRight size={15} strokeWidth={1.5} />
          </button>
        </form>
      </div>
    </section>
  );
}
