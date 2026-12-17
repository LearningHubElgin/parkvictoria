import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { HOTEL_MEDIA } from '../config/hotelMedia';
import { EXPERIENCES_LEDGER, GALLERY_ITEMS } from '../data/hotelData';
import { GoldenFriezeBorder, GoldenSectionFrame } from './RoyalOrnament';

export default function ExperiencesAndGallery({ onOpenConcierge }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <>
      <section className="experiences-section dark-framed-section">
        <GoldenFriezeBorder />
        <GoldenSectionFrame />
        <div className="container">
          <div className="section-header section-header--dark">
            <div>
              <span className="eyebrow eyebrow--ivory">
                <span className="eyebrow-rule" />
                05 · Seasonal Estate Calendar
              </span>
              <h2 className="display-heading section-header__title">
                Quiet <em>Gatherings</em> &amp; Curated Walks
              </h2>
            </div>

            <button type="button" className="btn btn--outline-ivory" onClick={onOpenConcierge}>
              Request Private Itinerary
            </button>
          </div>

          <div className="experiences-grid">
            {EXPERIENCES_LEDGER.map((item) => (
              <article key={item.title} className="experience-card">
                <div className="experience-card__top">
                  <span className="experience-card__tag">{item.tag}</span>
                  <span className="experience-card__schedule">{item.schedule}</span>
                </div>
                <h3 className="display-heading experience-card__title">{item.title}</h3>
                <p className="experience-card__desc">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="banquet-showcase">
            <figure className="banquet-card">
              <div className="media-frame media-frame--interactive banquet-card__frame">
                <img
                  src={HOTEL_MEDIA.banquetBallroom.src}
                  alt={HOTEL_MEDIA.banquetBallroom.alt}
                  loading="lazy"
                />
              </div>
              <figcaption className="banquet-card__caption">
                <span>GRAND BANQUET BALLROOM</span>
                <span>ROUND-TABLE CELEBRATIONS &amp; RECEPTIONS</span>
              </figcaption>
            </figure>

            <figure className="banquet-card">
              <div className="media-frame media-frame--interactive banquet-card__frame">
                <img
                  src={HOTEL_MEDIA.conferenceLive.src}
                  alt={HOTEL_MEDIA.conferenceLive.alt}
                  loading="lazy"
                />
              </div>
              <figcaption className="banquet-card__caption">
                <span>CONFERENCE &amp; SEMINAR HALL</span>
                <span>STAGE AUDIOVISUALS &amp; CORPORATE SUMMITS</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <GoldenFriezeBorder />

      <section id="gallery" className="gallery-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-rule" />
                06 · Visual Monograph
              </span>
              <h2 className="display-heading section-header__title">
                Studies in <em>Stone &amp; Light</em>
              </h2>
            </div>
            <p className="gallery-section__note">
              Click any study to inspect in full architectural frame.
            </p>
          </div>

          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.caption}`}
              >
                <div
                  className="media-frame media-frame--interactive gallery-tile__frame"
                  style={{ aspectRatio: item.aspect }}
                >
                  <img
                    src={item.media.src}
                    alt={item.media.alt}
                    loading="lazy"
                    style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                  />
                </div>
                <div className="gallery-tile__caption">
                  <span>{item.caption}</span>
                  <span className="gallery-tile__cat">{item.category}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__header">
              <span className="lightbox__counter">
                PLATE 0{lightboxIndex + 1} / 0{GALLERY_ITEMS.length} · {activePhoto.category}
              </span>
              <button
                type="button"
                className="lightbox__close"
                aria-label="Close gallery lightbox"
                onClick={() => setLightboxIndex(null)}
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="lightbox__image-wrap">
              <img src={activePhoto.media.src} alt={activePhoto.media.alt} />
            </div>

            <div className="lightbox__footer">
              <p className="lightbox__caption">{activePhoto.caption}</p>
              <div className="lightbox__nav">
                <button
                  type="button"
                  className="btn btn--outline-ivory"
                  aria-label="Previous plate"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                >
                  <ArrowLeft size={15} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  className="btn btn--outline-ivory"
                  aria-label="Next plate"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)}
                >
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
