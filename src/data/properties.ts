import type { ConfiguratorState } from '../types/configurator';

export type PropertyCategory = 'Modern Villa' | 'Penthouse' | 'Coastal' | 'Alpine';

export interface Property {
  id: string;
  title: string;
  location: string;
  category: PropertyCategory;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  lotSize: string;
  yearBuilt: number;
  status: 'Available' | 'Pre-Construction' | 'Private Listing';
  image: string;
  architect: string;
  description: string;
  highlights: string[];
  presetConfig: Partial<ConfiguratorState>;
}

export const PROPERTIES: Property[] = [
  {
    id: 'solis-ridge',
    title: 'Solis Ridge Pavilion',
    location: 'Paradise Valley, Arizona',
    category: 'Modern Villa',
    price: 3450000,
    beds: 4,
    baths: 4.5,
    sqft: 4820,
    lotSize: '1.4 Acres',
    yearBuilt: 2026,
    status: 'Available',
    image: '/images/hero-villa.jpg',
    architect: 'Studio Kengo & Partners',
    description:
      'Anchored into desert limestone ledges, Solis Ridge pairs monumental travertine planes with effortless indoor-outdoor glass walls and a 60-foot zero-edge lap pool.',
    highlights: [
      'Floor-to-ceiling motorized Vitrocsa glazing',
      'Private desert courtyard with sculptural olive trees',
      'Wine vault for 800 bottles & wellness spa wing',
    ],
    presetConfig: {
      model: 'pavilion',
      facade: 'limestone',
      trim: 'bronze',
      glazing: 'clear',
      addons: { pool: true, pergola: true, garage: false, solar: true },
    },
  },
  {
    id: 'obsidian-overlook',
    title: 'The Obsidian Overlook',
    location: 'Beverly Hills, California',
    category: 'Modern Villa',
    price: 4950000,
    beds: 5,
    baths: 5.5,
    sqft: 5640,
    lotSize: '0.85 Acres',
    yearBuilt: 2026,
    status: 'Pre-Construction',
    image: '/images/prop-cantilever.jpg',
    architect: 'Vanguard Atelier',
    description:
      'A dramatic two-story cantilever clad in Japanese charred cedar and board-formed concrete, hovering above canyon vistas with panoramic sunset terraces.',
    highlights: [
      '28-foot cantilevered primary suite volume',
      'Showroom-lit 2-car glass pavilion garage',
      'Smart Lutron architectural lighting throughout',
    ],
    presetConfig: {
      model: 'cantilever',
      facade: 'cedar',
      trim: 'obsidian',
      glazing: 'bronze-tint',
      addons: { pool: true, pergola: true, garage: true, solar: false },
    },
  },
  {
    id: 'mare-terrace',
    title: 'Mare Sky Penthouse',
    location: 'Miami Beach, Florida',
    category: 'Penthouse',
    price: 5800000,
    beds: 4,
    baths: 4.5,
    sqft: 4400,
    lotSize: '3,100 sq ft Terrace',
    yearBuilt: 2025,
    status: 'Available',
    image: '/images/prop-coastal.jpg',
    architect: 'Lumina Coastal Design',
    description:
      'Full-floor oceanfront sky residence crafted in Roman travertine and brushed bronze, featuring wraparound dining terraces and direct private elevator foyer.',
    highlights: [
      '270-degree unobstructed Atlantic & bay views',
      'Outdoor summer kitchen & travertine plunge deck',
      'Private temperature-controlled art gallery hall',
    ],
    presetConfig: {
      model: 'pavilion',
      facade: 'travertine',
      trim: 'bronze',
      glazing: 'clear',
      addons: { pool: true, pergola: true, garage: false, solar: false },
    },
  },
  {
    id: 'aspen-courtyard',
    title: 'Redwood Timber Courtyard',
    location: 'Aspen, Colorado',
    category: 'Alpine',
    price: 6250000,
    beds: 5,
    baths: 5,
    sqft: 5300,
    lotSize: '2.1 Acres',
    yearBuilt: 2026,
    status: 'Private Listing',
    image: '/images/prop-alpine.jpg',
    architect: 'Nordic Mass Studio',
    description:
      'An L-shaped alpine sanctuary wrapped around a heated snow-melt courtyard, balancing warm charred timber, natural zinc rooflines, and triple-pane acoustic glass.',
    highlights: [
      'Ski-in trail access with heated gear & boot room',
      'Radiant hydronic limestone floors & cedar sauna',
      'Integrated 18kW matte-black solar roof array',
    ],
    presetConfig: {
      model: 'courtyard',
      facade: 'cedar',
      trim: 'zinc',
      glazing: 'clear',
      addons: { pool: false, pergola: true, garage: true, solar: true },
    },
  },
  {
    id: 'carmel-bluff',
    title: 'Carmel Bluff Residence',
    location: 'Carmel-by-the-Sea, California',
    category: 'Coastal',
    price: 4180000,
    beds: 3,
    baths: 3.5,
    sqft: 3680,
    lotSize: '0.92 Acres',
    yearBuilt: 2025,
    status: 'Available',
    image: '/images/prop-carmel.jpg',
    architect: 'Pacific Form Architects',
    description:
      'Sculpted in weathered board-formed concrete and warm limestone to harmonize with coastal cypress groves and Pacific mist.',
    highlights: [
      'Protected central courtyard with fire-pit lounge',
      'Acoustic marine-grade bronze window mullions',
      'Detached studio guesthouse with ocean peek',
    ],
    presetConfig: {
      model: 'courtyard',
      facade: 'concrete',
      trim: 'zinc',
      glazing: 'bronze-tint',
      addons: { pool: true, pergola: true, garage: false, solar: true },
    },
  },
  {
    id: 'montecito-cantilever',
    title: 'Montecito Crest Villa',
    location: 'Montecito, California',
    category: 'Modern Villa',
    price: 4620000,
    beds: 4,
    baths: 4.5,
    sqft: 4910,
    lotSize: '1.6 Acres',
    yearBuilt: 2026,
    status: 'Pre-Construction',
    image: '/images/prop-montecito.jpg',
    architect: 'Atelier Sol',
    description:
      'Customizable pre-construction estate overlooking the Santa Ynez foothills. Tailor facade stone, glazing, and outdoor pavilions live in our 3D Studio.',
    highlights: [
      'Full 3D material & wing customization before groundbreaking',
      'Orchard terrace with mature citrus and olive groves',
      'Zero-net energy ready with battery storage',
    ],
    presetConfig: {
      model: 'cantilever',
      facade: 'travertine',
      trim: 'bronze',
      glazing: 'clear',
      addons: { pool: true, pergola: true, garage: true, solar: true },
    },
  },
];
