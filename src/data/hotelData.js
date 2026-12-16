import { TEMP_MEDIA_ASSETS } from '../config/tempMedia';

export const HOTEL_BRAND = {
  name: 'The Park Hotel',
  monogram: 'PH',
  established: 'EST. 1928',
  location: '14 St. James’s Walk, Regent Quarter',
  city: 'London SW1A',
  phone: '+44 20 7946 0812',
  email: 'concierge@theparkhotel.example',
  coordinates: '51°30′26″N · 0°08′14″W',
};

export const ESTATE_FACTS = [
  { label: 'Private Residences', value: '42', detail: 'Suites & Garden Pavilions' },
  { label: 'Walled Grounds', value: '4.2', detail: 'Acres of Restored Cedar & Cypress' },
  { label: 'Heritage Wing', value: '1928', detail: 'Portland Limestone Architecture' },
  { label: 'Thermal Springs', value: '38°C', detail: 'Subterranean Basalt Mineral Pool' },
];

export const SUITES_DATA = [
  {
    id: 'penthouse-conservatory',
    name: 'The Conservatory Penthouse',
    wing: 'Penthouse',
    sizeSqM: 185,
    sizeSqFt: '1,990 sq ft',
    view: 'Uninterrupted Canopy & Courtyard Panorama',
    bedding: 'Custom Super-King & Private Study',
    rate: 1950,
    image: TEMP_MEDIA_ASSETS.suitePenthouse,
    summary:
      'Spanning the entire fourth-floor parapet, finished in hand-troweled limewash plaster, smoked European oak, and private limestone loggias.',
    features: [
      'Private bronze-framed winter garden & dining salon for six',
      'Monolithic honed travertine soaking bath & steam shower',
      '24-hour dedicated house butler and chauffeur arrival transfer',
      'Curated vinyl & monograph library by Heywood Hill',
    ],
  },
  {
    id: 'walled-garden-pavilion',
    name: 'Walled Garden Pavilion',
    wing: 'Garden Wing',
    sizeSqM: 112,
    sizeSqFt: '1,205 sq ft',
    view: 'Private Cedar & Stone Courtyard Terrace',
    bedding: 'King Canopy in Belgian Linen',
    rate: 1280,
    image: TEMP_MEDIA_ASSETS.suiteGarden,
    summary:
      'Ground-floor sanctuary opening directly through full-height cedar doors onto a secluded walled stone garden scented with rosemary and fig.',
    features: [
      'Direct private terrace with heated limestone paving',
      'Hand-woven wool rugs and bespoke cognac saddle-leather seating',
      'In-room fireplace and private herbal tea pantry',
      'Complimentary evening access to the Thermal Sanctuary',
    ],
  },
  {
    id: 'limestone-atelier-suite',
    name: 'Limestone Atelier Suite',
    wing: 'Atelier Suites',
    sizeSqM: 88,
    sizeSqFt: '945 sq ft',
    view: 'East Courtyard Reflecting Pool',
    bedding: 'King Platform Bed in Raw Silk',
    rate: 890,
    image: TEMP_MEDIA_ASSETS.lobbyAtrium,
    summary:
      'Proportioned with 4.2-meter ceilings, original 1928 tall casement windows, and a sculptural writing desk facing the quiet morning reflection pool.',
    features: [
      'Acoustic-insulated double tall windows overlooking the colonnade',
      'Separate dressing gallery in dark fumed oak',
      'Aged brass fixtures and botanical apothecary amenities',
      'Morning breakfast served in-suite or at L’Orangerie',
    ],
  },
  {
    id: 'colonnade-corner-residence',
    name: 'Colonnade Corner Residence',
    wing: 'Atelier Suites',
    sizeSqM: 134,
    sizeSqFt: '1,440 sq ft',
    view: 'Dual Aspect — South Park & West Colonnade',
    bedding: 'King + Optional Adjoining Studio',
    rate: 1490,
    image: TEMP_MEDIA_ASSETS.heroFacade,
    summary:
      'Flooded with dual-aspect golden-hour light, balancing formal entertaining space with a hushed sleeping chamber tucked behind pocket walnut doors.',
    features: [
      'Corner sitting room with curated twentieth-century works on paper',
      'Private cellar cabinet stocked by our Head Sommelier',
      'Double travertine vanity and heated floor slabs',
      'Priority reservation for L’Orangerie Chef’s Table',
    ],
  },
];

export const CULINARY_MENUS = {
  tasting: {
    title: 'L’Orangerie Evening Tasting',
    subtitle: 'Seven-Course Seasonal Progression · Chef Henrik Lindqvist',
    hours: 'Tuesday – Sunday · 18:30 to 22:30',
    dressCode: 'Smart Tailored Attire',
    courses: [
      {
        course: 'I',
        name: 'Hand-Dived Orkney Scallop',
        notes: 'Smoked roe emulsion, charred leek ash, cold-pressed rapeseed',
      },
      {
        course: 'II',
        name: 'Hearth-Roasted Celeriac Mille-Feuille',
        notes: 'Black Périgord truffle jus, aged Comté sabayon',
      },
      {
        course: 'III',
        name: 'Line-Caught Turbot on the Bone',
        notes: 'Champagne beurre blanc, sea aster, preserved Meyer lemon',
      },
      {
        course: 'IV',
        name: 'Dry-Aged Highlands Venison Loin',
        notes: 'Juniper smoke, pickled damson plum, parsnip cream',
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
        name: 'The Park Negroni',
        notes: 'Fig-leaf infused gin, 1970s-style bitter, aged vermouth di Torino',
      },
      {
        course: '03',
        name: '2009 Château d’Yquem (Glass Pour)',
        notes: 'Saffron blossom, honeycomb, bitter Seville marmalade',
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
    subtitle: 'Sunlit Viennoiserie, Estate Honey & Single-Origin Roasts',
    hours: 'Daily · 07:00 to 11:30',
    dressCode: 'Resort & Morning Casual',
    courses: [
      {
        course: 'AM',
        name: 'Cultured Butter Croissant & Rooftop Honeycomb',
        notes: 'Laminated over 72 hours with Normandy butter and estate thyme',
      },
      {
        course: 'AM',
        name: 'Soft-Scrambled Burford Browns',
        notes: 'Shaved white Alba truffle, toasted sourdough brioche',
      },
      {
        course: 'AM',
        name: 'Poached Quince & Sheep’s Milk Yogurt',
        notes: 'Toasted pistachio dukkah, wildflower blossom reduction',
      },
      {
        course: 'AM',
        name: 'Kyoto Gyokuro & Hand-Poured Gesha',
        notes: 'Prepared tableside at 70°C in handmade stoneware',
      },
    ],
  },
};

export const THERMAL_RITUALS = [
  {
    code: 'R-01',
    name: 'Basalt Immersion & Contrast Circuit',
    duration: '90 Min',
    price: 220,
    description:
      'Guided progression through our 38°C mineral stone pool, Himalayan cedar sauna, and 10°C cold plunge slate vessel.',
  },
  {
    code: 'R-02',
    name: 'Warm Travertine Stone Sculpt',
    duration: '75 Min',
    price: 265,
    description:
      'Slow myofascial release using hand-shaped warm limestone stones and cold-pressed wild vetiver oil.',
  },
  {
    code: 'R-03',
    name: 'Private Nocturnal Bathhouse',
    duration: '120 Min',
    price: 640,
    description:
      'Exclusive candlelit hire of the entire subterranean sanctuary after 22:00 with herbal tisanes and chilled champagne.',
  },
];

export const EXPERIENCES_LEDGER = [
  {
    tag: 'ARCHITECTURE & ART',
    title: 'Private Curator Walk of the 1928 Wing',
    schedule: 'Thursdays · 17:00',
    description:
      'Explore original Portland stone masonry, bespoke bronze hardware, and our rotating private collection with our archivist.',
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
      'Head Gardener Clara Vance leads a quiet morning stroll through heirloom roses, espaliered pear trees, and medicinal herbs.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    media: TEMP_MEDIA_ASSETS.heroFacade,
    caption: '01 / West Colonnade & Reflecting Pool at Dusk',
    category: 'Architecture',
  },
  {
    id: 'gal-2',
    media: TEMP_MEDIA_ASSETS.lobbyAtrium,
    caption: '02 / The Limestone Reception Monolith & Library',
    category: 'Interiors',
  },
  {
    id: 'gal-3',
    media: TEMP_MEDIA_ASSETS.suitePenthouse,
    caption: '03 / The Conservatory Penthouse — Golden Hour',
    category: 'Residences',
  },
  {
    id: 'gal-4',
    media: TEMP_MEDIA_ASSETS.suiteGarden,
    caption: '04 / Ground-Floor Walled Garden Pavilion',
    category: 'Residences',
  },
  {
    id: 'gal-5',
    media: TEMP_MEDIA_ASSETS.diningRoom,
    caption: '05 / L’Orangerie Candlelit Evening Service',
    category: 'Culinary',
  },
  {
    id: 'gal-6',
    media: TEMP_MEDIA_ASSETS.spaBath,
    caption: '06 / Subterranean Basalt Thermal Sanctuary',
    category: 'Wellness',
  },
];

export const BOOKING_ENHANCEMENTS = [
  { id: 'chauffeur', label: 'Private Bentley Airport Arrival Transfer', price: 195 },
  { id: 'tasting', label: 'L’Orangerie Seven-Course Tasting for Two', price: 380 },
  { id: 'nocturnal-spa', label: 'Private Nocturnal Bathhouse Reservation', price: 640 },
];
