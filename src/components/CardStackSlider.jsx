import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { HOTEL_MEDIA } from '../config/hotelMedia';
import { GoldenFriezeBorder, GoldenSectionFrame, RoyalFiligreeRule } from './RoyalOrnament';

const STACK_SLIDES = [
  {
    id: 'stack-1',
    tag: 'RECEPTION & CREST',
    title: 'Main Reception Sanctuary',
    description:
      'Backlit gold-crest arrival desk, warm coffered cove illumination, and quiet lounge seating off Free School Street.',
    media: HOTEL_MEDIA.receptionLounge,
  },
  {
    id: 'stack-2',
    tag: 'PENTHOUSE WING',
    title: 'The Conservatory Penthouse',
    description:
      'Hand-carved ivory headboard, royal navy drapery accents, and tranquil limestone-toned plaster proportions.',
    media: HOTEL_MEDIA.royalSuite,
  },
  {
    id: 'stack-3',
    tag: 'FAMILY SUITE',
    title: 'Royal Twin-Double Residence',
    description:
      'Dual full-size beds appointed with navy runners, mirrored timber armoire, and bespoke five-panel artwork.',
    media: HOTEL_MEDIA.royalTwinSuite,
  },
  {
    id: 'stack-4',
    tag: 'HERITAGE KING',
    title: 'Carved-Teak & Marble Chamber',
    description:
      'Traditional carved Burmese teak bedframe paired with veined black marble dado walls and warm plank flooring.',
    media: HOTEL_MEDIA.carvedTeakKing,
  },
  {
    id: 'stack-5',
    tag: 'ATELIER SUITES',
    title: 'Esplanade Deluxe Room',
    description:
      'Solid timber king bed set against gold damask wallpaper with dedicated private dining and study seating.',
    media: HOTEL_MEDIA.deluxeRoom,
  },
  {
    id: 'stack-6',
    tag: 'CELEBRATIONS',
    title: 'Grand Banquet Ballroom',
    description:
      'Illuminated coffered reception hall dressed in ivory linens and champagne sashes for 160-guest galas.',
    media: HOTEL_MEDIA.banquetBallroom,
  },
  {
    id: 'stack-7',
    tag: 'L’ORANGERIE KITCHEN',
    title: 'Candlelit Heritage Dining',
    description:
      'Slow-simmered earthen handi curries and flaky tandoor breads served beneath warm brass candlelight.',
    media: HOTEL_MEDIA.culinaryHandi,
  },
  {
    id: 'stack-8',
    tag: 'PRIVATE WINGS',
    title: 'Whisper-Quiet Suite Corridors',
    description:
      'Fluted bronze-gold textured walls and solid Burma teak chamber doors guiding guests to stillness.',
    media: HOTEL_MEDIA.guestCorridor,
  },
];

export default function CardStackSlider({ onReserve, onViewGallery }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const total = STACK_SLIDES.length;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const activeSlide = STACK_SLIDES[activeIndex];
  const progressPercent = ((activeIndex + 1) / total) * 100;

  return (
    <section
      className="card-stack-section dark-framed-section"
      aria-label="Architectural Card Stacking Showcase"
    >
      <GoldenFriezeBorder />
      <GoldenSectionFrame />

      <div className="container">
        <div
          className="card-stack-grid"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Editorial Column */}
          <div className="card-stack-copy">
            <span className="eyebrow eyebrow--ivory">
              <span className="eyebrow-rule" />
              Interactive Monograph · {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>

            <h2 className="display-heading card-stack-copy__heading">
              Inside Park Victoria — <em>Layered</em> Sanctuaries
            </h2>

            <RoyalFiligreeRule tone="gold" showCrown />

            <div className="card-stack-meta">
              <span className="card-stack-meta__tag">{activeSlide.tag}</span>
              <h3 className="display-heading card-stack-meta__title">{activeSlide.title}</h3>
              <p className="card-stack-meta__desc">{activeSlide.description}</p>
            </div>

            <div className="card-stack-actions">
              <div className="card-stack-arrows" role="group" aria-label="Slider controls">
                <button
                  type="button"
                  className="card-stack-arrow-btn"
                  aria-label="Previous card"
                  onClick={goPrev}
                >
                  <ArrowLeft size={16} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  className="card-stack-arrow-btn"
                  aria-label="Next card"
                  onClick={goNext}
                >
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  className="card-stack-arrow-btn"
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  onClick={() => setIsPaused((p) => !p)}
                >
                  {isPaused ? <Play size={14} strokeWidth={1.5} /> : <Pause size={14} strokeWidth={1.5} />}
                </button>
              </div>

              {onViewGallery ? (
                <button type="button" className="btn btn--outline-ivory" onClick={onViewGallery}>
                  Explore Full Archive
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              ) : (
                <button type="button" className="btn btn--primary" onClick={onReserve}>
                  Reserve a Stay
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              )}
            </div>
          </div>

          {/* Right Stacked Deck & Bottom Progress Track */}
          <div className="card-stack-stage-wrap">
            <div
              className="card-stack-deck"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {STACK_SLIDES.map((slide, idx) => {
                const offset = (idx - activeIndex + total) % total;
                let stateClass = 'card-stack-item--hidden';
                if (offset === 0) stateClass = 'card-stack-item--front';
                else if (offset === 1) stateClass = 'card-stack-item--pos-1';
                else if (offset === 2) stateClass = 'card-stack-item--pos-2';
                else if (offset === 3) stateClass = 'card-stack-item--pos-3';
                else if (offset === total - 1) stateClass = 'card-stack-item--exit';

                return (
                  <button
                    key={slide.id}
                    type="button"
                    className={`card-stack-item ${stateClass}`}
                    onClick={() => {
                      if (offset === 0) goNext();
                      else setActiveIndex(idx);
                    }}
                    aria-label={`${slide.title} (${offset === 0 ? 'Click for next card' : 'Click to bring forward'})`}
                    aria-hidden={offset >= 4 && offset < total - 1}
                    tabIndex={offset === 0 ? 0 : -1}
                  >
                    <div className="card-stack-item__frame">
                      <img src={slide.media.src} alt={slide.media.alt} loading="eager" />
                      <div className="card-stack-item__overlay">
                        <span className="card-stack-item__num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="card-stack-item__label">{slide.tag}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="card-stack-progress" aria-hidden="true">
              <div className="card-stack-progress__track">
                <div
                  className="card-stack-progress__fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="card-stack-progress__steps">
                {STACK_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`card-stack-step ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Jump to ${s.title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
