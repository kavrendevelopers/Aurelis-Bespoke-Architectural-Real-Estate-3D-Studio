export type ArchitecturalModelId = 'pavilion' | 'cantilever' | 'courtyard';
export type FacadeMaterialId = 'limestone' | 'cedar' | 'concrete' | 'travertine';
export type TrimFinishId = 'obsidian' | 'bronze' | 'zinc';
export type GlazingId = 'clear' | 'bronze-tint' | 'frosted';
export type LightingMode = 'day' | 'sunset' | 'night';
export type CameraPreset = 'exterior' | 'aerial' | 'poolside' | 'courtyard';

export interface AddonOption {
  id: 'pool' | 'solar' | 'pergola' | 'garage';
  name: string;
  description: string;
  price: number;
}

export interface ConfiguratorState {
  model: ArchitecturalModelId;
  facade: FacadeMaterialId;
  trim: TrimFinishId;
  glazing: GlazingId;
  addons: Record<AddonOption['id'], boolean>;
  lighting: LightingMode;
  autoRotate: boolean;
}

export interface ModelOption {
  id: ArchitecturalModelId;
  name: string;
  subtitle: string;
  sqft: number;
  beds: number;
  baths: number;
  basePrice: number;
}

export interface MaterialOption<T extends string> {
  id: T;
  name: string;
  swatch: string;
  priceDelta: number;
  roughness: number;
  metalness: number;
}

export const MODEL_OPTIONS: ModelOption[] = [
  {
    id: 'pavilion',
    name: 'The Pavilion',
    subtitle: 'Single-story glass & stone horizontal plan',
    sqft: 3450,
    beds: 3,
    baths: 3.5,
    basePrice: 1850000,
  },
  {
    id: 'cantilever',
    name: 'The Cantilever',
    subtitle: 'Two-story dramatic cantilevered volume',
    sqft: 4820,
    beds: 4,
    baths: 4.5,
    basePrice: 2650000,
  },
  {
    id: 'courtyard',
    name: 'The Courtyard',
    subtitle: 'L-shaped sanctuary wrapping a central terrace',
    sqft: 4280,
    beds: 4,
    baths: 4,
    basePrice: 2290000,
  },
];

export const FACADE_OPTIONS: MaterialOption<FacadeMaterialId>[] = [
  {
    id: 'limestone',
    name: 'Warm Limestone',
    swatch: '#E5DDD0',
    priceDelta: 0,
    roughness: 0.78,
    metalness: 0.04,
  },
  {
    id: 'cedar',
    name: 'Charred Cedar',
    swatch: '#38322E',
    priceDelta: 48000,
    roughness: 0.85,
    metalness: 0.06,
  },
  {
    id: 'concrete',
    name: 'Board-Formed Concrete',
    swatch: '#9D9A93',
    priceDelta: 32000,
    roughness: 0.72,
    metalness: 0.08,
  },
  {
    id: 'travertine',
    name: 'Roman Travertine',
    swatch: '#D4C3AA',
    priceDelta: 85000,
    roughness: 0.55,
    metalness: 0.05,
  },
];

export const TRIM_OPTIONS: MaterialOption<TrimFinishId>[] = [
  {
    id: 'obsidian',
    name: 'Matte Obsidian',
    swatch: '#1E1D1B',
    priceDelta: 0,
    roughness: 0.42,
    metalness: 0.65,
  },
  {
    id: 'bronze',
    name: 'Brushed Bronze',
    swatch: '#8C6B3F',
    priceDelta: 24000,
    roughness: 0.3,
    metalness: 0.85,
  },
  {
    id: 'zinc',
    name: 'Natural Zinc',
    swatch: '#7C8288',
    priceDelta: 18000,
    roughness: 0.35,
    metalness: 0.8,
  },
];

export const GLAZING_OPTIONS: {
  id: GlazingId;
  name: string;
  swatch: string;
  color: string;
  opacity: number;
  priceDelta: number;
}[] = [
  {
    id: 'clear',
    name: 'Low-Iron Clear',
    swatch: '#D8ECF2',
    color: '#CBE4EE',
    opacity: 0.42,
    priceDelta: 0,
  },
  {
    id: 'bronze-tint',
    name: 'Solar Bronze',
    swatch: '#9C836B',
    color: '#8C6E52',
    opacity: 0.54,
    priceDelta: 22000,
  },
  {
    id: 'frosted',
    name: 'Smart Privacy Frost',
    swatch: '#E8ECEF',
    color: '#E5EAEF',
    opacity: 0.72,
    priceDelta: 38000,
  },
];

export const ADDON_OPTIONS: AddonOption[] = [
  {
    id: 'pool',
    name: 'Infinity Lap Pool & Deck',
    description: 'Heated zero-edge pool with teak sundeck',
    price: 145000,
  },
  {
    id: 'pergola',
    name: 'Cantilevered Pergola & Lounge',
    description: 'Architectural louvered shade & fire-pit terrace',
    price: 68000,
  },
  {
    id: 'garage',
    name: '2-Car Glass Pavilion Garage',
    description: 'Showroom-lit side gallery with EV fast chargers',
    price: 95000,
  },
  {
    id: 'solar',
    name: 'Integrated Solar Roof Array',
    description: 'Flush matte-black 18kW photovoltaic system',
    price: 42000,
  },
];

export const DEFAULT_CONFIG: ConfiguratorState = {
  model: 'cantilever',
  facade: 'limestone',
  trim: 'obsidian',
  glazing: 'clear',
  addons: {
    pool: true,
    pergola: true,
    garage: false,
    solar: false,
  },
  lighting: 'sunset',
  autoRotate: false,
};

export function calculateConfiguredPrice(state: ConfiguratorState): number {
  const model = MODEL_OPTIONS.find((m) => m.id === state.model)!;
  const facade = FACADE_OPTIONS.find((f) => f.id === state.facade)!;
  const trim = TRIM_OPTIONS.find((t) => t.id === state.trim)!;
  const glazing = GLAZING_OPTIONS.find((g) => g.id === state.glazing)!;

  const addonsTotal = ADDON_OPTIONS.reduce(
    (sum, addon) => (state.addons[addon.id] ? sum + addon.price : sum),
    0
  );

  return model.basePrice + facade.priceDelta + trim.priceDelta + glazing.priceDelta + addonsTotal;
}
