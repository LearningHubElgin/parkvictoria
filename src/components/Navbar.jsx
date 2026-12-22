import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { HOTEL_BRAND, NAV_PAGES } from '../data/hotelData';
import BrandLogo from './BrandLogo';

export default function Navbar({ currentPage, onNavigate, onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (e, pageId) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a
            href="/"
            className="site-brand"
            aria-label={HOTEL_BRAND.name}
            onClick={(e) => handleNav(e, 'home')}
          >
            <BrandLogo size="header" />
          </a>

          <nav className="site-nav" aria-label="Primary Navigation">
            {NAV_PAGES.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`site-nav__link ${active ? 'site-nav__link--active' : ''}`}
                  onClick={(e) => handleNav(e, item.id)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <a
              href={HOTEL_BRAND.phoneHref}
              className={`btn ${scrolled ? 'btn--outline-dark' : 'btn--outline-ivory'} site-header__cta site-header__call`}
              aria-label={`Book via Call +91 ${HOTEL_BRAND.phone}`}
            >
              <Phone size={14} strokeWidth={1.6} />
              <span>Book via Call</span>
            </a>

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
            {NAV_PAGES.map((item, idx) => (
              <a
                key={item.id}
                href={item.path}
                aria-current={currentPage === item.id ? 'page' : undefined}
                className={`mobile-drawer__link ${currentPage === item.id ? 'mobile-drawer__link--active' : ''
                  }`}
                onClick={(e) => handleNav(e, item.id)}
              >
                <span className="mobile-drawer__index">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <div className="mobile-drawer__footer">
            <p className="mobile-drawer__address">
              {HOTEL_BRAND.address}
              <br />
              Tel: {HOTEL_BRAND.phone}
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
            <a
              href={HOTEL_BRAND.phoneHref}
              className="btn btn--outline-ivory"
              style={{ width: '100%', marginTop: '0.65rem' }}
              onClick={() => setMobileOpen(false)}
            >
              <Phone size={15} strokeWidth={1.6} />
              <span>Book via Call (+91 {HOTEL_BRAND.phone})</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
