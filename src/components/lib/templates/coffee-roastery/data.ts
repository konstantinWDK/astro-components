// TALA ROASTERS — Specialty Coffee Roastery, Lot Traceability & Brew Lab
// Structured domain data: single-origin micro-lots, brew protocols, farm-gate ledgers,
// hemisphere harvest calendar, subscription tiers, and default routes.

export interface RoastRouteMap {
  home: string;
  lots: string;
  lotDetail: string;
  brewLab: string;
  traceability: string;
  subscribe: string;
}

export const roastRoutes: RoastRouteMap = {
  home: '/',
  lots: '/lots',
  lotDetail: '/lots/tl-eth-2604',
  brewLab: '/brew-lab',
  traceability: '/traceability',
  subscribe: '/subscribe',
};

export interface RoastBrand {
  name: string;
  tagline: string;
  city: string;
  roasterMachine: string;
  currentBatch: string;
  nextRoastDate: string;
  cuppingHours: string;
  address: string;
  email: string;
}

export const roastBrand: RoastBrand = {
  name: 'TALA ROASTERS',
  tagline: 'Single-Origin Micro-Lots · Transparent Farm-Gate Roasting',
  city: 'Copenhagen · Nordhavn',
  roasterMachine: 'Loring S15 Falcon',
  currentBatch: 'BATCH #26-W15 · ROASTED TUE 14 APR',
  nextRoastDate: 'Tue 21 Apr · 07:00 CET',
  cuppingHours: 'Fri 14:00–16:00 · Open Public Cupping',
  address: 'Århusgade 128, 2150 Nordhavn, Copenhagen',
  email: 'roastery@talaroasters.dk',
};

export type RoastProcess = 'Washed' | 'Natural' | 'Honey' | 'Anaerobic';
export type RoastProfile = 'Filter Light' | 'Omni' | 'Espresso';
export type SensoryFamily =
  | 'Floral'
  | 'Citrus'
  | 'Stone Fruit'
  | 'Cocoa & Nut'
  | 'Fermented';
export type StampTone = 'terracotta' | 'cobalt' | 'sage' | 'ochre' | 'plum';

export interface FlavorAxes {
  floral: number; // 1–5
  citrus: number; // 1–5
  stoneFruit: number; // 1–5
  cocoa: number; // 1–5
  body: number; // 1–5
  acidity: number; // 1–5
}

export interface PriceBreakdownEurKg {
  farmGate: number;
  wetMillExport: number;
  freightInsurance: number;
  roastLoss: number;
  roastingBagging: number;
  roasteryMargin: number;
}

export interface CoffeeLot {
  slug: string;
  lotCode: string;
  name: string;
  country: string;
  countryCode: string;
  region: string;
  farm: string;
  producer: string;
  altitudeMasl: string;
  varietal: string;
  process: RoastProcess;
  scaScore: number;
  roastProfile: RoastProfile;
  harvestWindow: string;
  tastingNotes: [string, string, string];
  sensoryFamilies: SensoryFamily[];
  axes: FlavorAxes;
  price250g: number; // EUR
  price1kg: number; // EUR
  bagsRemaining: number;
  stampTone: StampTone;
  recommendedBrewer: 'v60' | 'aeropress' | 'chemex' | 'espresso';
  story: string;
  agtron: string;
  moisturePct: string;
  priceBreakdown: PriceBreakdownEurKg;
}

export const FAIR_TRADE_MINIMUM_EUR_KG = 3.65; // Reference Fairtrade Organic FOB benchmark in EUR/kg

export const coffeeLots: CoffeeLot[] = [
  {
    slug: 'tl-eth-2604',
    lotCode: 'TL-ETH-2604',
    name: 'Worka Sakaro',
    country: 'Ethiopia',
    countryCode: 'ETH',
    region: 'Gedeb, Yirgacheffe',
    farm: 'Worka Sakaro Washing Station',
    producer: 'Dagnechaw & 410 Smallholders',
    altitudeMasl: '2,050–2,210 m',
    varietal: '74110 & 74112 Heirloom',
    process: 'Washed',
    scaScore: 90.25,
    roastProfile: 'Filter Light',
    harvestWindow: 'Dec – Jan',
    tastingNotes: ['Jasmine Blossom', 'White Peach', 'Bergamot Tea'],
    sensoryFamilies: ['Floral', 'Citrus', 'Stone Fruit'],
    axes: { floral: 5, citrus: 4.5, stoneFruit: 4.5, cocoa: 1.5, body: 2.5, acidity: 4.8 },
    price250g: 19.5,
    price1kg: 68.0,
    bagsRemaining: 28,
    stampTone: 'cobalt',
    recommendedBrewer: 'v60',
    story:
      'High-elevation cherries fermented underwater for 48 hours in cool Gedeb mountain spring water, washed in ceramic channels, and dried slowly for 14 days on raised African beds.',
    agtron: 'Agtron 76 (Light)',
    moisturePct: '10.6%',
    priceBreakdown: {
      farmGate: 11.4,
      wetMillExport: 3.1,
      freightInsurance: 2.4,
      roastLoss: 3.05,
      roastingBagging: 5.8,
      roasteryMargin: 4.25,
    },
  },
  {
    slug: 'tl-col-2607',
    lotCode: 'TL-COL-2607',
    name: 'Finca El Paraíso',
    country: 'Colombia',
    countryCode: 'COL',
    region: 'Piendamó, Cauca',
    farm: 'Finca El Paraíso',
    producer: 'Diego Samuel Bermúdez',
    altitudeMasl: '1,930 m',
    varietal: 'Pink Bourbon',
    process: 'Anaerobic',
    scaScore: 89.75,
    roastProfile: 'Filter Light',
    harvestWindow: 'Oct – Dec',
    tastingNotes: ['Blood Orange', 'Wild Strawberry', 'Hibiscus'],
    sensoryFamilies: ['Fermented', 'Citrus', 'Floral'],
    axes: { floral: 4.2, citrus: 4.4, stoneFruit: 4.1, cocoa: 2.0, body: 3.4, acidity: 4.6 },
    price250g: 22.0,
    price1kg: 78.0,
    bagsRemaining: 16,
    stampTone: 'plum',
    recommendedBrewer: 'aeropress',
    story:
      'Double-anaerobic thermal shock fermentation in sealed stainless bioreactors at 18°C for 72 hours, locking in crisp red-berry aromatics without boozy heaviness.',
    agtron: 'Agtron 73 (Light)',
    moisturePct: '10.8%',
    priceBreakdown: {
      farmGate: 14.2,
      wetMillExport: 3.4,
      freightInsurance: 2.6,
      roastLoss: 3.6,
      roastingBagging: 5.9,
      roasteryMargin: 4.3,
    },
  },
  {
    slug: 'tl-ken-2602',
    lotCode: 'TL-KEN-2602',
    name: 'Gatomboya AA',
    country: 'Kenya',
    countryCode: 'KEN',
    region: 'Mathira West, Nyeri',
    farm: 'Barichu Farmers Cooperative',
    producer: '700 Smallholder Members',
    altitudeMasl: '1,780 m',
    varietal: 'SL28 & SL34',
    process: 'Washed',
    scaScore: 89.5,
    roastProfile: 'Filter Light',
    harvestWindow: 'Nov – Jan',
    tastingNotes: ['Blackcurrant', 'Pink Grapefruit', 'Rhubarb'],
    sensoryFamilies: ['Citrus', 'Stone Fruit'],
    axes: { floral: 3.2, citrus: 5.0, stoneFruit: 3.8, cocoa: 1.8, body: 3.5, acidity: 5.0 },
    price250g: 20.5,
    price1kg: 72.0,
    bagsRemaining: 34,
    stampTone: 'terracotta',
    recommendedBrewer: 'chemex',
    story:
      'Classic Kenyan double-fermentation washed lot soaked overnight in clean river water after pulping. Screened AA for uniform density and electric malic-citric clarity.',
    agtron: 'Agtron 74 (Light)',
    moisturePct: '10.4%',
    priceBreakdown: {
      farmGate: 12.1,
      wetMillExport: 3.2,
      freightInsurance: 2.5,
      roastLoss: 3.2,
      roastingBagging: 5.8,
      roasteryMargin: 4.2,
    },
  },
  {
    slug: 'tl-gtm-2611',
    lotCode: 'TL-GTM-2611',
    name: 'La Soledad',
    country: 'Guatemala',
    countryCode: 'GTM',
    region: 'Acatenango Valley',
    farm: 'Finca La Soledad',
    producer: 'Henio & Raúl Pérez',
    altitudeMasl: '1,680 m',
    varietal: 'Bourbon & Caturra',
    process: 'Washed',
    scaScore: 87.75,
    roastProfile: 'Espresso',
    harvestWindow: 'Jan – Mar',
    tastingNotes: ['Roasted Hazelnut', 'Dark Cocoa', 'Mandarin Peel'],
    sensoryFamilies: ['Cocoa & Nut', 'Citrus'],
    axes: { floral: 1.8, citrus: 3.2, stoneFruit: 2.8, cocoa: 4.9, body: 4.7, acidity: 3.1 },
    price250g: 16.5,
    price1kg: 56.0,
    bagsRemaining: 62,
    stampTone: 'sage',
    recommendedBrewer: 'espresso',
    story:
      'Volcanic ash soil on the slopes of Acatenango yields dense Bourbon cherries developed slightly longer in our Loring convective roaster for syrupy espresso sweetness.',
    agtron: 'Agtron 62 (Medium-Light)',
    moisturePct: '11.0%',
    priceBreakdown: {
      farmGate: 8.9,
      wetMillExport: 2.6,
      freightInsurance: 2.2,
      roastLoss: 2.5,
      roastingBagging: 5.6,
      roasteryMargin: 3.8,
    },
  },
  {
    slug: 'tl-pan-2609',
    lotCode: 'TL-PAN-2609',
    name: 'Finca Hartmann',
    country: 'Panama',
    countryCode: 'PAN',
    region: 'Santa Clara, Renacimiento',
    farm: 'Hartmann Estate · Ojo de Agua',
    producer: 'Ratibor Hartmann & Family',
    altitudeMasl: '1,820 m',
    varietal: 'Geisha',
    process: 'Natural',
    scaScore: 91.0,
    roastProfile: 'Filter Light',
    harvestWindow: 'Feb – Apr',
    tastingNotes: ['Orange Blossom', 'Nectarine', 'Honeycomb'],
    sensoryFamilies: ['Floral', 'Stone Fruit', 'Fermented'],
    axes: { floral: 5.0, citrus: 4.2, stoneFruit: 4.9, cocoa: 1.6, body: 3.1, acidity: 4.7 },
    price250g: 34.0,
    price1kg: 124.0,
    bagsRemaining: 9,
    stampTone: 'ochre',
    recommendedBrewer: 'v60',
    story:
      'Shade-grown beneath primary cloud-forest canopy bordering La Amistad National Park. Whole cherries dried 24 days on shaded raised tables for crystalline florality.',
    agtron: 'Agtron 77 (Light)',
    moisturePct: '10.3%',
    priceBreakdown: {
      farmGate: 26.5,
      wetMillExport: 4.4,
      freightInsurance: 3.1,
      roastLoss: 6.1,
      roastingBagging: 6.4,
      roasteryMargin: 5.5,
    },
  },
  {
    slug: 'tl-cri-2605',
    lotCode: 'TL-CRI-2605',
    name: 'Las Lajas Perla Negra',
    country: 'Costa Rica',
    countryCode: 'CRI',
    region: 'Sabanilla de Alajuela',
    farm: 'Micromill Las Lajas',
    producer: 'Oscar & Francisca Chacón',
    altitudeMasl: '1,550 m',
    varietal: 'Catuai & Caturra',
    process: 'Honey',
    scaScore: 88.25,
    roastProfile: 'Omni',
    harvestWindow: 'Dec – Feb',
    tastingNotes: ['Caramelized Fig', 'Milk Chocolate', 'Yellow Plum'],
    sensoryFamilies: ['Cocoa & Nut', 'Stone Fruit'],
    axes: { floral: 2.4, citrus: 2.9, stoneFruit: 4.3, cocoa: 4.5, body: 4.4, acidity: 3.5 },
    price250g: 18.0,
    price1kg: 62.0,
    bagsRemaining: 44,
    stampTone: 'terracotta',
    recommendedBrewer: 'aeropress',
    story:
      'Third-generation organic micromill pioneering black-honey drying with 100% mucilage intact. Balanced omni-roast built to shine equally as hand-brewed filter or modern espresso.',
    agtron: 'Agtron 68 (Omni)',
    moisturePct: '10.9%',
    priceBreakdown: {
      farmGate: 10.2,
      wetMillExport: 2.8,
      freightInsurance: 2.3,
      roastLoss: 2.75,
      roastingBagging: 5.7,
      roasteryMargin: 4.05,
    },
  },
];

export const flagshipLot = coffeeLots[0];

export interface BrewStage {
  label: string;
  startSec: number;
  endSec: number;
  waterFraction: number; // cumulative fraction of total water (0..1)
  instruction: string;
}

export interface BrewMethod {
  id: 'v60' | 'aeropress' | 'chemex' | 'espresso';
  name: string;
  subtitle: string;
  defaultDoseG: number;
  minDoseG: number;
  maxDoseG: number;
  defaultRatio: number;
  minRatio: number;
  maxRatio: number;
  waterTempC: number;
  grindLabel: string;
  grindMicrons: string;
  totalSec: number;
  stages: BrewStage[];
}

export const brewMethods: BrewMethod[] = [
  {
    id: 'v60',
    name: 'Hario V60 02',
    subtitle: 'High clarity · Conical paper filter',
    defaultDoseG: 18,
    minDoseG: 12,
    maxDoseG: 36,
    defaultRatio: 16,
    minRatio: 14,
    maxRatio: 18,
    waterTempC: 94,
    grindLabel: 'Medium-Fine',
    grindMicrons: '550–650 µm',
    totalSec: 165,
    stages: [
      {
        label: 'Bloom & Swirl',
        startSec: 0,
        endSec: 45,
        waterFraction: 0.2,
        instruction: 'Saturate all grounds gently in spiral, swirl twice to level bed.',
      },
      {
        label: 'First Center Pour',
        startSec: 45,
        endSec: 85,
        waterFraction: 0.6,
        instruction: 'Steady laminar pour to 60% target weight, keeping water level stable.',
      },
      {
        label: 'Final Pulse Pour',
        startSec: 85,
        endSec: 120,
        waterFraction: 1.0,
        instruction: 'Slow concentric circles to 100% weight, rinse fines off filter walls.',
      },
      {
        label: 'Drawdown',
        startSec: 120,
        endSec: 165,
        waterFraction: 1.0,
        instruction: 'One light Rao spin; allow flat bed drawdown to complete.',
      },
    ],
  },
  {
    id: 'aeropress',
    name: 'AeroPress Standard',
    subtitle: 'Sweet & syrupy · Immersion + pressure',
    defaultDoseG: 16,
    minDoseG: 12,
    maxDoseG: 24,
    defaultRatio: 15,
    minRatio: 12,
    maxRatio: 17,
    waterTempC: 92,
    grindLabel: 'Medium-Fine',
    grindMicrons: '500–600 µm',
    totalSec: 135,
    stages: [
      {
        label: 'Full Immersion Pour',
        startSec: 0,
        endSec: 30,
        waterFraction: 1.0,
        instruction: 'Pour full water volume over grounds, wetting evenly.',
      },
      {
        label: 'Gentle Steep',
        startSec: 30,
        endSec: 95,
        waterFraction: 1.0,
        instruction: 'Insert plunger 1 cm to create vacuum seal; let steep undisturbed.',
      },
      {
        label: 'Swirl & Settle',
        startSec: 95,
        endSec: 110,
        waterFraction: 1.0,
        instruction: 'Swirl chamber gently in three circles so crust drops to bottom.',
      },
      {
        label: 'Slow Press',
        startSec: 110,
        endSec: 135,
        waterFraction: 1.0,
        instruction: 'Press steadily over 25 seconds; stop right at the first hiss.',
      },
    ],
  },
  {
    id: 'chemex',
    name: 'Chemex 6-Cup',
    subtitle: 'Tea-like & clean · Bonded thick paper',
    defaultDoseG: 30,
    minDoseG: 20,
    maxDoseG: 45,
    defaultRatio: 16.5,
    minRatio: 15,
    maxRatio: 18,
    waterTempC: 95,
    grindLabel: 'Medium-Coarse',
    grindMicrons: '700–820 µm',
    totalSec: 240,
    stages: [
      {
        label: 'Heavy Bloom',
        startSec: 0,
        endSec: 50,
        waterFraction: 0.18,
        instruction: 'Pour 3x coffee weight slowly to degas thick filter bed.',
      },
      {
        label: 'Main Body Pour',
        startSec: 50,
        endSec: 120,
        waterFraction: 0.62,
        instruction: 'Pour steadily in tight center spirals avoiding bare paper.',
      },
      {
        label: 'Top-Up Pour',
        startSec: 120,
        endSec: 175,
        waterFraction: 1.0,
        instruction: 'Bring slurry to final target weight with controlled flow.',
      },
      {
        label: 'Final Drawdown',
        startSec: 175,
        endSec: 240,
        waterFraction: 1.0,
        instruction: 'Remove filter cleanly before drip slows to individual drops.',
      },
    ],
  },
  {
    id: 'espresso',
    name: 'Modern Espresso',
    subtitle: 'Dense & vibrant · 9-bar extraction',
    defaultDoseG: 18,
    minDoseG: 14,
    maxDoseG: 22,
    defaultRatio: 2.2,
    minRatio: 2,
    maxRatio: 3,
    waterTempC: 93,
    grindLabel: 'Fine Espresso',
    grindMicrons: '220–280 µm',
    totalSec: 30,
    stages: [
      {
        label: 'Pre-Infusion',
        startSec: 0,
        endSec: 7,
        waterFraction: 0.12,
        instruction: 'Low-pressure saturation (2–3 bar) until first tiger-stripe drops appear.',
      },
      {
        label: 'Heart Extraction',
        startSec: 7,
        endSec: 22,
        waterFraction: 0.72,
        instruction: 'Full 9-bar flow; syrupy hazelnut stream coalesces at basket center.',
      },
      {
        label: 'Finish & Cut',
        startSec: 22,
        endSec: 30,
        waterFraction: 1.0,
        instruction: 'Cut shot cleanly at target yield before blonding softens sweetness.',
      },
    ],
  },
];

export interface HarvestMonth {
  month: string;
  origins: string[];
  intensity: 'peak' | 'shoulder' | 'rest';
}

export const harvestCalendar: HarvestMonth[] = [
  { month: 'JAN', origins: ['Ethiopia', 'Kenya', 'Guatemala'], intensity: 'peak' },
  { month: 'FEB', origins: ['Guatemala', 'Costa Rica', 'Panama'], intensity: 'peak' },
  { month: 'MAR', origins: ['Guatemala', 'Panama'], intensity: 'peak' },
  { month: 'APR', origins: ['Panama', 'Colombia Mitaca'], intensity: 'shoulder' },
  { month: 'MAY', origins: ['Colombia Mitaca', 'Burundi'], intensity: 'shoulder' },
  { month: 'JUN', origins: ['Rwanda', 'Peru'], intensity: 'shoulder' },
  { month: 'JUL', origins: ['Peru', 'Brazil Cerrado'], intensity: 'peak' },
  { month: 'AUG', origins: ['Peru', 'Bolivia'], intensity: 'peak' },
  { month: 'SEP', origins: ['Bolivia', 'Colombia Main'], intensity: 'shoulder' },
  { month: 'OCT', origins: ['Colombia Main'], intensity: 'peak' },
  { month: 'NOV', origins: ['Colombia Main', 'Kenya'], intensity: 'peak' },
  { month: 'DEC', origins: ['Ethiopia', 'Kenya', 'Costa Rica'], intensity: 'peak' },
];

export interface SubscriptionProfile {
  id: 'filter' | 'omni' | 'espresso' | 'roaster';
  name: string;
  badge: string;
  description: string;
  basePrice250g: number; // EUR before subscriber discount
  sampleOrigins: string;
}

export const subscriptionProfiles: SubscriptionProfile[] = [
  {
    id: 'filter',
    name: 'Bright Filter',
    badge: 'Agtron 74–77',
    description: 'Washed & honey micro-lots roasted light for V60, Chemex, and batch filter.',
    basePrice250g: 19.0,
    sampleOrigins: 'Ethiopia · Kenya · Panama',
  },
  {
    id: 'omni',
    name: 'Balanced Omni',
    badge: 'Agtron 68–71',
    description: 'Versatile sweet single origins dialed to perform across pour-over and espresso.',
    basePrice250g: 17.5,
    sampleOrigins: 'Costa Rica · Colombia · Honduras',
  },
  {
    id: 'espresso',
    name: 'Sweet Espresso',
    badge: 'Agtron 60–64',
    description: 'Caramelized cocoa, toasted nut, and stone fruit clarity for milk or black espresso.',
    basePrice250g: 16.5,
    sampleOrigins: 'Guatemala · Brazil · El Salvador',
  },
  {
    id: 'roaster',
    name: "Roaster's Choice",
    badge: 'Micro-Lot Dispatch',
    description: 'First access to 89+ SCA seasonal releases, anaerobic experiments, and Geishas.',
    basePrice250g: 22.0,
    sampleOrigins: 'Rotating Peak Harvests',
  },
];

export const SENSORY_FAMILIES: SensoryFamily[] = [
  'Floral',
  'Citrus',
  'Stone Fruit',
  'Cocoa & Nut',
  'Fermented',
];

export function formatEur(amount: number): string {
  return `€${amount.toFixed(2)}`;
}
