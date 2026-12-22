import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PageBanner from './components/PageBanner';
import ManifestoSection from './components/ManifestoSection';
import SuitesSection from './components/SuitesSection';
import CardStackSlider from './components/CardStackSlider';
import CulinarySection from './components/CulinarySection';
import ExperiencesAndGallery from './components/ExperiencesAndGallery';
import ContactSection from './components/ContactSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import SuiteModal from './components/SuiteModal';
import ReservationDrawer from './components/ReservationDrawer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { NAV_PAGES, SUITES_DATA } from './data/hotelData';
import { GoldenFriezeBorder } from './components/RoyalOrnament';

function addDays(baseDate, offset) {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
}

function resolvePageFromPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const match = NAV_PAGES.find((p) => p.path === clean);
  return match ? match.id : 'home';
}

export default function App() {
  const today = new Date().toISOString().split('T')[0];

  const [currentPage, setCurrentPage] = useState(() =>
    resolvePageFromPath(window.location.pathname)
  );

  const [bookingDraft, setBookingDraft] = useState({
    checkIn: addDays(today, 14),
    checkOut: addDays(today, 17),
    guests: 2,
    suiteId: SUITES_DATA[0].id,
    enhancements: [],
  });

  const [inspectedSuite, setInspectedSuite] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handlePop = () => {
      setCurrentPage(resolvePageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const navigateTo = (pageId) => {
    const target = NAV_PAGES.find((p) => p.id === pageId) || NAV_PAGES[0];
    if (window.location.pathname !== target.path) {
      window.history.pushState({}, '', target.path);
    }
    setCurrentPage(target.id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const updateDraft = (patch) => {
    setBookingDraft((prev) => ({ ...prev, ...patch }));
  };

  const openBooking = (suiteId, extraEnhancements) => {
    setBookingDraft((prev) => ({
      ...prev,
      suiteId: suiteId || prev.suiteId,
      enhancements: extraEnhancements
        ? Array.from(new Set([...prev.enhancements, ...extraEnhancements]))
        : prev.enhancements,
    }));
    setDrawerOpen(true);
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case 'architecture':
        return (
          <>
            <PageBanner
              eyebrow="01 · Heritage & Design"
              title="Esplanade"
              emphasis="Architecture"
              subtitle="Hand-cut 1928 masonry, reclaimed Burmese teak, and four acres of shaded walled gardens off Free School Street."
              onNavigateHome={() => navigateTo('home')}
            />
            <div className="cream-atelier-band">
              <ManifestoSection showPillars />
            </div>
            <LocationSection onOpenBooking={openBooking} />
          </>
        );

      case 'suites':
        return (
          <>
            <PageBanner
              eyebrow="02 · Private Accommodations"
              title="Residences &"
              emphasis="Garden Sanctuary"
              subtitle="Forty-two quiet chambers calibrated for stillness, natural daylight, and bespoke butler service in Esplanade."
              onNavigateHome={() => navigateTo('home')}
            />
            <div className="cream-atelier-band">
              <SuitesSection
                onInspectSuite={(suite) => setInspectedSuite(suite)}
                onReserveSuite={(suiteId) => openBooking(suiteId)}
              />
            </div>
            <LocationSection onOpenBooking={openBooking} />
          </>
        );

      case 'culinary':
        return (
          <>
            <PageBanner
              eyebrow="03 · Gastronomie & Cellar"
              title="L’Orangerie &"
              emphasis="The Walnut Bar"
              subtitle="Candlelit seasonal tastings, Bengal coastal harvests, and rare cellar pours."
              onNavigateHome={() => navigateTo('home')}
              hideBottomFrieze
            />
            <CulinarySection onOpenBooking={openBooking} />
            <LocationSection onOpenBooking={openBooking} />
          </>
        );

      case 'gallery':
        return (
          <>
            <PageBanner
              eyebrow="04 · Monograph & Calendar"
              title="Visual"
              emphasis="Archive"
              subtitle="Architectural studies in limestone, banquet celebrations, and seasonal estate gatherings."
              onNavigateHome={() => navigateTo('home')}
              hideBottomFrieze
            />
            <ExperiencesAndGallery onOpenConcierge={() => openBooking()} />
            <LocationSection onOpenBooking={openBooking} />
          </>
        );

      case 'contact':
        return (
          <>
            <PageBanner
              eyebrow="05 · Concierge & Reservations"
              title="Contact &"
              emphasis="Arrival"
              subtitle="Reach our 24-hour Esplanade house desk for room stays, banquet bookings, and airport transfers."
              onNavigateHome={() => navigateTo('home')}
            />
            <div className="cream-atelier-band">
              <ContactSection onOpenBooking={openBooking} />
            </div>
            <LocationSection onOpenBooking={openBooking} />
          </>
        );

      case 'home':
      default:
        return (
          <>
            <Hero
              bookingDraft={bookingDraft}
              onUpdateDraft={updateDraft}
              onOpenBooking={openBooking}
            />
            <GoldenFriezeBorder />
            <div className="cream-atelier-band">
              <ManifestoSection />
            </div>
            <CardStackSlider
              onReserve={() => openBooking()}
              onViewGallery={() => navigateTo('gallery')}
            />
            <GoldenFriezeBorder />
            <div className="cream-atelier-band">
              <SuitesSection
                onInspectSuite={(suite) => setInspectedSuite(suite)}
                onReserveSuite={(suiteId) => openBooking(suiteId)}
              />
            </div>
            <CulinarySection onOpenBooking={openBooking} />
            <ExperiencesAndGallery onOpenConcierge={() => openBooking()} />
            <LocationSection onOpenBooking={openBooking} />
          </>
        );
    }
  };

  return (
    <div className="park-hotel-app">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenBooking={() => openBooking()}
      />

      <main>{renderPageContent()}</main>

      <Footer onNavigate={navigateTo} onOpenBooking={() => openBooking()} />

      <SuiteModal
        suite={inspectedSuite}
        onClose={() => setInspectedSuite(null)}
        onReserve={(suiteId) => openBooking(suiteId)}
      />

      <ReservationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        bookingDraft={bookingDraft}
        onUpdateDraft={updateDraft}
      />

      <FloatingWhatsApp />
    </div>
  );
}
