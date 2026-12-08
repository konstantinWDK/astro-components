// src/components/lib/templates/vinyl-kissa/data.ts
// Authentic archival catalog, Hi-Fi listening room specs, pressing plant data & journal essays
// for KISSA PRESS (vinyl-kissa) — Independent Vinyl Record Label, Pressing Plant & Japanese Listening Bar.

export type VinylGenre = 'Modal Jazz' | 'Ambient' | 'Dub' | 'Post-Bop';
export type VinylRpm = '33⅓' | '45';
export type VinylWeight = '180g' | '140g';
export type VinylCoverPattern =
  | 'concentric'
  | 'monolith'
  | 'waves'
  | 'horizon'
  | 'grid'
  | 'eclipse'
  | 'stripes'
  | 'pendulum';

export interface VinylRouteMap {
  home: string;
  releases: string;
  releaseDetail: string;
  listeningBar: string;
  pressing: string;
  journal: string;
}

export interface VinylTrack {
  number: string;
  title: string;
  duration: string;
  seconds: number;
  note?: string;
}

export interface VinylCoverPalette {
  paper: string;
  primary: string;
  secondary: string;
  accent: string;
  ink: string;
}

export interface VinylRelease {
  catalogNo: string;
  slug: string;
  artist: string;
  title: string;
  jpSubtitle: string;
  jpObiTag: string;
  year: number;
  genre: VinylGenre;
  rpm: VinylRpm;
  weight: VinylWeight;
  editionSize: number;
  stockRemaining: number;
  priceEur: number;
  priceJpy: string;
  palette: VinylCoverPalette;
  pattern: VinylCoverPattern;
  summary: string;
  linerNote: string;
  masteringEngineer: string;
  lacquerStudio: string;
  pressingPlant: string;
  matrixRunout: string;
  sleeveSpec: string;
  chordHz: number[];
  sideA: VinylTrack[];
  sideB: VinylTrack[];
}

export interface HifiGearItem {
  id: string;
  role: string;
  model: string;
  origin: string;
  year: string;
  spec: string;
  notes: string;
}

export interface ListeningPairing {
  slot: string;
  drink: string;
  jpName: string;
  priceEur: number;
  catalogRef: string;
  recordLabel: string;
  note: string;
}

export interface PressingStage {
  step: string;
  title: string;
  jpLabel: string;
  duration: string;
  description: string;
  spec: string;
}

export interface JournalEntry {
  slug: string;
  issueNo: string;
  date: string;
  category: string;
  title: string;
  jpTitle: string;
  author: string;
  readTime: string;
  catalogRef: string;
  excerpt: string;
  pullQuote: string;
  body: string[];
}

export const vinylRoutes: VinylRouteMap = {
  home: '/preview/vinyl-kissa/',
  releases: '/preview/vinyl-kissa/releases/',
  releaseDetail: '/preview/vinyl-kissa/releases/ksp-042/',
  listeningBar: '/preview/vinyl-kissa/listening-bar/',
  pressing: '/preview/vinyl-kissa/pressing/',
  journal: '/preview/vinyl-kissa/journal/',
};

export const vinylBrand = {
  name: 'KISSA PRESS',
  jpName: '喫茶プレス',
  stamp: 'KISSA PRESS · TOKYO / MADRID',
  founded: 2019,
  tagline: 'Independent Vinyl Pressing Plant, Archival Label & Analog Listening Room',
  tokyoAddress: '2-14-8 Kitazawa, Setagaya-ku, Tokyo 155-0031',
  madridAddress: 'Calle de la Fe 19, Lavapiés, 28012 Madrid',
  hours: 'Wed–Sun · 18:00 – 01:00 (Deep Listening from 20:00)',
  email: 'press@kissapress.jp',
  lathe: 'Neumann VMS-70 · SX-74 Cutterhead',
};

export const vinylReleases: VinylRelease[] = [
  {
    catalogNo: 'KSP-042',
    slug: 'ksp-042',
    artist: 'Kenji Takahashi Quartet',
    title: 'Midnight at Kissa Nishi',
    jpSubtitle: '西喫茶の深夜録音',
    jpObiTag: '限定重量盤 180g',
    year: 2026,
    genre: 'Modal Jazz',
    rpm: '33⅓',
    weight: '180g',
    editionSize: 500,
    stockRemaining: 38,
    priceEur: 34,
    priceJpy: '¥5,400',
    palette: {
      paper: '#EFE5D1',
      primary: '#1E1B18',
      secondary: '#B83220',
      accent: '#5E5B2D',
      ink: '#141210',
    },
    pattern: 'concentric',
    summary:
      'Recorded direct to 1/4-inch Nagra tape after closing hours inside a twelve-seat Setagaya jazz kissa. Felt piano, brushed ride, and woody upright bass.',
    linerNote:
      'Cut half-speed from the original 15 IPS master reel without digital limiting. Captured with a matched stereo pair of vintage Neumann U67 microphones placed six feet in front of the Altec horn baffle.',
    masteringEngineer: 'Haruo Sakamoto',
    lacquerStudio: 'Kissa Mastering Room A, Tokyo',
    pressingPlant: 'Kissa Pressworks, Lavapiés (Press #02)',
    matrixRunout: 'KSP-042-A1 · HS-VMS70 · 180G-JP',
    sleeveSpec: '350gsm Uncoated Cotton Board · Hand-Folded Vermilion Obi · Poly-Lined Inner',
    chordHz: [146.83, 220.0, 261.63, 329.63, 392.0],
    sideA: [
      { number: 'A1', title: 'Cedar Counter (Intro)', duration: '04:18', seconds: 258, note: 'Solo upright bass & room tone' },
      { number: 'A2', title: 'Midnight at Kissa Nishi', duration: '07:42', seconds: 462, note: 'Tenor saxophone lead, 15 IPS tape' },
      { number: 'A3', title: 'Rain on Kitazawa Glass', duration: '06:09', seconds: 369, note: 'Felt piano modal cadence' },
    ],
    sideB: [
      { number: 'B1', title: 'Horn Baffle Blues', duration: '08:14', seconds: 494, note: 'Extended muted trumpet solo' },
      { number: 'B2', title: 'Second Pour (Nel-Drip)', duration: '05:31', seconds: 331, note: 'Brushwork & bowed bass' },
      { number: 'B3', title: 'Last Train to Shibuya', duration: '05:54', seconds: 354, note: 'Closing quartet meditation' },
    ],
  },
  {
    catalogNo: 'KSP-041',
    slug: 'ksp-041',
    artist: 'Sora & Haru',
    title: 'Paper Lanterns Over Kamo',
    jpSubtitle: '鴨川の紙提灯',
    jpObiTag: '初回限定プレス',
    year: 2026,
    genre: 'Ambient',
    rpm: '33⅓',
    weight: '180g',
    editionSize: 300,
    stockRemaining: 14,
    priceEur: 32,
    priceJpy: '¥5,100',
    palette: {
      paper: '#E8E3D5',
      primary: '#2F3B36',
      secondary: '#8C6239',
      accent: '#B83220',
      ink: '#171A18',
    },
    pattern: 'waves',
    summary:
      'Tape-looped koto harmonics, harmonic organ drones, and twilight river field recordings cut deep onto quiet Japanese virgin vinyl.',
    linerNote:
      'Assembled on two Revox B77 machines in Kyoto during late autumn rain. Each side is conceived as a continuous 19-minute spatial tide.',
    masteringEngineer: 'Clara Mendoza',
    lacquerStudio: 'Kissa Mastering Room B, Madrid',
    pressingPlant: 'Kissa Pressworks, Lavapiés (Press #01)',
    matrixRunout: 'KSP-041-A1 · CM-VMS70 · VIRGIN',
    sleeveSpec: '350gsm Textured Washed Linen · Letterpress Numbered Obi',
    chordHz: [130.81, 196.0, 246.94, 293.66, 392.0],
    sideA: [
      { number: 'A1', title: 'Dusk Lantern I', duration: '09:12', seconds: 552 },
      { number: 'A2', title: 'Kamo River Fog', duration: '09:44', seconds: 584 },
    ],
    sideB: [
      { number: 'B1', title: 'Cedar Bridge Echo', duration: '10:05', seconds: 605 },
      { number: 'B2', title: 'Dawn Over Higashiyama', duration: '08:38', seconds: 518 },
    ],
  },
  {
    catalogNo: 'KSP-040',
    slug: 'ksp-040',
    artist: 'Dub Chamber Tokyo',
    title: 'Spring Reverb Studies Vol. II',
    jpSubtitle: 'スプリング残響研究 第二集',
    jpObiTag: '45回転高音質盤',
    year: 2025,
    genre: 'Dub',
    rpm: '45',
    weight: '180g',
    editionSize: 400,
    stockRemaining: 92,
    priceEur: 36,
    priceJpy: '¥5,700',
    palette: {
      paper: '#EFE7D6',
      primary: '#23201B',
      secondary: '#5E5B2D',
      accent: '#B83220',
      ink: '#141210',
    },
    pattern: 'monolith',
    summary:
      'Cut hot at 45 RPM for maximum sub-bass excursion. Analog Roland Space Echo delays, melodica ghosts, and cavernous spring tank tails.',
    linerNote:
      'Mixed live in one take on a 1974 Soundcraft console. Zero automation — every mute and feedback swell performed by hand.',
    masteringEngineer: 'Haruo Sakamoto',
    lacquerStudio: 'Kissa Mastering Room A, Tokyo',
    pressingPlant: 'Kissa Pressworks, Lavapiés (Press #02)',
    matrixRunout: 'KSP-040-45-A2 · HS-DEEPGROOVE',
    sleeveSpec: 'Heavyweight Tip-On Jacket · Archival Olive Obi Strip',
    chordHz: [110.0, 164.81, 220.0, 261.63, 329.63],
    sideA: [
      { number: 'A1', title: 'Tank One (Heavyweight Version)', duration: '06:24', seconds: 384 },
      { number: 'A2', title: 'Shimokita Sub-Channel', duration: '05:48', seconds: 348 },
    ],
    sideB: [
      { number: 'B1', title: 'Melodica in Mist', duration: '06:51', seconds: 411 },
      { number: 'B2', title: 'Space Echo Coda (Dubplate)', duration: '05:19', seconds: 319 },
    ],
  },
  {
    catalogNo: 'KSP-039',
    slug: 'ksp-039',
    artist: 'Marta Valdés Trio',
    title: 'Cuarto de Escucha',
    jpSubtitle: '静寂の聴取室',
    jpObiTag: '初版完売・資料盤',
    year: 2025,
    genre: 'Post-Bop',
    rpm: '33⅓',
    weight: '140g',
    editionSize: 500,
    stockRemaining: 0,
    priceEur: 30,
    priceJpy: '¥4,800',
    palette: {
      paper: '#F1E8DA',
      primary: '#7D2E22',
      secondary: '#2B2621',
      accent: '#B58B4B',
      ink: '#171412',
    },
    pattern: 'grid',
    summary:
      'Angular post-bop piano architecture recorded in Madrid with stark room acoustics and blistering polyrhythmic interplay.',
    linerNote:
      'First pressing exhausted within eleven days of release. Preserved in the Kissa Press reference library; repress scheduled for Autumn.',
    masteringEngineer: 'Clara Mendoza',
    lacquerStudio: 'Kissa Mastering Room B, Madrid',
    pressingPlant: 'Kissa Pressworks, Lavapiés (Press #01)',
    matrixRunout: 'KSP-039-A1 · CM-MADRID · 140G',
    sleeveSpec: '300gsm Matte Kraft Reverse Board · Archival Numbered Insert',
    chordHz: [164.81, 207.65, 246.94, 329.63, 392.0],
    sideA: [
      { number: 'A1', title: 'Calle de la Fe', duration: '05:40', seconds: 340 },
      { number: 'A2', title: 'Siete Tiempos', duration: '06:52', seconds: 412 },
      { number: 'A3', title: 'Válvula 300B', duration: '05:15', seconds: 315 },
    ],
    sideB: [
      { number: 'B1', title: 'Cuarto de Escucha', duration: '07:18', seconds: 438 },
      { number: 'B2', title: 'Salida de Emergencia', duration: '06:04', seconds: 364 },
    ],
  },
  {
    catalogNo: 'KSP-038',
    slug: 'ksp-038',
    artist: 'Tetsuo Aoki Ensemble',
    title: 'Cedar & Brass',
    jpSubtitle: '杉と真鍮の対話',
    jpObiTag: '45回転重量盤',
    year: 2025,
    genre: 'Modal Jazz',
    rpm: '45',
    weight: '180g',
    editionSize: 350,
    stockRemaining: 61,
    priceEur: 38,
    priceJpy: '¥6,000',
    palette: {
      paper: '#EDE4D2',
      primary: '#5E5B2D',
      secondary: '#1B1916',
      accent: '#B83220',
      ink: '#141210',
    },
    pattern: 'eclipse',
    summary:
      'Six-piece spiritual modal brass ensemble captured in an abandoned cedar lumber warehouse outside Nagano. Sweeping dynamics at 45 RPM.',
    linerNote:
      'Cut wide across four grooves per millimeter to preserve brass transients and unamplified wooden room bloom.',
    masteringEngineer: 'Haruo Sakamoto',
    lacquerStudio: 'Kissa Mastering Room A, Tokyo',
    pressingPlant: 'Kissa Pressworks, Lavapiés (Press #02)',
    matrixRunout: 'KSP-038-45-A1 · HS-NAGANO',
    sleeveSpec: 'Gatefold 350gsm Unbleached Cotton · Japanese Linen Obi',
    chordHz: [146.83, 185.0, 220.0, 293.66, 369.99],
    sideA: [
      { number: 'A1', title: 'Timber Yard Fanfare', duration: '06:15', seconds: 375 },
      { number: 'A2', title: 'Cedar & Brass', duration: '07:33', seconds: 453 },
    ],
    sideB: [
      { number: 'B1', title: 'Mountain Mist Brass', duration: '06:47', seconds: 407 },
      { number: 'B2', title: 'Evening Bell Modal', duration: '06:02', seconds: 362 },
    ],
  },
  {
    catalogNo: 'KSP-037',
    slug: 'ksp-037',
    artist: 'Nadia Kuroda',
    title: 'Tape Loops for Rainy Tramways',
    jpSubtitle: '雨電車の磁気記憶',
    jpObiTag: 'アナログ完全制作',
    year: 2024,
    genre: 'Ambient',
    rpm: '33⅓',
    weight: '140g',
    editionSize: 250,
    stockRemaining: 19,
    priceEur: 29,
    priceJpy: '¥4,600',
    palette: {
      paper: '#EAE3D6',
      primary: '#3B4248',
      secondary: '#7B6955',
      accent: '#B83220',
      ink: '#171614',
    },
    pattern: 'horizon',
    summary:
      'Warm cassette loops, bowed vibraphone, and distant Setagaya tram bells woven into hushed nocturnal miniatures.',
    linerNote:
      'Includes an archival four-page Risograph booklet detailing every tape splice length in millimeters.',
    masteringEngineer: 'Haruo Sakamoto',
    lacquerStudio: 'Kissa Mastering Room A, Tokyo',
    pressingPlant: 'Kissa Pressworks, Lavapiés (Press #01)',
    matrixRunout: 'KSP-037-A1 · HS-TAPE · 140G',
    sleeveSpec: '320gsm Cream Laid Stock · Risograph Insert · Obi Strip',
    chordHz: [174.61, 220.0, 261.63, 329.63, 392.0],
    sideA: [
      { number: 'A1', title: 'Setagaya Line 06:10', duration: '05:44', seconds: 344 },
      { number: 'A2', title: 'Oxide Shedding', duration: '06:28', seconds: 388 },
      { number: 'A3', title: 'Umbrella Stand', duration: '04:55', seconds: 295 },
    ],
    sideB: [
      { number: 'B1', title: 'Sodium Lamp Drift', duration: '08:11', seconds: 491 },
      { number: 'B2', title: 'Terminus Loop', duration: '07:20', seconds: 440 },
    ],
  },
  {
    catalogNo: 'KSP-036',
    slug: 'ksp-036',
    artist: 'Ryohei Sato & The Low End',
    title: 'Sub-Basement 1978',
    jpSubtitle: '地下室の低音録',
    jpObiTag: '45回転重量盤',
    year: 2024,
    genre: 'Dub',
    rpm: '45',
    weight: '180g',
    editionSize: 500,
    stockRemaining: 144,
    priceEur: 34,
    priceJpy: '¥5,400',
    palette: {
      paper: '#EDE4D4',
      primary: '#1E1C19',
      secondary: '#9C422B',
      accent: '#5E5B2D',
      ink: '#141210',
    },
    pattern: 'stripes',
    summary:
      'Steppers percussion and tube-saturated Fender Precision bass cut specifically for horn-loaded sound systems.',
    linerNote:
      'Mastered with generous groove spacing so heavy cartridge tracking weights lock cleanly into the bass transients.',
    masteringEngineer: 'Clara Mendoza',
    lacquerStudio: 'Kissa Mastering Room B, Madrid',
    pressingPlant: 'Kissa Pressworks, Lavapiés (Press #02)',
    matrixRunout: 'KSP-036-45-A1 · CM-LOWEND',
    sleeveSpec: '350gsm Die-Cut Heavy Board · Screenprinted Stamp & Obi',
    chordHz: [98.0, 146.83, 196.0, 233.08, 293.66],
    sideA: [
      { number: 'A1', title: 'Basement Pressure', duration: '05:50', seconds: 350 },
      { number: 'A2', title: '1978 Version', duration: '06:12', seconds: 372 },
    ],
    sideB: [
      { number: 'B1', title: 'Valve Warmth Dub', duration: '06:34', seconds: 394 },
      { number: 'B2', title: 'Altec Horn Shake', duration: '05:27', seconds: 327 },
    ],
  },
  {
    catalogNo: 'KSP-035',
    slug: 'ksp-035',
    artist: 'Enrique Soler Quintet',
    title: 'Nocturno en Lavapiés',
    jpSubtitle: 'ラバピエスの夜想曲',
    jpObiTag: '初版完売・資料盤',
    year: 2024,
    genre: 'Post-Bop',
    rpm: '33⅓',
    weight: '140g',
    editionSize: 300,
    stockRemaining: 0,
    priceEur: 31,
    priceJpy: '¥4,900',
    palette: {
      paper: '#EFE6D7',
      primary: '#2B241E',
      secondary: '#6B5734',
      accent: '#B83220',
      ink: '#141210',
    },
    pattern: 'pendulum',
    summary:
      'Flugelhorn, alto sax, and Spanish rhythm section channeling late-60s hard-bop intensity in an intimate single-room session.',
    linerNote:
      'Inaugural Madrid pressing from Press #01. Numbered copies 001–300 are archived; listening copy available nightly at the bar.',
    masteringEngineer: 'Clara Mendoza',
    lacquerStudio: 'Kissa Mastering Room B, Madrid',
    pressingPlant: 'Kissa Pressworks, Lavapiés (Press #01)',
    matrixRunout: 'KSP-035-A1 · CM-FIRSTCUT',
    sleeveSpec: '350gsm Matte Jacket · Foil-Stamped Serial · Vermilion Obi',
    chordHz: [130.81, 164.81, 196.0, 246.94, 329.63],
    sideA: [
      { number: 'A1', title: 'Plaza de Tirso', duration: '06:05', seconds: 365 },
      { number: 'A2', title: 'Nocturno en Lavapiés', duration: '07:22', seconds: 442 },
    ],
    sideB: [
      { number: 'B1', title: 'Tinta Roja', duration: '05:49', seconds: 349 },
      { number: 'B2', title: 'Madrugada (Mono Take)', duration: '06:41', seconds: 401 },
    ],
  },
];

export const featuredRelease = vinylReleases[0];

export const hifiRig: HifiGearItem[] = [
  {
    id: 'turntable',
    role: 'Turntable',
    model: 'Garrard 301 Grease-Bearing',
    origin: 'Swindon, UK / Plinth: Tokyo',
    year: '1958',
    spec: 'Idler-Drive · 65mm Japanese Keyaki Plinth',
    notes: 'Rebuilt bronze spindle bearing with strobe speed calibration for effortless rhythmic authority.',
  },
  {
    id: 'cartridge',
    role: 'Cartridge & Arm',
    model: 'Ortofon SPU Classic GE MKII / FR-64s',
    origin: 'Copenhagen / Tokyo',
    year: '1979 / Modern',
    spec: 'Moving Coil · 0.2mV · 3.5g Tracking Force',
    notes: 'Mounted on a stainless-steel Fidelity Research FR-64s dynamic-balance tonearm via silver step-up transformer.',
  },
  {
    id: 'amplifier',
    role: 'Tube Amplifier',
    model: 'Shindo Laboratory Cortese F2a',
    origin: 'Tokyo, Japan',
    year: '2011',
    spec: 'Single-Ended Triode · 8W / Channel · Class A',
    notes: 'Point-to-point hand-wired NOS Siemens F2a tubes delivering tactile midrange presence at whisper-quiet or full room levels.',
  },
  {
    id: 'speakers',
    role: 'Horn Speakers',
    model: 'Altec Lansing A7 Voice of the Theatre',
    origin: 'Anaheim, USA / Birch Enclosures',
    year: '1967',
    spec: '103 dB Sensitivity · 511B Sectoral Horns · 416-8B',
    notes: 'Custom Baltic birch baffles tuned to our timber-slatted listening room so brass and upright bass breathe effortlessly.',
  },
];

export const listeningPairings: ListeningPairing[] = [
  {
    slot: '18:00 · Dusk Set',
    drink: 'Nel-Drip Dark Roast (Single Origin Sumatra)',
    jpName: 'ネルドリップ深煎り',
    priceEur: 7,
    catalogRef: 'KSP-041',
    recordLabel: 'Sora & Haru — Paper Lanterns Over Kamo',
    note: 'Hand-flannel extracted at 82°C; syrupy cedar finish paired with unhurried Kyoto tape loops.',
  },
  {
    slot: '20:00 · Deep Listening',
    drink: 'Japanese Single Malt Highball (Hand-Carved Pillar)',
    jpName: '角柱氷ハイボール',
    priceEur: 14,
    catalogRef: 'KSP-042',
    recordLabel: 'Kenji Takahashi Quartet — Midnight at Kissa Nishi',
    note: 'Stirred thirteen times over crystal-clear hand-sawed ice while Side A plays uninterrupted.',
  },
  {
    slot: '22:00 · Late Mono',
    drink: 'Smoked Hojicha & Amaro Old Fashioned',
    jpName: '燻製焙じ茶オールドファッションド',
    priceEur: 15,
    catalogRef: 'KSP-040',
    recordLabel: 'Dub Chamber Tokyo — Spring Reverb Studies Vol. II',
    note: 'Roasted green tea infusion and charred orange oil tuned to 45 RPM horn sub-bass.',
  },
  {
    slot: '23:30 · After Hours',
    drink: 'Aged Wakayama Umeshu Neat',
    jpName: '熟成和歌山梅酒',
    priceEur: 12,
    catalogRef: 'KSP-038',
    recordLabel: 'Tetsuo Aoki Ensemble — Cedar & Brass',
    note: 'Five-year stone-aged plum spirit served in thin Kimura crystal for the final full-side playback.',
  },
];

export const pressingTimeline: PressingStage[] = [
  {
    step: '01',
    title: 'Master Tape Audit & Calibration',
    jpLabel: '原盤検証',
    duration: 'Week 1',
    description:
      'Every project arrives as 1/4" analog tape or high-resolution unclipped stems. We inspect phase coherence, low-frequency mono sum, and sibilance margins before touching a lacquer.',
    spec: 'Studer A807 · 15/30 IPS · NAB / IEC',
  },
  {
    step: '02',
    title: 'Half-Speed Lacquer Cutting',
    jpLabel: 'ラッカー盤カッティング',
    duration: 'Week 2',
    description:
      'Cut in real time or half-speed on our restored Neumann VMS-70 lathe with an SX-74 helium-cooled cutterhead, manually engraving each KSP matrix code into the dead wax.',
    spec: 'Neumann VMS-70 · Transco 14" Lacquer',
  },
  {
    step: '03',
    title: 'Silvering & Nickel Electroplating',
    jpLabel: '電鋳スタンパー制作',
    duration: 'Weeks 3–4',
    description:
      'Fresh lacquers travel immediately to our galvanic bath for three-step silvering, father/mother growth, and precision-trimmed nickel stampers inspected under 40× optics.',
    spec: '3-Step Process · Optical Groove QA',
  },
  {
    step: '04',
    title: 'Test Pressings & Kissa Playback',
    jpLabel: 'テストプレス試聴',
    duration: 'Week 5',
    description:
      'Five white-label reference cuts are pressed and auditioned front-to-back on our Garrard 301 & Altec A7 reference rig before we sign off on the production run.',
    spec: '5× Reference Cuts · Surface Noise < -68dB',
  },
  {
    step: '05',
    title: 'Virgin PVC Pressing & Hand-Folded Obi',
    jpLabel: '重量盤プレス・帯仕上げ',
    duration: 'Weeks 6–8',
    description:
      'Pressed in small batches using virgin Japanese compound, cooled flat in wooden curing racks for 24 hours, tucked into poly-lined inners, and wrapped in letterpress obi strips.',
    spec: '140g / 180g Virgin PVC · 24h Flat Cure',
  },
];

export const journalEntries: JournalEntry[] = [
  {
    slug: 'why-we-still-cut-half-speed',
    issueNo: 'NOTE 014',
    date: '2026-02-18',
    category: 'Pressing Craft',
    title: 'Why We Cut KSP-042 at Half-Speed on a 1974 VMS-70',
    jpTitle: '半速カッティングの静謐',
    author: 'Haruo Sakamoto',
    readTime: '6 min read',
    catalogRef: 'KSP-042',
    excerpt:
      'Halving the platter velocity doubles the lathe’s mechanical headroom for high-frequency cymbal shimmer and felt-piano transients.',
    pullQuote:
      'A record groove is a microscopic mountain range; slowing the chisel lets the brush strokes survive intact.',
    body: [
      'When Kenji Takahashi Quartet wrapped their midnight tape session inside Kissa Nishi, the 15 IPS Studer reel held an uncanny sense of timber and silence. Between tenor phrases you could hear the cedar floorboards settle and the distant hum of a refrigerator behind the coffee counter.',
      'Cutting those micro-transients at standard velocity forces the SX-74 cutterhead to accelerate violently on ride-cymbal harmonics above 12 kHz. By running both the source tape and the Neumann VMS-70 platter at exactly half speed — 16⅔ RPM — every demanding high frequency drops an octave down into the cutterhead’s most linear mechanical zone.',
      'The result on the 180g test pressing was immediate: zero inner-groove constriction on Track A3 and an acoustic soundstage that opens three feet behind the Altec horns.',
    ],
  },
  {
    slug: 'anatomy-of-a-japanese-obi',
    issueNo: 'NOTE 013',
    date: '2026-01-24',
    category: 'Print & Typography',
    title: 'The Architecture of the Obi Strip: Paper Grain, Vermilion Ink & Vertical Rhythm',
    jpTitle: '帯の設計と朱色インキ',
    author: 'Yumi Takahashi',
    readTime: '5 min read',
    catalogRef: 'KSP-041',
    excerpt:
      'More than a price sash — the Japanese obi transforms a record jacket into a bilingual archival document with tactile spine indexing.',
    pullQuote:
      'An obi should whisper before the needle drops: catalog code, pressing weight, and the mood of the room.',
    body: [
      'Every Kissa Press obi is printed on 135gsm uncoated cotton stock with grain running parallel to the spine fold. Scoring against the grain cracks the vermilion ink; respecting the fiber keeps the fold crisp for decades of crate browsing.',
      'We set our vertical kanji subtitles in traditional right-to-left column alignment, anchored at the foot by the catalog code and pressing weight in IBM Plex Mono. Collectors file records spine-out, so the 4mm wrap carries both the Japanese seal and catalog number at a glance.',
    ],
  },
  {
    slug: 'tuning-altec-a7-small-room',
    issueNo: 'NOTE 012',
    date: '2025-12-09',
    category: 'Listening Room',
    title: 'Taming 103 dB Theatre Horns Inside a Twelve-Seat Room',
    jpTitle: '十二席の空間とホーン音響',
    author: 'Enrique Soler',
    readTime: '7 min read',
    catalogRef: 'KSP-040',
    excerpt:
      'Why huge cinema loudspeakers paired with an 8-watt single-ended triode amplifier sound more intimate at midnight than modern studio monitors.',
    pullQuote:
      'Low-volume realism requires effortless efficiency — horns move air without strain before you ever turn the dial past nine o’clock.',
    body: [
      'Visitors often assume Altec Lansing A7 Voice of the Theatre cabinets exist to play deafeningly loud. In a traditional jazz kissa, the opposite is true: at 103 dB sensitivity, an 8-watt Shindo Cortese F2a tube amplifier loafs at fractions of a watt, preserving micro-dynamics that vanish on power-hungry speakers.',
      'To prevent early reflections off the plaster walls in Lavapiés, we lined the side bays with vertical cedar slats over mineral wool and decoupled the Garrard 301 plinth on a 90-kilogram sand-filled frame.',
    ],
  },
  {
    slug: 'virgin-pvc-vs-regrind',
    issueNo: 'NOTE 011',
    date: '2025-11-02',
    category: 'Material Notes',
    title: 'Surface Noise Floor: Why Virgin Japanese Compound Matters for Ambient Pressing',
    jpTitle: '無垢塩ビと静音溝の科学',
    author: 'Clara Mendoza',
    readTime: '4 min read',
    catalogRef: 'KSP-037',
    excerpt:
      'Ambient and solo-piano records expose every microscopic impurity in the biscuit. Here is how our pressroom holds a -68dB noise floor.',
    pullQuote:
      'Silence is the loudest instrument on an ambient record; compound purity decides whether the room disappears.',
    body: [
      'Recycled vinyl regrind works adequately for dense rock mixes, where guitars mask subtle hiss. On Nadia Kuroda’s cassette-loop miniatures, quiet passages stretch for thirty seconds at a time and any stray carbon fleck reads like static.',
      'We source low-viscosity virgin black compound that flows evenly into sub-micron high-frequency wiggles at lower steam temperatures, then cure every freshly trimmed disc flat between weighted maple boards for twenty-four hours before sleeving.',
    ],
  },
];

export function formatTotalRuntime(tracks: VinylTrack[]): string {
  const total = tracks.reduce((sum, t) => sum + t.seconds, 0);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
