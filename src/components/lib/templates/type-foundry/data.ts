// src/components/lib/templates/type-foundry/data.ts
// FORMA FOUNDRY — Authentic Swiss independent type foundry catalog,
// glyph anatomy dataset, commissioned editorial works, and licensing model.

export interface TypeRouteMap {
  home: string;
  typefaces: string;
  specimen: string;
  licensing: string;
  inUse: string;
}

export const typeRoutes: TypeRouteMap = {
  home: '/preview/type-foundry/',
  typefaces: '/preview/type-foundry/typefaces/',
  specimen: '/preview/type-foundry/specimen/',
  licensing: '/preview/type-foundry/licensing/',
  inUse: '/preview/type-foundry/in-use/',
};

export interface TypeBrand {
  name: string;
  shortName: string;
  edition: string;
  tagline: string;
  coordinates: string;
  locations: string[];
  email: string;
  specimenPdf: string;
  catalogCount: number;
  totalStyles: number;
  glyphCoverage: string;
}

export const typeBrand: TypeBrand = {
  name: 'FORMA FOUNDRY',
  shortName: 'FORMA',
  edition: 'CAT. 01–06',
  tagline: 'Independent Type Foundry & Variable Font Specimen Store',
  coordinates: '47.3769° N, 8.5417° E · ZURICH / MADRID',
  locations: ['Zurich · Limmatquai 94, 8001', 'Madrid · C/ del Pez 18, 28004'],
  email: 'foundry@formafoundry.ch',
  specimenPdf: 'Forma_Complete_Specimen_2026.pdf',
  catalogCount: 6,
  totalStyles: 78,
  glyphCoverage: 'Latin Extended-A · Cyrillic · Greek',
};

export type TypeCategory = 'sans' | 'serif' | 'display' | 'mono';

export interface TypeFamily {
  slug: string;
  code: string;
  name: string;
  category: TypeCategory;
  categoryLabel: string;
  stylesCount: number;
  axes: string;
  designer: string;
  year: number;
  priceSingle: number;
  priceFamily: number;
  glyphCount: number;
  cssFamily: string;
  defaultWeight: number;
  defaultTracking: number;
  defaultLineHeight: number;
  weights: number[];
  features: string[];
  previewText: string;
  description: string;
  pangrams: { label: string; text: string }[];
}

export const typeFamilies: TypeFamily[] = [
  {
    slug: 'forma-grotesque',
    code: 'FF-01',
    name: 'Forma Grotesque',
    category: 'sans',
    categoryLabel: 'Neo-Grotesk',
    stylesCount: 18,
    axes: 'wght 300–900 · opsz 14–32',
    designer: 'Lukas Meier',
    year: 2024,
    priceSingle: 48,
    priceFamily: 240,
    glyphCount: 920,
    cssFamily: 'var(--type-font-sans)',
    defaultWeight: 600,
    defaultTracking: -0.025,
    defaultLineHeight: 1.08,
    weights: [300, 400, 500, 600, 700, 800, 900],
    features: ['ss01', 'tnum', 'case', 'liga', 'zero'],
    previewText: 'Precision Swiss neo-grotesk engineered for dense editorial grids.',
    description:
      'A disciplined neo-grotesk calibrated with optical ink traps, crisp horizontal terminals, and tabular lining figures for high-density signage and digital interfaces.',
    pangrams: [
      {
        label: 'Swiss Editorial',
        text: 'Zurich typographic discipline meets optical precision — 0123456789 CHF.',
      },
      {
        label: 'Pangram',
        text: 'Sphinx of black quartz, judge my vow across twelve grids.',
      },
      {
        label: 'Diacritics',
        text: 'Århus · Zürich · Łódź · São Paulo · Reykjavík — № 48/96.',
      },
    ],
  },
  {
    slug: 'forma-serif',
    code: 'FF-02',
    name: 'Forma Serif',
    category: 'serif',
    categoryLabel: 'Editorial Serif',
    stylesCount: 10,
    axes: 'opsz 18–144 · ital 0–1',
    designer: 'Elena Serrano',
    year: 2025,
    priceSingle: 55,
    priceFamily: 260,
    glyphCount: 840,
    cssFamily: 'var(--type-font-serif)',
    defaultWeight: 400,
    defaultTracking: -0.015,
    defaultLineHeight: 1.02,
    weights: [400],
    features: ['dlig', 'swsh', 'onum', 'smcp', 'kern'],
    previewText: 'High-contrast razor serifs cut for architectural monographs & titles.',
    description:
      'An incisive display and editorial serif uniting vertical stress with sharp bracketed terminals and a lyrical calligraphic italic.',
    pangrams: [
      {
        label: 'Monograph',
        text: 'Architecture is frozen rhythm — Proportion, Contrast & Light.',
      },
      {
        label: 'Pangram',
        text: 'Pack my box with five dozen liquor jugs & gilded folios.',
      },
      {
        label: 'Colophon',
        text: 'Edition XIV · Printed in Basel on 140gsm Archival Cotton.',
      },
    ],
  },
  {
    slug: 'monolith-mono',
    code: 'FF-03',
    name: 'Monolith Mono',
    category: 'mono',
    categoryLabel: 'Technical Mono',
    stylesCount: 12,
    axes: 'wght 300–800 · slnt -10–0',
    designer: 'Jonas Kehl',
    year: 2024,
    priceSingle: 42,
    priceFamily: 190,
    glyphCount: 1040,
    cssFamily: 'var(--type-font-mono)',
    defaultWeight: 500,
    defaultTracking: -0.01,
    defaultLineHeight: 1.25,
    weights: [400, 500, 600, 700],
    features: ['zero', 'calt', 'tnum', 'ss02', 'case'],
    previewText: 'FIXED-PITCH 600U TELEMETRY & CODE SPECIMEN [00:47:19.04]',
    description:
      'Strict 600-unit fixed-pitch monospace engineered for timetables, specimen coordinates, technical manuals, and code editors.',
    pangrams: [
      {
        label: 'Coordinates',
        text: '47.3769°N 08.5417°E // U+0041->U+2192 // DELTA: +0.015EM',
      },
      {
        label: 'Code & Logic',
        text: 'const grid = { cols: 12, baseline: 8, ratio: 1.618 }; // != 0',
      },
      {
        label: 'Schedule',
        text: 'ZRH 08:14 → BSL 09:07 [PLAT. 04] · 248.5 KM · ON TIME',
      },
    ],
  },
  {
    slug: 'vesper-display',
    code: 'FF-04',
    name: 'Vesper Display',
    category: 'display',
    categoryLabel: 'Expressive Display',
    stylesCount: 14,
    axes: 'wght 400–800 · wdth 85–125',
    designer: 'Clara Vogel & Lukas Meier',
    year: 2026,
    priceSingle: 60,
    priceFamily: 290,
    glyphCount: 780,
    cssFamily: 'var(--type-font-display)',
    defaultWeight: 700,
    defaultTracking: -0.035,
    defaultLineHeight: 0.96,
    weights: [400, 500, 600, 700, 800],
    features: ['ss01', 'ss04', 'case', 'titl', 'liga'],
    previewText: 'MONUMENTAL WIDE-STANCE POSTER ARCHITECTURE.',
    description:
      'An unapologetically wide, sculptural display grotesque engineered for cultural posters, exhibition titles, and brutalist identity systems.',
    pangrams: [
      {
        label: 'Poster Headline',
        text: 'KUNSTHALLE ZÜRICH — RADICAL FORM 2026',
      },
      {
        label: 'Pangram',
        text: 'HOW VEXINGLY QUICK DAFT ZEBRAS JUMP OVER GRIDS!',
      },
      {
        label: 'Numerals',
        text: '№ 01 / 02 / 03 · 1928—2026 · 100% SWISS',
      },
    ],
  },
  {
    slug: 'kinetik-sans',
    code: 'FF-05',
    name: 'Kinetik Sans',
    category: 'sans',
    categoryLabel: 'Industrial Sans',
    stylesCount: 16,
    axes: 'wght 300–900 · wdth 75–115 · slnt -12–0',
    designer: 'Marcial Ortiz',
    year: 2025,
    priceSingle: 50,
    priceFamily: 250,
    glyphCount: 960,
    cssFamily: 'var(--type-font-sans)',
    defaultWeight: 700,
    defaultTracking: -0.03,
    defaultLineHeight: 1.05,
    weights: [300, 400, 500, 600, 700, 800, 900],
    features: ['tnum', 'ss03', 'case', 'frac', 'ordn'],
    previewText: 'High-velocity wayfinding & transit infrastructure grotesque.',
    description:
      'Open apertures and sturdy horizontal strokes built to maintain effortless legibility at extreme viewing distances and backlit transit displays.',
    pangrams: [
      {
        label: 'Transit Board',
        text: 'SECTOR B4 · DEPARTURE 14:20 · GENÈVE — ZÜRICH — MILANO',
      },
      {
        label: 'Pangram',
        text: 'Bright vixens jump; dozy fowl quack through steel tunnels.',
      },
      {
        label: 'Metric',
        text: 'ALT 1,420M · VEL 185 KM/H · TOLERANCE ±0.02MM',
      },
    ],
  },
  {
    slug: 'sable-editorial',
    code: 'FF-06',
    name: 'Sable Editorial',
    category: 'serif',
    categoryLabel: 'Text & Magazine Serif',
    stylesCount: 8,
    axes: 'opsz 12–96 · cntr 0–100',
    designer: 'Elena Serrano',
    year: 2026,
    priceSingle: 58,
    priceFamily: 280,
    glyphCount: 890,
    cssFamily: 'var(--type-font-serif)',
    defaultWeight: 400,
    defaultTracking: -0.01,
    defaultLineHeight: 1.08,
    weights: [400],
    features: ['onum', 'pnum', 'liga', 'dlig', 'smcp'],
    previewText: 'Incisive literary proportions tuned for long-form print & essays.',
    description:
      'A poised contemporary serif balancing generous x-height for sustained reading with dramatic headline contrast at display optical sizes.',
    pangrams: [
      {
        label: 'Literary Lead',
        text: 'Every letterform is a negotiated tension between ink & paper.',
      },
      {
        label: 'Pangram',
        text: 'The five boxing wizards jump quickly past ink wells.',
      },
      {
        label: 'Footnote',
        text: 'Cf. Müller-Brockmann, Grid Systems in Graphic Design, §4.2.',
      },
    ],
  },
];

export interface HeroStyleMode {
  id: string;
  label: string;
  familySlug: string;
  familyName: string;
  cssFamily: string;
  weight: number;
  tracking: string;
  italic?: boolean;
  meta: string;
}

export const heroStyleModes: HeroStyleMode[] = [
  {
    id: 'display',
    label: 'Display',
    familySlug: 'vesper-display',
    familyName: 'Vesper Display',
    cssFamily: 'var(--type-font-display)',
    weight: 800,
    tracking: '-0.04em',
    meta: 'FF-04 · VESPER DISPLAY · 800 · -0.04EM',
  },
  {
    id: 'serif',
    label: 'Editorial Serif',
    familySlug: 'forma-serif',
    familyName: 'Forma Serif',
    cssFamily: 'var(--type-font-serif)',
    weight: 400,
    tracking: '-0.02em',
    italic: true,
    meta: 'FF-02 · FORMA SERIF ITALIC · 400 · -0.02EM',
  },
  {
    id: 'sans',
    label: 'Neo-Grotesk',
    familySlug: 'forma-grotesque',
    familyName: 'Forma Grotesque',
    cssFamily: 'var(--type-font-sans)',
    weight: 800,
    tracking: '-0.045em',
    meta: 'FF-01 · FORMA GROTESQUE · 800 · -0.045EM',
  },
  {
    id: 'mono',
    label: 'Technical Mono',
    familySlug: 'monolith-mono',
    familyName: 'Monolith Mono',
    cssFamily: 'var(--type-font-mono)',
    weight: 600,
    tracking: '-0.03em',
    meta: 'FF-03 · MONOLITH MONO · 600 · -0.03EM',
  },
];

export type GlyphCategory = 'uppercase' | 'lowercase' | 'figures' | 'punctuation';

export interface TypeGlyph {
  char: string;
  name: string;
  unicode: string;
  htmlEntity: string;
  cssEscape: string;
  category: GlyphCategory;
  advanceWidth: number;
  lsb: number;
  rsb: number;
  note: string;
}

function hexCode(ch: string): string {
  return ch.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0');
}

function buildLetterGlyph(
  char: string,
  name: string,
  category: GlyphCategory,
  advanceWidth: number,
  lsb: number,
  rsb: number,
  note: string,
  namedEntity?: string,
): TypeGlyph {
  const hex = hexCode(char);
  return {
    char,
    name,
    unicode: `U+${hex}`,
    htmlEntity: namedEntity ?? `&#x${hex};`,
    cssEscape: `\\${hex}`,
    category,
    advanceWidth,
    lsb,
    rsb,
    note,
  };
}

export const typeGlyphs: TypeGlyph[] = [
  // Uppercase
  buildLetterGlyph('A', 'LATIN CAPITAL LETTER A', 'uppercase', 684, 24, 24, 'Flat-cut apex with subtle +10u optical overshoot; deep crossbar ink trap.'),
  buildLetterGlyph('B', 'LATIN CAPITAL LETTER B', 'uppercase', 662, 68, 42, 'Lower bowl 6% wider than upper bowl for grounded optical equilibrium.'),
  buildLetterGlyph('C', 'LATIN CAPITAL LETTER C', 'uppercase', 704, 46, 38, 'Horizontal 0° terminals with +16u cap & baseline round overshoot.'),
  buildLetterGlyph('D', 'LATIN CAPITAL LETTER D', 'uppercase', 716, 68, 46, 'Generous counter aperture calibrated for high-speed display legibility.'),
  buildLetterGlyph('E', 'LATIN CAPITAL LETTER E', 'uppercase', 612, 68, 44, 'Central arm optically elevated +14u above geometric midpoint.'),
  buildLetterGlyph('F', 'LATIN CAPITAL LETTER F', 'uppercase', 580, 68, 34, 'Compact horizontal arm rhythm preventing uneven right-side whitespace.'),
  buildLetterGlyph('G', 'LATIN CAPITAL LETTER G', 'uppercase', 742, 46, 52, 'Spurless Swiss geometric construction with crisp inner horizontal bar.'),
  buildLetterGlyph('H', 'LATIN CAPITAL LETTER H', 'uppercase', 718, 68, 68, 'Foundational stem benchmark: 96u vertical stem width, 720u cap height.'),
  buildLetterGlyph('I', 'LATIN CAPITAL LETTER I', 'uppercase', 256, 80, 80, 'Pure vertical stem serving as primary vertical rhythm reference.'),
  buildLetterGlyph('J', 'LATIN CAPITAL LETTER J', 'uppercase', 540, 32, 66, 'Tight baseline hook sweeping cleanly without descending below 0u.'),
  buildLetterGlyph('K', 'LATIN CAPITAL LETTER K', 'uppercase', 672, 68, 28, 'Diagonal leg joins upper arm with carved 12u optical junction notch.'),
  buildLetterGlyph('L', 'LATIN CAPITAL LETTER L', 'uppercase', 568, 68, 36, 'Firm baseline anchor with balanced horizontal foot proportion.'),
  buildLetterGlyph('M', 'LATIN CAPITAL LETTER M', 'uppercase', 864, 68, 68, 'Vertical outer stems; central vertex drops cleanly to baseline 0u.'),
  buildLetterGlyph('N', 'LATIN CAPITAL LETTER N', 'uppercase', 724, 68, 68, 'Diagonal stroke thinned 8% at upper & lower stem junctions.'),
  buildLetterGlyph('O', 'LATIN CAPITAL LETTER O', 'uppercase', 756, 46, 46, 'Superelliptical outer contour; +18u overshoot at top & bottom.'),
  buildLetterGlyph('P', 'LATIN CAPITAL LETTER P', 'uppercase', 636, 68, 38, 'High-set open bowl counter balancing generous stem below.'),
  buildLetterGlyph('Q', 'LATIN CAPITAL LETTER Q', 'uppercase', 756, 46, 46, 'Crisp 42° slashing tail intersecting lower right quadrant cleanly.'),
  buildLetterGlyph('R', 'LATIN CAPITAL LETTER R', 'uppercase', 678, 68, 36, 'Straight modernist leg emerging directly from bowl-stem join.'),
  buildLetterGlyph('S', 'LATIN CAPITAL LETTER S', 'uppercase', 642, 44, 44, 'Spine tension balanced with +16u vertical overshoot and open ends.'),
  buildLetterGlyph('T', 'LATIN CAPITAL LETTER T', 'uppercase', 604, 24, 24, 'Broad top bar engineered for tight pair kerning with round vowels.'),
  buildLetterGlyph('U', 'LATIN CAPITAL LETTER U', 'uppercase', 714, 66, 66, 'Symmetrical vertical stems curving smoothly into a +16u baseline arc.'),
  buildLetterGlyph('V', 'LATIN CAPITAL LETTER V', 'uppercase', 670, 22, 22, 'Crisp flat vertex optically aligned to baseline with flared inner counter.'),
  buildLetterGlyph('W', 'LATIN CAPITAL LETTER W', 'uppercase', 948, 24, 24, 'High central apex matching cap height for razor-sharp headline lockups.'),
  buildLetterGlyph('X', 'LATIN CAPITAL LETTER X', 'uppercase', 666, 26, 26, 'Optical crossing offset avoids dark massing at the central intersection.'),
  buildLetterGlyph('Y', 'LATIN CAPITAL LETTER Y', 'uppercase', 648, 22, 22, 'Deep fork meeting cleanly at 340u above baseline.'),
  buildLetterGlyph('Z', 'LATIN CAPITAL LETTER Z', 'uppercase', 628, 36, 36, 'Wide diagonal sweep counterweighted by slightly heavier horizontal bars.'),
  buildLetterGlyph('Æ', 'LATIN CAPITAL LETTER AE', 'uppercase', 984, 24, 44, 'Fused ligature preserving consistent counter rhythm between A and E.', '&AElig;'),
  buildLetterGlyph('Ø', 'LATIN CAPITAL LETTER O WITH STROKE', 'uppercase', 756, 46, 46, '52° diagonal slash extending 48u past cap and baseline bounds.', '&Oslash;'),

  // Lowercase
  buildLetterGlyph('a', 'LATIN SMALL LETTER A', 'lowercase', 562, 44, 56, 'Double-story construction with generous lower aperture & subtle spur.'),
  buildLetterGlyph('b', 'LATIN SMALL LETTER B', 'lowercase', 598, 60, 44, 'Full 750u ascender stem anchoring an optically rounded counter.'),
  buildLetterGlyph('c', 'LATIN SMALL LETTER C', 'lowercase', 536, 44, 38, 'Wide open aperture at 530u x-height preventing closure at small sizes.'),
  buildLetterGlyph('d', 'LATIN SMALL LETTER D', 'lowercase', 598, 44, 60, 'Mirrored counter balance against b with subtle right-stem shoulder taper.'),
  buildLetterGlyph('e', 'LATIN SMALL LETTER E', 'lowercase', 564, 44, 42, 'High crossbar creating a bright upper eye and open lower terminal.'),
  buildLetterGlyph('f', 'LATIN SMALL LETTER F', 'lowercase', 348, 24, 18, 'Compact overhead arch paired with ligature-ready crossbar geometry.'),
  buildLetterGlyph('g', 'LATIN SMALL LETTER G', 'lowercase', 592, 44, 56, 'Modernist single-story descender sweeping cleanly to -210u.'),
  buildLetterGlyph('h', 'LATIN SMALL LETTER H', 'lowercase', 576, 60, 58, 'Clean shoulder transition with subtle optical thinning at stem arch.'),
  buildLetterGlyph('i', 'LATIN SMALL LETTER I', 'lowercase', 242, 74, 74, 'Square-cut architectural tittle aligned precisely with stem width.'),
  buildLetterGlyph('j', 'LATIN SMALL LETTER J', 'lowercase', 248, 16, 74, 'Controlled -210u descender hook matching tittle weight.'),
  buildLetterGlyph('k', 'LATIN SMALL LETTER K', 'lowercase', 540, 60, 26, 'Sharp diagonal join recessed cleanly to preserve counter clarity.'),
  buildLetterGlyph('l', 'LATIN SMALL LETTER L', 'lowercase', 242, 74, 74, 'Full 750u ascender distinguishing clearly from uppercase I.'),
  buildLetterGlyph('m', 'LATIN SMALL LETTER M', 'lowercase', 874, 60, 58, 'Tightened inner rhythm maintaining uniform gray value in text blocks.'),
  buildLetterGlyph('n', 'LATIN SMALL LETTER N', 'lowercase', 576, 60, 58, 'Primary lowercase spacing reference: 530u x-height, 88u stem.'),
  buildLetterGlyph('o', 'LATIN SMALL LETTER O', 'lowercase', 588, 44, 44, 'Harmonized superellipse with +14u vertical overshoot at x-height & 0u.'),
  buildLetterGlyph('p', 'LATIN SMALL LETTER P', 'lowercase', 598, 60, 44, 'Descender stem drops to -210u balancing right-hand circular bowl.'),
  buildLetterGlyph('q', 'LATIN SMALL LETTER Q', 'lowercase', 598, 44, 60, 'Clean vertical descender stem with crisp baseline terminal.'),
  buildLetterGlyph('r', 'LATIN SMALL LETTER R', 'lowercase', 376, 60, 18, 'Decisive horizontal terminal cut keeping adjacent kerning tight.'),
  buildLetterGlyph('s', 'LATIN SMALL LETTER S', 'lowercase', 512, 40, 40, 'Crisp central spine with optical weight distribution at upper bowl.'),
  buildLetterGlyph('t', 'LATIN SMALL LETTER T', 'lowercase', 368, 22, 28, 'Shortened 645u ascender cut flat for clean editorial texture.'),
  buildLetterGlyph('u', 'LATIN SMALL LETTER U', 'lowercase', 576, 58, 60, 'Inverted arch of n with slight right-side terminal bevel.'),
  buildLetterGlyph('v', 'LATIN SMALL LETTER V', 'lowercase', 524, 20, 20, 'Tapered inner vertex engineered to avoid dark ink pooling.'),
  buildLetterGlyph('w', 'LATIN SMALL LETTER W', 'lowercase', 776, 22, 22, 'Balanced four-stroke symmetry across full 530u x-height.'),
  buildLetterGlyph('x', 'LATIN SMALL LETTER X', 'lowercase', 526, 24, 24, 'Precision optical offset along diagonal crossing.'),
  buildLetterGlyph('y', 'LATIN SMALL LETTER Y', 'lowercase', 528, 20, 20, 'Continuous diagonal descender terminating cleanly at -210u.'),
  buildLetterGlyph('z', 'LATIN SMALL LETTER Z', 'lowercase', 498, 34, 34, 'Razor-straight horizontal bars bracketing a taut diagonal.'),
  buildLetterGlyph('ß', 'LATIN SMALL LETTER SHARP S', 'lowercase', 612, 60, 44, 'Traditional Swiss-German Eszett with crisp open upper counter.', '&szlig;'),

  // Figures
  buildLetterGlyph('0', 'DIGIT ZERO', 'figures', 600, 48, 48, 'Tabular 600u lining figure; optional slashed zero via OpenType zero.'),
  buildLetterGlyph('1', 'DIGIT ONE', 'figures', 600, 118, 128, 'Tabular 600u width with decisive flag for unmistakable legibility.'),
  buildLetterGlyph('2', 'DIGIT TWO', 'figures', 600, 48, 48, 'Open upper curve sweeping into a razor-flat baseline bar.'),
  buildLetterGlyph('3', 'DIGIT THREE', 'figures', 600, 48, 48, 'Clean horizontal center arm distinguishing sharply from 8.'),
  buildLetterGlyph('4', 'DIGIT FOUR', 'figures', 600, 44, 44, 'Closed architectural triangle counter with deep crossbar clearance.'),
  buildLetterGlyph('5', 'DIGIT FIVE', 'figures', 600, 48, 48, 'Generous lower counter balanced against a crisp top horizontal flag.'),
  buildLetterGlyph('6', 'DIGIT SIX', 'figures', 600, 48, 48, 'Open upper hook curving smoothly into a taut circular bowl.'),
  buildLetterGlyph('7', 'DIGIT SEVEN', 'figures', 600, 44, 44, 'Straight diagonal stem anchored by a firm top horizontal stroke.'),
  buildLetterGlyph('8', 'DIGIT EIGHT', 'figures', 600, 48, 48, 'Stacked elliptical counters with subtle pinched optical waist.'),
  buildLetterGlyph('9', 'DIGIT NINE', 'figures', 600, 48, 48, 'Optically weighted inversion of 6 tuned for numeric columns.'),
  buildLetterGlyph('½', 'VULGAR FRACTION ONE HALF', 'figures', 812, 40, 40, 'Precomposed diagonal fraction aligned to cap and baseline.', '&frac12;'),
  buildLetterGlyph('‰', 'PER MILLE SIGN', 'figures', 1020, 38, 38, 'Precision financial and demographic tabular symbol.', '&permil;'),

  // Punctuation & Symbols
  buildLetterGlyph('&', 'AMPERSAND', 'punctuation', 698, 44, 36, 'Sculptural editorial ampersand bridging geometric and calligraphic forms.', '&amp;'),
  buildLetterGlyph('@', 'COMMERCIAL AT', 'punctuation', 924, 52, 52, 'Optically scaled inner lowercase a suspended in a 680u orbit.'),
  buildLetterGlyph('§', 'SECTION SIGN', 'punctuation', 560, 48, 48, 'Legal & Swiss catalog reference mark with crisp central counter.', '&sect;'),
  buildLetterGlyph('¶', 'PILCROW SIGN', 'punctuation', 624, 56, 56, 'Architectural twin-stem paragraph divider at full cap height.', '&para;'),
  buildLetterGlyph('†', 'DAGGER', 'punctuation', 520, 48, 48, 'Editorial footnote cross mark aligned precisely on vertical axis.', '&dagger;'),
  buildLetterGlyph('©', 'COPYRIGHT SIGN', 'punctuation', 780, 48, 48, 'Outer ring optically matched to uppercase O weight.', '&copy;'),
  buildLetterGlyph('®', 'REGISTERED SIGN', 'punctuation', 780, 48, 48, 'Full-height encircled R for crisp identity lockups.', '&reg;'),
  buildLetterGlyph('№', 'NUMERO SIGN', 'punctuation', 960, 62, 46, 'Catalog index symbol with underlined superscript o.', '&#x2116;'),
  buildLetterGlyph('€', 'EURO SIGN', 'punctuation', 600, 34, 46, 'Tabular 600u currency figure aligning cleanly with lining numerals.', '&euro;'),
  buildLetterGlyph('→', 'RIGHTWARDS ARROW', 'punctuation', 760, 56, 56, 'Case-sensitive directional arrow centered on cap-height midline.', '&rarr;'),
  buildLetterGlyph('↗', 'NORTH EAST ARROW', 'punctuation', 720, 60, 60, '45° Swiss signage arrow for external link and wayfinding callouts.', '&#x2197;'),
  buildLetterGlyph('≠', 'NOT EQUAL TO', 'punctuation', 600, 48, 48, 'Tabular mathematical operator engineered for technical specimens.', '&ne;'),
  buildLetterGlyph('∞', 'INFINITY', 'punctuation', 820, 44, 44, 'Continuous balanced lemniscate matching lowercase stroke contrast.', '&infin;'),
  buildLetterGlyph('—', 'EM DASH', 'punctuation', 1000, 0, 0, 'Full 1000u Swiss editorial dash aligned vertically to x-height center.', '&mdash;'),
];

export type InUseMedium = 'Editorial' | 'Identity' | 'Poster' | 'Digital';

export interface TypeInUseProject {
  slug: string;
  index: string;
  title: string;
  client: string;
  studio: string;
  year: number;
  medium: InUseMedium;
  typefaces: string[];
  gridSpec: string;
  featured?: boolean;
  composition: 'poster-triennial' | 'book-monograph' | 'transit-system' | 'poster-acoustics' | 'digital-eth' | 'magazine-domus';
  summary: string;
}

export const typeInUseProjects: TypeInUseProject[] = [
  {
    slug: 'kunsthalle-zurich-triennial',
    index: 'IU-01',
    title: 'Kunsthalle Zürich — Autumn Triennial',
    client: 'Kunsthalle Zürich',
    studio: 'Bureau Nord, Zurich',
    year: 2026,
    medium: 'Poster',
    typefaces: ['Vesper Display', 'Monolith Mono'],
    gridSpec: 'F4 Weltformat · 895 × 1280 mm · 6-Col',
    featured: true,
    composition: 'poster-triennial',
    summary:
      'Street-scale F4 Weltformat exhibition poster campaign pairing Vesper Display 800 with razor-thin Monolith Mono coordinates.',
  },
  {
    slug: 'archiv-fur-gestaltung-14',
    index: 'IU-02',
    title: 'Archiv für Gestaltung — Monograph 14',
    client: 'Lars Müller Editions',
    studio: 'Studio Baur, Basel',
    year: 2025,
    medium: 'Editorial',
    typefaces: ['Forma Serif', 'Forma Grotesque'],
    gridSpec: '210 × 280 mm · 312 pp · Swiss Binding',
    composition: 'book-monograph',
    summary:
      'Hardcover architectural monograph contrasting giant Forma Serif chapter openers against 8.5pt Forma Grotesque marginalia.',
  },
  {
    slug: 'sbb-cargo-signal-2030',
    index: 'IU-03',
    title: 'SBB Cargo Signal System 2030',
    client: 'Swiss Federal Railways',
    studio: 'Forma Custom Lab',
    year: 2025,
    medium: 'Identity',
    typefaces: ['Kinetik Sans', 'Monolith Mono'],
    gridSpec: 'ISO 7001 Wayfinding · 1200cd/m² LED',
    composition: 'transit-system',
    summary:
      'High-contrast freight terminal wayfinding and rolling-stock stencil numbering built on custom-hinted Kinetik Sans tabular figures.',
  },
  {
    slug: 'museo-reina-sofia-acoustics',
    index: 'IU-04',
    title: 'Museo Reina Sofía — Brutalist Acoustics',
    client: 'MNCARS Madrid',
    studio: 'Taller Sur, Madrid',
    year: 2026,
    medium: 'Poster',
    typefaces: ['Forma Grotesque', 'Forma Serif'],
    gridSpec: '700 × 1000 mm · 2-Color Silkscreen',
    featured: true,
    composition: 'poster-acoustics',
    summary:
      'Two-color silkscreen poster series (Carbon Black + Ultramarine) visualizing spatial sound architecture purely through typographic scale.',
  },
  {
    slug: 'eth-computing-interface',
    index: 'IU-05',
    title: 'ETH Computing Lab — Telemetry OS',
    client: 'ETH Zürich',
    studio: 'Kern & Co.',
    year: 2026,
    medium: 'Digital',
    typefaces: ['Monolith Mono', 'Forma Grotesque'],
    gridSpec: 'Variable WOFF2 · 8px Baseline Grid',
    composition: 'digital-eth',
    summary:
      'Real-time instrumentation interface using Monolith Mono tabular coordinates and Forma Grotesque optical sizes for zero-jitter readouts.',
  },
  {
    slug: 'domus-quarterly-1108',
    index: 'IU-06',
    title: 'Domus Quarterly — Issue 1108',
    client: 'Editoriale Domus',
    studio: 'Studio Milano',
    year: 2025,
    medium: 'Editorial',
    typefaces: ['Sable Editorial', 'Kinetik Sans'],
    gridSpec: '235 × 315 mm · 4-Col Modular',
    composition: 'magazine-domus',
    summary:
      'Complete editorial redesign anchoring feature essays in Sable Editorial with crisp Kinetik Sans section indices.',
  },
];

export interface LicenseScopeOption {
  id: 'desktop' | 'web' | 'app' | 'broadcast';
  label: string;
  format: string;
  description: string;
  multiplier: number;
}

export const typeLicenseScopes: LicenseScopeOption[] = [
  {
    id: 'desktop',
    label: 'Desktop & Print',
    format: 'OTF / TTF',
    description: 'Workstations, print publications, brand identities, static social graphics, PDFs.',
    multiplier: 1.0,
  },
  {
    id: 'web',
    label: 'Web Self-Hosted',
    format: 'WOFF2',
    description: 'Perpetual self-hosted @font-face files with zero third-party tracking scripts.',
    multiplier: 0.8,
  },
  {
    id: 'app',
    label: 'App & Software',
    format: 'OTF / WOFF2',
    description: 'Embedding inside iOS, Android, Electron, or embedded hardware interfaces.',
    multiplier: 1.4,
  },
  {
    id: 'broadcast',
    label: 'Broadcast & Motion',
    format: 'OTF / Variable',
    description: 'Cinema titles, television, streaming networks, OOH digital billboards.',
    multiplier: 1.8,
  },
];

export interface OrgSizeTier {
  index: number;
  label: string;
  shortLabel: string;
  seats: string;
  pageviews: string;
  multiplier: number;
}

export const typeOrgTiers: OrgSizeTier[] = [
  {
    index: 0,
    label: '1–5 People (Studio / Freelance)',
    shortLabel: '1–5',
    seats: 'Up to 5 workstations',
    pageviews: 'Up to 50k monthly views',
    multiplier: 1.0,
  },
  {
    index: 1,
    label: '6–20 People (Independent Agency)',
    shortLabel: '6–20',
    seats: 'Up to 20 workstations',
    pageviews: 'Up to 250k monthly views',
    multiplier: 2.2,
  },
  {
    index: 2,
    label: '21–50 People (Mid-Size Studio)',
    shortLabel: '21–50',
    seats: 'Up to 50 workstations',
    pageviews: 'Up to 1M monthly views',
    multiplier: 4.0,
  },
  {
    index: 3,
    label: '51–250 People (Organization)',
    shortLabel: '51–250',
    seats: 'Up to 250 workstations',
    pageviews: 'Up to 5M monthly views',
    multiplier: 7.5,
  },
  {
    index: 4,
    label: 'Enterprise (250+ / Worldwide)',
    shortLabel: 'Enterprise',
    seats: 'Unlimited workstations',
    pageviews: 'Unlimited global traffic',
    multiplier: 12.0,
  },
];

export const typeLicensingMatrix = [
  {
    metric: 'License Term',
    desktop: 'Perpetual (One-Time)',
    web: 'Perpetual (One-Time)',
    app: 'Perpetual per Product',
    broadcast: 'Perpetual Global',
  },
  {
    metric: 'Deliverable Formats',
    desktop: 'OTF + Variable TTF',
    web: 'WOFF2 + Variable WOFF2',
    app: 'OTF + WOFF2 Subset',
    broadcast: 'OTF + Variable + Hinting',
  },
  {
    metric: 'Tracking / Telemetry',
    desktop: 'None — Offline Files',
    web: 'Zero Tracking Scripts',
    app: 'Zero SDK / Offline',
    broadcast: 'None — Offline Files',
  },
  {
    metric: 'Client Transfer',
    desktop: 'Licensee Only',
    web: 'Owned Domains',
    app: 'Published App IDs',
    broadcast: 'Production + Agencies',
  },
  {
    metric: 'OpenType Features',
    desktop: 'Full Set Included',
    web: 'Full Set Included',
    app: 'Full Set Included',
    broadcast: 'Full Set Included',
  },
];

export const typeLicensingFaqs = [
  {
    q: 'Are Forma Foundry licenses one-time payments or annual subscriptions?',
    a: 'Every standard Desktop, Web, App, and Broadcast license is a single one-time perpetual payment. We never lock font files behind recurring web-font subscriptions or third-party tracking beacons.',
  },
  {
    q: 'How is organization size calculated when licensing for a client?',
    a: 'Organization size is always based on the total headcount of the end-client company owning the brand, not the design studio commissioning the work. Agencies may install trial fonts free during pitch and prototyping phases.',
  },
  {
    q: 'Can we test the full variable fonts before purchasing a commercial license?',
    a: 'Yes. Our Trial Font Pack includes complete character sets (basic Latin + figures) in OTF and WOFF2 formats for non-commercial evaluation, student work, and internal client presentations.',
  },
  {
    q: 'Do you offer educational discounts or custom character extensions?',
    a: 'Accredited students and faculty receive 70% off single-seat Studio licenses with valid ID. Custom language extensions (Arabic, Hebrew, Pan-Cyrillic) and bespoke optical masters are quoted separately by our Zurich and Madrid studios.',
  },
];
