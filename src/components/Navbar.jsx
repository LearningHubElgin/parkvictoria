import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HOTEL_BRAND } from '../data/hotelData';

const NAV_LINKS = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'Suites', href: '#suites' },
  { label: 'Culinary', href: '#culinary' },
  { label: 'Thermal Baths', href: '#thermal' },
  { label: 'Gallery', href: '#gallery' },
];

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a href="#top" className="site-brand" aria-label={HOTEL_BRAND.name}>
            <span className="site-brand__monogram">{HOTEL_BRAND.monogram}</span>
            <span className="site-brand__meta">
              <span className="site-brand__name">{HOTEL_BRAND.name}</span>
              <span className="site-brand__est">{HOTEL_BRAND.established} · LONDON</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="site-nav__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className={`btn ${scrolled ? 'btn--primary' : 'btn--outline-ivory'} site-header__cta`}
              onClick={() => onOpenBooking()}
            >
              Reserve a Stay
            </button>

            <button
              type="button"
              className="site-header__menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-drawer__links">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer__link"
                onClick={handleLinkClick}
              >
                <span className="mobile-drawer__index">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <div className="mobile-drawer__footer">
            <p className="mobile-drawer__address">
              {HOTEL_BRAND.location}
              <br />
              {HOTEL_BRAND.city}
            </p>
            <button
              type="button"
              className="btn btn--brass"
              style={{ width: '100%' }}
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
            >
              Reserve a Stay
            </button>
          </div>
        </div>
      )}
    </>
  );
}
