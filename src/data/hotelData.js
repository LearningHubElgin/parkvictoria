import { TEMP_MEDIA_ASSETS } from '../config/tempMedia';
import { HOTEL_MEDIA } from '../config/hotelMedia';

export const HOTEL_BRAND = {
  name: 'Hotel Park Victoria',
  motto: 'A Home Away From Home',
  monogram: 'PV',
  established: 'EST. 1928',
  address: 'Free School St, Esplanade, Taltala, Kolkata, West Bengal 700016',
  shortLocation: 'Free School St, Esplanade · Kolkata',
  city: 'Kolkata, West Bengal 700016',
  phone: '9073967226',
  phoneHref: 'tel:+919073967226',
  whatsappNumber: '919073967226',
  instagramUrl: 'https://www.instagram.com/',
  facebookUrl: 'https://www.facebook.com/',
  email: 'concierge@hotelparkvictoria.example',
  coordinates: '22.55410036685753, 88.3540243775347',
  coordinatesFormatted: '22°33′15″N · 88°21′14″E',
  lat: 22.55410036685753,
  lng: 88.3540243775347,
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=22.55410036685753,88.3540243775347&z=16&output=embed',
  googleMapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=22.55410036685753,88.3540243775347',
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${HOTEL_BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_PAGES = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'architecture', label: 'Architecture', path: '/architecture' },
  { id: 'suites', label: 'Suites', path: '/suites' },
  { id: 'culinary', label: 'Culinary', path: '/culinary' },
  { id: 'gallery', label: 'Gallery', path: '/gallery' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export const ESTATE_FACTS = [
  { label: 'Private Residences', value: '42', detail: 'Suites & Garden Pavilions' },
  { label: 'Walled Grounds', value: '4.2', detail: 'Acres in Historic Esplanade' },
  { label: 'Heritage Wing', value: '1928', detail: 'Restored Colonial Limestone' },
  { label: 'Grand Ballroom', value: '160', detail: 'Banquet & Conference Seating' },
];

export const ARCHITECTURE_PILLARS = [
  {
    code: '01 · MASONRY',
    title: 'Hand-Cut Limestone & Limewash',
    description:
      'Thick load-bearing walls finished in breathable mineral limewash naturally cool interiors against the Calcutta afternoon while preserving serene acoustic stillness.',
  },
  {
    code: '02 · TIMBER',
    title: 'Reclaimed Burmese Teak Joinery',
    description:
      'Original louver shutters, coffered dining ceilings, and pocket chamber doors crafted from century-seasoned Burma teak and burnished brass hardware.',
  },
  {
    code: '03 · COURTYARD',
    title: 'Esplanade Walled Sanctuary',
    description:
      'Minutes from Park Street and Victoria Memorial, yet tucked behind Free School Street’s quiet colonnade and shaded neem and frangipani trees.',
  },
];

export const SUITES_DATA = [
  {
    id: 'penthouse-conservatory',
    name: 'The Conservatory Penthouse',
    wing: 'Penthouse',
    sizeSqM: 185,
    sizeSqFt: '1,990 sq ft',
    view: 'Uninterrupted Esplanade Canopy & Courtyard Panorama',
    bedding: 'Custom Super-King & Private Study',
    rate: 28500,
    image: TEMP_MEDIA_ASSETS.suitePenthouse,
    summary:
      'Spanning the entire fourth-floor parapet, finished in hand-troweled limewash plaster, smoked teak, and private limestone loggias.',
    features: [
      'Private bronze-framed winter garden & dining salon for six',
      'Monolithic honed travertine soaking bath & steam shower',
      '24-hour dedicated house butler and chauffeur airport transfer',
      'Curated Bengali & European heritage monograph library',
    ],
  },
  {
    id: 'walled-garden-pavilion',
    name: 'Walled Garden Pavilion',
    wing: 'Garden Wing',
    sizeSqM: 112,
    sizeSqFt: '1,205 sq ft',
    view: 'Private Frangipani & Stone Courtyard Terrace',
    bedding: 'King Canopy in Handloom Linen',
    rate: 19500,
    image: TEMP_MEDIA_ASSETS.suiteGarden,
    summary:
      'Ground-floor sanctuary opening directly through full-height cedar doors onto a secluded walled stone garden scented with jasmine and fig.',
    features: [
      'Direct private terrace with cool limestone paving',
      'Hand-knotted dhurrie rugs and bespoke saddle-leather seating',
      'Private Darjeeling first-flush tea & botanical pantry',
      'Priority evening dining table at L’Orangerie',
    ],
  },
  {
    id: 'esplanade-deluxe-room',
    name: 'Esplanade Deluxe Room',
    wing: 'Atelier Suites',
    sizeSqM: 42,
    sizeSqFt: '450 sq ft',
    view: 'Quiet Heritage Wing & Gold Damask Salon',
    bedding: 'Carved Timber King Bed & Bistro Table',
    rate: 6800,
    image: HOTEL_MEDIA.deluxeRoom,
    summary:
      'Appointed with a solid carved timber king bed, crisp white linens, gold-damask feature wall, blackout drapes, and a private two-seat dining & work corner.',
    features: [
      'Hand-carved timber queen/king frame with fresh cotton linens',
      'Dedicated two-seat bistro dining & laptop table',
      'Gold floral damask accent wall and warm bedside sconce',
      '24-hour room service and high-speed wireless connectivity',
    ],
  },
  {
    id: 'colonnade-corner-residence',
    name: 'Colonnade Corner Residence',
    wing: 'Atelier Suites',
    sizeSqM: 134,
    sizeSqFt: '1,440 sq ft',
    view: 'Dual Aspect — South Courtyard & Esplanade Colonnade',
    bedding: 'King + Optional Adjoining Studio',
    rate: 22400,
    image: TEMP_MEDIA_ASSETS.heroFacade,
    summary:
      'Flooded with dual-aspect golden-hour light, balancing a formal drawing salon with a hushed sleeping chamber tucked behind pocket teak doors.',
    features: [
      'Corner sitting room with curated Bengal School works on paper',
      'Private cellar cabinet curated by our Head Sommelier',
      'Double travertine vanity and walk-in rain chamber',
      'Priority reservation for L’Orangerie Chef’s Table',
    ],
  },
];

export const CULINARY_MENUS = {
  tasting: {
    title: 'L’Orangerie Evening Tasting',
    subtitle: 'Seven-Course Heritage & Coastal Progression · Chef Henrik Lindqvist',
    hours: 'Tuesday – Sunday · 18:30 to 22:30',
    dressCode: 'Smart Tailored Attire',
    courses: [
      {
        course: 'I',
        name: 'Seared Bay Scallop & Smoked Gondhoraj',
        notes: 'Charred leek ash, cold-pressed mustard-rapeseed oil, citrus oil',
      },
      {
        course: 'II',
        name: 'Hearth-Roasted Celeriac Mille-Feuille',
        notes: 'Black Périgord truffle jus, aged Comté sabayon',
      },
      {
        course: 'III',
        name: 'Line-Caught Bhetki on the Bone',
        notes: 'Champagne beurre blanc, sea aster, preserved Meyer lemon',
      },
      {
        course: 'IV',
        name: 'Slow-Braised Kashmiri Lamb Saddle',
        notes: 'Juniper smoke, black cardamom reduction, parsnip silk',
      },
    ],
  },
  cellar: {
    title: 'The Walnut Bar & Cellar Archive',
    subtitle: 'Rare Vintages, Botanical Aperitifs & Late-Night Digestifs',
    hours: 'Daily · 16:00 to 01:00',
    dressCode: 'Unrushed Evening Salon',
    courses: [
      {
        course: '01',
        name: '1998 Krug Clos du Mesnil (By Coravin)',
        notes: 'Chalk minerality, toasted brioche, candied bergamot',
      },
      {
        course: '02',
        name: 'The Park Victoria Negroni',
        notes: 'Darjeeling & fig-leaf gin, heritage bitter, vermouth di Torino',
      },
      {
        course: '03',
        name: '2009 Château d’Yquem (Glass Pour)',
        notes: 'Saffron blossom, wild Sundarban honeycomb, bitter orange',
      },
      {
        course: '04',
        name: 'Smoked Walnut Old Fashioned',
        notes: 'Single-cask rye, roasted walnut bitters, burnt orange oil',
      },
    ],
  },
  conservatory: {
    title: 'The Morning Conservatory',
    subtitle: 'Sunlit Viennoiserie, Estate Honey & Single-Estate Darjeeling',
    hours: 'Daily · 07:00 to 11:30',
    dressCode: 'Resort & Morning Casual',
    courses: [
      {
        course: 'AM',
        name: 'Cultured Butter Croissant & Sundarban Honeycomb',
        notes: 'Laminated over 72 hours with Normandy butter and estate thyme',
      },
      {
        course: 'AM',
        name: 'Soft-Scrambled Farm Eggs & Truffle',
        notes: 'Shaved white truffle, toasted sourdough brioche',
      },
      {
        course: 'AM',
        name: 'Poached Orchard Pear & Hung Curd',
        notes: 'Toasted pistachio dukkah, wildflower blossom reduction',
      },
      {
        course: 'AM',
        name: 'Castleton First-Flush Darjeeling & Hand-Poured Gesha',
        notes: 'Prepared tableside at 80°C in handmade stoneware',
      },
    ],
  },
};

export const THERMAL_RITUALS = [
  {
    code: 'R-01',
    name: 'Basalt Immersion & Contrast Circuit',
    duration: '90 Min',
    price: 4800,
    description:
      'Guided progression through our 38°C mineral stone pool, Himalayan cedar sauna, and 10°C cold plunge slate vessel.',
  },
  {
    code: 'R-02',
    name: 'Warm Travertine Stone Sculpt',
    duration: '75 Min',
    price: 5900,
    description:
      'Slow myofascial release using hand-shaped warm limestone stones and cold-pressed wild vetiver oil.',
  },
  {
    code: 'R-03',
    name: 'Private Nocturnal Bathhouse',
    duration: '120 Min',
    price: 14500,
    description:
      'Exclusive candlelit hire of the entire subterranean sanctuary after 22:00 with herbal tisanes and chilled champagne.',
  },
];

export const EXPERIENCES_LEDGER = [
  {
    tag: 'ARCHITECTURE & ART',
    title: 'Private Curator Walk of the 1928 Esplanade Wing',
    schedule: 'Thursdays · 17:00',
    description:
      'Explore heritage masonry, bespoke brass hardware, and our rotating private collection near Free School Street with our archivist.',
  },
  {
    tag: 'GASTRONOMY',
    title: 'Subterranean Vault Tasting',
    schedule: 'Fridays & Saturdays · 16:30',
    description:
      'An intimate vertical tasting of four mature Burgundy or Piedmont vintages beneath the limestone foundations.',
  },
  {
    tag: 'BOTANICAL',
    title: 'Dawn Walk in the Walled Gardens',
    schedule: 'Daily · 07:30',
    description:
      'Head Gardener leads a quiet morning stroll through heirloom jasmine, frangipani trees, and medicinal herbs.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    media: HOTEL_MEDIA.receptionLounge,
    caption: '01 / Main Reception Desk & Park Victoria Crest Wall',
    category: 'Reception',
    aspect: '16 / 10',
  },
  {
    id: 'gal-2',
    media: HOTEL_MEDIA.deluxeRoom,
    caption: '02 / Esplanade Deluxe Room — Timber & Gold Damask',
    category: 'Rooms',
    aspect: '16 / 10',
  },
  {
    id: 'gal-3',
    media: HOTEL_MEDIA.banquetBallroom,
    caption: '03 / Grand Banquet & Celebration Ballroom',
    category: 'Events',
    aspect: '4 / 3',
  },
  {
    id: 'gal-4',
    media: HOTEL_MEDIA.culinaryHandi,
    caption: '04 / Signature Handi Curry, Tandoor & Butter Naan',
    category: 'Dining',
    aspect: '4 / 3',
  },
  {
    id: 'gal-5',
    media: HOTEL_MEDIA.conferenceLive,
    caption: '05 / Corporate Seminars & Live Conventions',
    category: 'Conferences',
    aspect: '4 / 3',
  },
  {
    id: 'gal-6',
    media: TEMP_MEDIA_ASSETS.heroFacade,
    caption: '06 / Evening Courtyard Colonnade Study',
    category: 'Architecture',
    aspect: '4 / 3',
  },
  {
    id: 'gal-7',
    media: HOTEL_MEDIA.guestCorridor,
    caption: '07 / Private Guest Wing Corridor',
    category: 'Interiors',
    aspect: '4 / 3',
    objectPosition: 'center 48%',
  },
  {
    id: 'gal-8',
    media: HOTEL_MEDIA.diningThali,
    caption: '08 / Traditional Homestyle Thali Service',
    category: 'Dining',
    aspect: '4 / 3',
    objectPosition: 'center 58%',
  },
];

export const BOOKING_ENHANCEMENTS = [
  { id: 'chauffeur', label: 'Private Chauffeur Airport Transfer (CCU)', price: 3200 },
  { id: 'tasting', label: 'L’Orangerie Seven-Course Tasting for Two', price: 7800 },
  { id: 'early-checkout', label: 'Early Check-In & Late Departure Privilege', price: 2500 },
];
