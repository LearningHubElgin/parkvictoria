import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ManifestoSection from './components/ManifestoSection';
import SuitesSection from './components/SuitesSection';
import CulinarySection from './components/CulinarySection';
import ThermalSection from './components/ThermalSection';
import ExperiencesAndGallery from './components/ExperiencesAndGallery';
import Footer from './components/Footer';
import SuiteModal from './components/SuiteModal';
import ReservationDrawer from './components/ReservationDrawer';
import { SUITES_DATA } from './data/hotelData';

function addDays(baseDate, offset) {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
}

export default function App() {
  const today = new Date().toISOString().split('T')[0];

  const [bookingDraft, setBookingDraft] = useState({
    checkIn: addDays(today, 14),
    checkOut: addDays(today, 17),
    guests: 2,
    suiteId: SUITES_DATA[0].id,
    enhancements: [],
  });

  const [inspectedSuite, setInspectedSuite] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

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

  return (
    <div className="park-hotel-app">
      <Navbar onOpenBooking={() => openBooking()} />

      <main>
        <Hero
          bookingDraft={bookingDraft}
          onUpdateDraft={updateDraft}
          onOpenBooking={openBooking}
        />
        <ManifestoSection />
        <SuitesSection
          onInspectSuite={(suite) => setInspectedSuite(suite)}
          onReserveSuite={(suiteId) => openBooking(suiteId)}
        />
        <CulinarySection onOpenBooking={openBooking} />
        <ThermalSection onOpenBooking={openBooking} />
        <ExperiencesAndGallery onOpenConcierge={() => openBooking()} />
      </main>

      <Footer onOpenBooking={() => openBooking()} />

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
    </div>
  );
}
