// src/components/lib/templates/alpine-atlas/data.ts
// Authentic alpine cartography, routes, refuges, ultralight pack gear & field dispatches for COTA 3000.

export interface TopoRouteMap {
  home: string;
  routes: string;
  routeDetail: string;
  refuges: string;
  packLab: string;
  fieldNotes: string;
}

export const topoRoutes: TopoRouteMap = {
  home: '/preview/alpine-atlas/',
  routes: '/preview/alpine-atlas/routes/',
  routeDetail: '/preview/alpine-atlas/routes/aneto-crest/',
  refuges: '/preview/alpine-atlas/refuges/',
  packLab: '/preview/alpine-atlas/pack-lab/',
  fieldNotes: '/preview/alpine-atlas/field-notes/',
};

export const topoBrand = {
  name: 'COTA 3000',
  subtitle: 'Alpine Topographic Survey & Refuge Atlas',
  datum: 'WGS84 · 42°38\'N 00°39\'E',
  sheetCode: 'SHEET 42-N · 1:25,000',
  edition: 'Summer Survey 2026',
  emergencyFreq: 'VHF Ch. 07 · 146.175 MHz · EU 112',
} as const;

export type SacGrade = 'T2' | 'T3' | 'T4' | 'T5';
export type WaterStatus = 'spring' | 'stream' | 'refuge' | 'none';
export type RouteSeason = 'Summer' | 'Late Summer' | 'Spring-Autumn';

export interface TopoWaypoint {
  index: number;
  name: string;
  km: number;
  altitudeM: number;
  slopePct: number;
  legGainM: number;
  legLossM: number;
  water: WaterStatus;
  refuge: string | null;
  terrain: string;
  note: string;
}

export interface TopoRoute {
  slug: string;
  code: string;
  name: string;
  massif: string;
  region: string;
  utm: string;
  sacGrade: SacGrade;
  distanceKm: number;
  elevationGainM: number;
  elevationLossM: number;
  maxSummitM: number;
  durationHours: number;
  season: RouteSeason;
  exposure: string;
  glacierGear: boolean;
  summary: string;
  topoNotes: string[];
  escapeRoutes: string[];
  waypoints: TopoWaypoint[];
}

export interface TopoMassif {
  id: 'pyrenees' | 'picos' | 'dolomites';
  label: string;
  range: string;
  sheet: string;
  peakName: string;
  peakAltitudeM: number;
  utm: string;
  coordsLabel: string;
  snowlineM: number;
  routesCount: number;
  recommendedRouteName: string;
  recommendedSlug: string;
  recommendedGrade: SacGrade;
  summary: string;
  mapX: number;
  mapY: number;
}

export type RefugeStatus = 'guarded' | 'unmanned' | 'winter-room';

export interface TopoRefuge {
  id: string;
  code: string;
  name: string;
  massif: string;
  altitudeM: number;
  utm: string;
  status: RefugeStatus;
  bedsOpen: number;
  bedsTotal: number;
  snowlineM: number;
  windKmh: number;
  tempC: number;
  water: string;
  radioChannel: string;
  lastUpdated: string;
  approachNote: string;
  bookingNote: string;
}

export type GearCategory = 'Shelter' | 'Sleep' | 'Clothing' | 'Kitchen' | 'Safety';

export interface TopoGearItem {
  id: string;
  name: string;
  category: GearCategory;
  grams: number;
  spec: string;
  defaultPacked: boolean;
}

export interface TopoFieldDispatch {
  id: string;
  code: string;
  title: string;
  date: string;
  sector: string;
  elevationBand: string;
  category: 'Snow & Glacier' | 'Bivouac Ethics' | 'Hydrology' | 'Safety Protocol';
  summary: string;
  body: string[];
  takeaway: string;
}

export const topoMassifs: TopoMassif[] = [
  {
    id: 'pyrenees',
    label: 'Pyrenees',
    range: 'Maladeta & Posets Sector',
    sheet: 'ICC / IGN Sheet 180-II',
    peakName: 'Pico de Aneto',
    peakAltitudeM: 3404,
    utm: '31T 307840E 4722760N',
    coordsLabel: '42°37\'56"N · 00°39\'24"E',
    snowlineM: 2850,
    routesCount: 18,
    recommendedRouteName: 'Aneto North-East Crest via La Renclusa',
    recommendedSlug: 'aneto-crest',
    recommendedGrade: 'T4',
    summary: 'Granite arêtes, remnant glacial névé above 2,950 m, and classic high-mountain refuges.',
    mapX: 162,
    mapY: 142,
  },
  {
    id: 'picos',
    label: 'Picos',
    range: 'Central Massif · Urrieles',
    sheet: 'CNIG Sheet 0056-II',
    peakName: 'Torrecerredo',
    peakAltitudeM: 2648,
    utm: '30T 352110E 4784210N',
    coordsLabel: '43°11\'51"N · 04°51\'06"W',
    snowlineM: 2350,
    routesCount: 12,
    recommendedRouteName: 'Canal de Dobresengos & Torrecerredo',
    recommendedSlug: 'torrecerredo-dobresengos',
    recommendedGrade: 'T5',
    summary: 'Vertical Carboniferous limestone karst, dry high bowls, and sustained 2,000 m+ gullies.',
    mapX: 256,
    mapY: 112,
  },
  {
    id: 'dolomites',
    label: 'Dolomites',
    range: 'Marmolada & Pale di San Martino',
    sheet: 'Tabacco Sheet 015',
    peakName: 'Punta Penia',
    peakAltitudeM: 3343,
    utm: '32T 719820E 5146190N',
    coordsLabel: '46°26\'05"N · 11°51\'03"E',
    snowlineM: 2920,
    routesCount: 14,
    recommendedRouteName: 'Passo Ombretta & Rifugio Falier Loop',
    recommendedSlug: 'passo-ombretta-loop',
    recommendedGrade: 'T3',
    summary: 'Dolomitic towers, WWI mule ledges, high saddle traverses, and staffed alpine huts.',
    mapX: 330,
    mapY: 186,
  },
];

export const topoRoutesData: TopoRoute[] = [
  {
    slug: 'aneto-crest',
    code: 'PYR-01',
    name: 'Aneto North-East Crest via La Renclusa',
    massif: 'Maladeta · Central Pyrenees',
    region: 'Huesca, Spain',
    utm: '31T 307840E 4722760N',
    sacGrade: 'T4',
    distanceKm: 16.4,
    elevationGainM: 1520,
    elevationLossM: 1520,
    maxSummitM: 3404,
    durationHours: 8.5,
    season: 'Summer',
    exposure: 'High on Paso de Mahoma (30 m exposed granite knife-edge, II UIAA)',
    glacierGear: true,
    summary:
      'Classic Pyrenean 3,000 m ascent crossing Portillón Superior, the remnant Maladeta-Aneto névé, and the exposed granite arête to the summit cross.',
    topoNotes: [
      'Depart La Besurta before 05:30 in July–August to cross the upper névé while snow bridges remain consolidated.',
      'After mid-August, bare glacial ice often surfaces between 3,050 m and 3,240 m — steel crampons and ice axe are mandatory.',
      'Portillón Inferior is preferred over Superior late in the season to minimize loose-rock exposure above the moraine.',
    ],
    escapeRoutes: [
      'From Portillón Superior (2,895 m), descend north-west directly to Refugio de La Renclusa (1h 15m).',
      'From Collado de Coronas (3,198 m), drop south into Valle de Vallibierna toward Refugio Pescadores (2h 40m).',
    ],
    waypoints: [
      { index: 0, name: 'La Besurta Trailhead', km: 0.0, altitudeM: 1900, slopePct: 4, legGainM: 0, legLossM: 0, water: 'stream', refuge: null, terrain: 'Gravel track & pine clearing', note: 'Last seasonal shuttle stop; check avalanche & ice board.' },
      { index: 1, name: 'Refugio de La Renclusa', km: 1.8, altitudeM: 2140, slopePct: 13, legGainM: 240, legLossM: 0, water: 'refuge', refuge: 'La Renclusa (2,140 m)', terrain: 'Flagstone trail & granite slabs', note: 'Fill 1.5 L minimum; last reliable potable tap before summit.' },
      { index: 2, name: 'Cresta de los Portillones Base', km: 3.4, altitudeM: 2460, slopePct: 20, legGainM: 320, legLossM: 0, water: 'stream', refuge: null, terrain: 'Steep cairned granite blocks', note: 'Follow weathered red paint marks and stone cairns.' },
      { index: 3, name: 'Portillón Inferior', km: 4.5, altitudeM: 2738, slopePct: 25, legGainM: 278, legLossM: 0, water: 'none', refuge: null, terrain: 'Notched talus ridge', note: 'Alternative early traverse onto lower moraine basin.' },
      { index: 4, name: 'Portillón Superior', km: 5.4, altitudeM: 2895, slopePct: 18, legGainM: 157, legLossM: 0, water: 'none', refuge: null, terrain: 'Granite notch & short scramble', note: 'Don crampons and harness below the notch before glacier entry.' },
      { index: 5, name: 'Glaciar del Aneto Lower Rim', km: 6.5, altitudeM: 3010, slopePct: 11, legGainM: 125, legLossM: 10, water: 'none', refuge: null, terrain: 'Moraine edge to firm névé', note: 'Maintain wide spacing; watch for shallow meltwater runnels.' },
      { index: 6, name: 'Collado de Coronas', km: 7.7, altitudeM: 3198, slopePct: 16, legGainM: 188, legLossM: 0, water: 'none', refuge: null, terrain: '28° snow/ice diagonal ramp', note: 'Junction with southern Vallibierna route; wind picks up sharply.' },
      { index: 7, name: 'Antecima · Paso de Mahoma', km: 8.2, altitudeM: 3380, slopePct: 31, legGainM: 182, legLossM: 0, water: 'none', refuge: null, terrain: 'Exposed granite blocks (II)', note: 'Leave crampons & poles at depot; 30 m knife-edge ridge.' },
      { index: 8, name: 'Pico de Aneto Summit', km: 8.4, altitudeM: 3404, slopePct: 12, legGainM: 24, legLossM: 0, water: 'none', refuge: null, terrain: 'Granite summit pinnacle', note: 'Highest point in the Pyrenees. Limit stay in afternoon buildup.' },
      { index: 9, name: 'Ibón del Salterillo', km: 11.6, altitudeM: 2465, slopePct: -24, legGainM: 0, legLossM: 939, water: 'stream', refuge: null, terrain: 'Glacial boulder field & tarn', note: 'Direct descent line avoiding Portillón bottlenecks.' },
      { index: 10, name: 'Plan d’Aigualluts', km: 14.3, altitudeM: 2074, slopePct: -14, legGainM: 6, legLossM: 397, water: 'stream', refuge: null, terrain: 'Alpine meadow & karst sinkhole', note: 'Glacial torrent disappears underground toward Val d’Aran.' },
      { index: 11, name: 'La Besurta Return', km: 16.4, altitudeM: 1900, slopePct: -8, legGainM: 0, legLossM: 174, water: 'stream', refuge: null, terrain: 'Wide valley footpath', note: 'Complete loop; log return at park control cabin.' },
    ],
  },
  {
    slug: 'torrecerredo-dobresengos',
    code: 'PIC-02',
    name: 'Canal de Dobresengos & Torrecerredo',
    massif: 'Urrieles · Picos de Europa',
    region: 'Asturias / León, Spain',
    utm: '30T 352110E 4784210N',
    sacGrade: 'T5',
    distanceKm: 19.2,
    elevationGainM: 2180,
    elevationLossM: 2180,
    maxSummitM: 2648,
    durationHours: 10.5,
    season: 'Late Summer',
    exposure: 'Sustained II+ limestone wall on final 180 m summit pyramid',
    glacierGear: false,
    summary:
      'Relentless 2,180 m limestone vertical ascent from Caín through the Canal de Dobresengos karst labyrinth to the roof of Picos de Europa.',
    topoNotes: [
      'Zero surface water between Caín (460 m) and Refugio de Cabrones (2,034 m) — carry 3.0 L minimum.',
      'Coastal fog (orbayu) can roll into Hoyo Grande within 15 minutes; keep GPX waypoints and compass bearings active.',
    ],
    escapeRoutes: [
      'From Horcada de Caín (2,344 m), traverse east to Refugio Urriellu via Gargantada (2h 15m).',
    ],
    waypoints: [
      { index: 0, name: 'Caín de Valdeón', km: 0.0, altitudeM: 460, slopePct: 5, legGainM: 0, legLossM: 0, water: 'spring', refuge: null, terrain: 'Cares gorge bridge & stone path', note: 'Top off bottles at village fountain before climbing.' },
      { index: 1, name: 'Sedos de Mabro', km: 2.1, altitudeM: 880, slopePct: 20, legGainM: 420, legLossM: 0, water: 'none', refuge: null, terrain: 'Steep zig-zag limestone ledges', note: 'Warm-up pitch; loose scree after rain.' },
      { index: 2, name: 'Majada de Dobresengos', km: 4.3, altitudeM: 1320, slopePct: 20, legGainM: 440, legLossM: 0, water: 'none', refuge: null, terrain: 'Abandoned shepherd terrace', note: 'First clear view into the upper karst amphitheatre.' },
      { index: 3, name: 'Cuesta del Agua Dry Gully', km: 6.0, altitudeM: 1710, slopePct: 23, legGainM: 390, legLossM: 0, water: 'none', refuge: null, terrain: 'Channeled limestone slabs', note: 'Misleading name: completely dry July through September.' },
      { index: 4, name: 'Hoyo Grande Bajero', km: 7.4, altitudeM: 1995, slopePct: 20, legGainM: 285, legLossM: 0, water: 'none', refuge: null, terrain: 'Karst sinkhole & cairned rim', note: 'Navigation crux in fog; verify bearing 035°.' },
      { index: 5, name: 'Horcada de Caín', km: 8.6, altitudeM: 2344, slopePct: 29, legGainM: 349, legLossM: 0, water: 'none', refuge: null, terrain: 'Steep gravel chute', note: 'Dramatic saddle overlooking Picu Urriellu.' },
      { index: 6, name: 'Jou de Cerredo', km: 9.2, altitudeM: 2380, slopePct: 6, legGainM: 60, legLossM: 24, water: 'none', refuge: null, terrain: 'High alpine boulder bowl', note: 'Drop heavy packs before final limestone scramble.' },
      { index: 7, name: 'Torrecerredo West Wall', km: 9.5, altitudeM: 2540, slopePct: 48, legGainM: 160, legLossM: 0, water: 'none', refuge: null, terrain: 'Solid limestone ledges (II+)', note: 'Helmet strongly recommended; solid holds, high exposure.' },
      { index: 8, name: 'Torrecerredo Summit', km: 9.7, altitudeM: 2648, slopePct: 38, legGainM: 108, legLossM: 0, water: 'none', refuge: null, terrain: 'Narrow karst crest', note: 'Highest summit of the Cantabrian Mountains.' },
      { index: 9, name: 'Refugio Jou de los Cabrones', km: 12.1, altitudeM: 2034, slopePct: -25, legGainM: 0, legLossM: 614, water: 'refuge', refuge: 'Jou de los Cabrones (2,034 m)', terrain: 'Cabled step & karst track', note: 'Small seasonal spring 150 m north of the hut.' },
      { index: 10, name: 'Cuesta del Trave', km: 15.6, altitudeM: 1290, slopePct: -21, legGainM: 0, legLossM: 744, water: 'none', refuge: null, terrain: 'Fixed cable & steep meadow', note: 'Knee-heavy descent back toward the Cares canyon.' },
      { index: 11, name: 'Caín Valley Floor', km: 19.2, altitudeM: 460, slopePct: -23, legGainM: 0, legLossM: 830, water: 'spring', refuge: null, terrain: 'Canyon trail', note: 'Finish at Cares river bridge.' },
    ],
  },
  {
    slug: 'passo-ombretta-loop',
    code: 'DOL-03',
    name: 'Passo Ombretta & Rifugio Falier Loop',
    massif: 'Marmolada · Eastern Dolomites',
    region: 'Veneto / Trentino, Italy',
    utm: '32T 719820E 5146190N',
    sacGrade: 'T3',
    distanceKm: 17.8,
    elevationGainM: 1290,
    elevationLossM: 1290,
    maxSummitM: 2702,
    durationHours: 6.75,
    season: 'Summer',
    exposure: 'Moderate scree switchbacks below Passo Ombretta',
    glacierGear: false,
    summary:
      'High-altitude traverse directly beneath the 800-meter vertical south face of Marmolada, linking Val Ombretta and Contrin alpine huts.',
    topoNotes: [
      'CAI Trail 610 climbs cleanly along the south wall; afternoon rockfall risk is lowest before 13:00.',
      'Bivacco Marco Dal Bianco sits directly at Passo Ombretta (2,702 m) for emergency storm shelter.',
    ],
    escapeRoutes: [
      'Descend directly down Val Contrin from Rifugio Contrin to Alba di Canazei (1h 40m).',
    ],
    waypoints: [
      { index: 0, name: 'Malga Ciapela', km: 0.0, altitudeM: 1450, slopePct: 6, legGainM: 0, legLossM: 0, water: 'spring', refuge: null, terrain: 'Forest service road', note: 'Start at CAI 610 signpost beside stream.' },
      { index: 1, name: 'Malga Ombretta', km: 3.1, altitudeM: 1904, slopePct: 15, legGainM: 454, legLossM: 0, water: 'stream', refuge: null, terrain: 'Alpine pasture track', note: 'Fresh pasture cheese and spring trough.' },
      { index: 2, name: 'Rifugio Onorio Falier', km: 4.9, altitudeM: 2074, slopePct: 9, legGainM: 170, legLossM: 0, water: 'refuge', refuge: 'Rifugio Falier (2,074 m)', terrain: 'Limestone steps under south wall', note: 'Base for Marmolada south face climbers.' },
      { index: 3, name: 'Ombretta Scree Fan', km: 6.8, altitudeM: 2390, slopePct: 17, legGainM: 316, legLossM: 0, water: 'none', refuge: null, terrain: 'Dolomitic scree switchbacks', note: 'Stay on compacted cairned line.' },
      { index: 4, name: 'Passo Ombretta & Bivacco', km: 8.3, altitudeM: 2702, slopePct: 21, legGainM: 312, legLossM: 0, water: 'none', refuge: 'Bivacco Dal Bianco (2,702 m)', terrain: 'Windy limestone col', note: 'WWI observation posts carved into ridge.' },
      { index: 5, name: 'Upper Val Contrin', km: 9.8, altitudeM: 2430, slopePct: -18, legGainM: 0, legLossM: 272, water: 'stream', refuge: null, terrain: 'High alpine glacial basin', note: 'Marmots common along boulder terraces.' },
      { index: 6, name: 'Rifugio Contrin', km: 11.4, altitudeM: 2016, slopePct: -25, legGainM: 0, legLossM: 414, water: 'refuge', refuge: 'Rifugio Contrin (2,016 m)', terrain: 'Graded mountain trail', note: 'Hot kitchen & water refill.' },
      { index: 7, name: 'Passo Cirelle Junction', km: 12.6, altitudeM: 2054, slopePct: 3, legGainM: 38, legLossM: 0, water: 'stream', refuge: null, terrain: 'Mule track junction', note: 'Optional extension toward Val San Nicolò.' },
      { index: 8, name: 'Lastei Pine Bench', km: 14.0, altitudeM: 1860, slopePct: -14, legGainM: 0, legLossM: 194, water: 'stream', refuge: null, terrain: 'Larch forest singletrack', note: 'Shaded descent through larch woodland.' },
      { index: 9, name: 'Sottoguda Upper Bridge', km: 15.4, altitudeM: 1680, slopePct: -13, legGainM: 0, legLossM: 180, water: 'stream', refuge: null, terrain: 'Canyon timber bridge', note: 'Cross Pettorina creek.' },
      { index: 10, name: 'Franzedas Meadow', km: 16.7, altitudeM: 1545, slopePct: -10, legGainM: 0, legLossM: 135, water: 'none', refuge: null, terrain: 'Gravel lane', note: 'Easy recovery stride back to valley.' },
      { index: 11, name: 'Malga Ciapela Return', km: 17.8, altitudeM: 1450, slopePct: -9, legGainM: 0, legLossM: 95, water: 'spring', refuge: null, terrain: 'Village trailhead', note: 'Loop complete.' },
    ],
  },
  {
    slug: 'monte-perdido-faja',
    code: 'PYR-04',
    name: 'Faja de las Flores & Brecha Traverse',
    massif: 'Ordesa · Central Pyrenees',
    region: 'Huesca, Spain',
    utm: '31T 250410E 4727920N',
    sacGrade: 'T3',
    distanceKm: 15.6,
    elevationGainM: 1180,
    elevationLossM: 1180,
    maxSummitM: 2425,
    durationHours: 6.25,
    season: 'Spring-Autumn',
    exposure: 'Clavijas de Carriata (iron pegs) + airy horizontal limestone ledge',
    glacierGear: false,
    summary:
      'Suspended 1,000 meters above the Ordesa canyon floor along a continuous 3.5 km geological stratum ledge with unobstructed cliff views.',
    topoNotes: [
      'Clavijas de Carriata can be bypassed via the Fajeta narrow trail in wet weather.',
      'Zero shade along the Faja shelf; carry sun protection and 2 L water.',
    ],
    escapeRoutes: [
      'Descend via Circo de Cotatuero (cabled Clavijas) or continue east toward Refugio Góriz.',
    ],
    waypoints: [
      { index: 0, name: 'Pradera de Ordesa', km: 0.0, altitudeM: 1320, slopePct: 8, legGainM: 0, legLossM: 0, water: 'spring', refuge: null, terrain: 'Beech forest floor', note: 'Start at Casa Oliván trailhead.' },
      { index: 1, name: 'Tozal del Mallo Junction', km: 2.3, altitudeM: 1740, slopePct: 18, legGainM: 420, legLossM: 0, water: 'none', refuge: null, terrain: 'Steep forest switchbacks', note: 'Take left fork toward Circo de Carriata.' },
      { index: 2, name: 'Refugio de Carriata Shelter', km: 3.6, altitudeM: 1980, slopePct: 18, legGainM: 240, legLossM: 0, water: 'none', refuge: 'Carriata Stone Shelter', terrain: 'Alpine meadow', note: 'Emergency stone bivouac for 3 persons.' },
      { index: 3, name: 'Clavijas de Carriata', km: 4.5, altitudeM: 2210, slopePct: 26, legGainM: 230, legLossM: 0, water: 'none', refuge: null, terrain: 'Fixed iron pegs in chimney', note: 'Two short 8 m vertical rock bands.' },
      { index: 4, name: 'Faja de las Flores West Entry', km: 5.5, altitudeM: 2395, slopePct: 18, legGainM: 185, legLossM: 0, water: 'none', refuge: null, terrain: 'Exposed limestone shelf', note: 'Begin 3.5 km horizontal balcony walk.' },
      { index: 5, name: 'Faja Mid-Ledge Overlook', km: 7.3, altitudeM: 2425, slopePct: 2, legGainM: 30, legLossM: 0, water: 'none', refuge: null, terrain: 'Flat karst pavement', note: 'Views directly across to Mondarruego.' },
      { index: 6, name: 'Plana de Aguas Tuertas', km: 9.1, altitudeM: 2380, slopePct: -3, legGainM: 0, legLossM: 45, water: 'none', refuge: null, terrain: 'Karst lapiaz slabs', note: 'Follow cairns carefully toward Cotatuero.' },
      { index: 7, name: 'Circo de Cotatuero Rim', km: 10.6, altitudeM: 2260, slopePct: -8, legGainM: 0, legLossM: 120, water: 'stream', refuge: null, terrain: 'Boulder stream bed', note: 'Filter water before crossing waterfall head.' },
      { index: 8, name: 'Clavijas de Cotatuero', km: 11.4, altitudeM: 2050, slopePct: -26, legGainM: 0, legLossM: 210, water: 'none', refuge: null, terrain: 'Via ferrata cable & pegs', note: 'Clip lanyard; wet limestone can be slick.' },
      { index: 9, name: 'Cotatuero Cascada View', km: 12.8, altitudeM: 1760, slopePct: -21, legGainM: 0, legLossM: 290, water: 'stream', refuge: null, terrain: 'Fir forest switchbacks', note: '200 m waterfall plunge.' },
      { index: 10, name: 'Puente de Cotatuero', km: 14.3, altitudeM: 1465, slopePct: -20, legGainM: 0, legLossM: 295, water: 'stream', refuge: null, terrain: 'Timber footbridge', note: 'Join main Ordesa valley trail.' },
      { index: 11, name: 'Pradera de Ordesa Return', km: 15.6, altitudeM: 1320, slopePct: -11, legGainM: 0, legLossM: 145, water: 'spring', refuge: null, terrain: 'Valley gravel track', note: 'Shuttle back to Torla.' },
    ],
  },
  {
    slug: 'breithorn-high-traverse',
    code: 'ALP-05',
    name: 'Gornergrat to Monte Rosa High Moraine',
    massif: 'Pennine Alps · Valais',
    region: 'Zermatt, Switzerland',
    utm: '32T 408210E 5092480N',
    sacGrade: 'T4',
    distanceKm: 14.8,
    elevationGainM: 940,
    elevationLossM: 1160,
    maxSummitM: 3100,
    durationHours: 6.0,
    season: 'Late Summer',
    exposure: 'Glacial moraine crest & roped glacier edge crossings',
    glacierGear: true,
    summary:
      'High-altitude Swiss blue-white alpine trail skimming the Gorner Glacier moraine to the aluminium Monte Rosa Hütte.',
    topoNotes: [
      'Glacial melt reshapes the Gorner crossing weekly — verify current staked route with Zermatt mountain guides.',
    ],
    escapeRoutes: [
      'Return west along Rotenboden ridge to Gornergrat cog railway (1h 20m).',
    ],
    waypoints: [
      { index: 0, name: 'Rotenboden Station', km: 0.0, altitudeM: 2815, slopePct: -4, legGainM: 0, legLossM: 0, water: 'none', refuge: null, terrain: 'Alpine ridge trail', note: 'Blue-white alpine marker begins south of tracks.' },
      { index: 1, name: 'Riffelsee Bench', km: 1.1, altitudeM: 2770, slopePct: -4, legGainM: 0, legLossM: 45, water: 'none', refuge: null, terrain: 'Tarn edge footpath', note: 'Stay high on southern contour toward Gorner.' },
      { index: 2, name: 'Gadmen Moraine Rim', km: 2.9, altitudeM: 2685, slopePct: -5, legGainM: 20, legLossM: 105, water: 'none', refuge: null, terrain: 'Loose lateral moraine', note: 'Fixed chains protect steep glacial steps.' },
      { index: 3, name: 'Gorner Glacier Entry', km: 4.4, altitudeM: 2540, slopePct: -10, legGainM: 0, legLossM: 145, water: 'stream', refuge: null, terrain: 'Debris-covered glacier margin', note: 'Attach micro-crampons or steel crampons.' },
      { index: 4, name: 'Plattje Rock Island', km: 6.1, altitudeM: 2710, slopePct: 10, legGainM: 170, legLossM: 0, water: 'none', refuge: null, terrain: 'Polished gneiss slabs', note: 'Follow blue-white stakes across rock ribs.' },
      { index: 5, name: 'Monte Rosa Hütte SAC', km: 7.4, altitudeM: 2883, slopePct: 13, legGainM: 173, legLossM: 0, water: 'refuge', refuge: 'Monte Rosa Hütte (2,883 m)', terrain: 'Crystalline timber-alu hut', note: 'Advance SAC reservation required.' },
      { index: 6, name: 'Untere Plattje Highpoint', km: 8.6, altitudeM: 3100, slopePct: 18, legGainM: 217, legLossM: 0, water: 'none', refuge: null, terrain: 'Granite lookout spur', note: 'Panoramic view of Lyskamm & Dufourspitze.' },
      { index: 7, name: 'Glacier Traverse Return', km: 10.4, altitudeM: 2630, slopePct: -26, legGainM: 0, legLossM: 470, water: 'stream', refuge: null, terrain: 'Staked ice corridor', note: 'Cross before afternoon melt swells glacial streams.' },
      { index: 8, name: 'Bettmer Slab Steps', km: 11.7, altitudeM: 2765, slopePct: 10, legGainM: 135, legLossM: 0, water: 'none', refuge: null, terrain: 'Ladder & chain ascent', note: 'Climb back onto north lateral moraine.' },
      { index: 9, name: 'Gorner Ridge Traverse', km: 12.9, altitudeM: 2890, slopePct: 10, legGainM: 125, legLossM: 0, water: 'none', refuge: null, terrain: 'Dry alpine turf & scree', note: 'Steady climb back to ridge crest.' },
      { index: 10, name: 'Riffelberg Upper Trail', km: 13.9, altitudeM: 2720, slopePct: -17, legGainM: 0, legLossM: 170, water: 'stream', refuge: null, terrain: 'Graded mountain track', note: 'Clear views of Matterhorn east face.' },
      { index: 11, name: 'Riffelberg Station', km: 14.8, altitudeM: 2582, slopePct: -15, legGainM: 0, legLossM: 138, water: 'refuge', refuge: null, terrain: 'Cog rail platform', note: 'End of traverse.' },
    ],
  },
  {
    slug: 'carros-foc-colomers',
    code: 'PYR-06',
    name: 'Circ de Colomers & Port de Ratera',
    massif: 'Aigüestortes · Val d’Aran',
    region: 'Lleida, Spain',
    utm: '31T 328910E 4721450N',
    sacGrade: 'T2',
    distanceKm: 13.2,
    elevationGainM: 690,
    elevationLossM: 690,
    maxSummitM: 2594,
    durationHours: 4.75,
    season: 'Spring-Autumn',
    exposure: 'Low; well-marked granite footpaths and timber footbridges',
    glacierGear: false,
    summary:
      'Accessible high-mountain lake circuit weaving past 14 glacial tarns between Refugio de Colomers and the Port de Ratera granite col.',
    topoNotes: [
      'Ideal acclimatization stage before attempting 3,000 m Pyrenean ridges.',
      'Frequent mountain streams; filter below grazing zones.',
    ],
    escapeRoutes: [
      'Direct GR-11 descent from Refugio Colomers to Banhs de Tredòs (1h 10m).',
    ],
    waypoints: [
      { index: 0, name: 'Banhs de Tredòs Parking', km: 0.0, altitudeM: 1920, slopePct: 7, legGainM: 0, legLossM: 0, water: 'stream', refuge: null, terrain: 'Pine forest trail', note: 'Follow yellow-white PR markers.' },
      { index: 1, name: 'Refugio de Colomers', km: 2.2, altitudeM: 2135, slopePct: 10, legGainM: 215, legLossM: 0, water: 'refuge', refuge: 'Colomers (2,135 m)', terrain: 'Granite dam embankment', note: 'Gateway to Europe’s densest glacial lake cirque.' },
      { index: 2, name: 'Estanh Mòrt', km: 3.5, altitudeM: 2225, slopePct: 7, legGainM: 90, legLossM: 0, water: 'stream', refuge: null, terrain: 'Timber boardwalk & slabs', note: 'Clear reflection of Gran Tuc de Colomers.' },
      { index: 3, name: 'Estanh Garguilhs de Jos', km: 4.8, altitudeM: 2345, slopePct: 9, legGainM: 120, legLossM: 0, water: 'stream', refuge: null, terrain: 'Cairned granite ledges', note: 'Quiet upper lakes basin.' },
      { index: 4, name: 'Estanh Obago', km: 6.0, altitudeM: 2236, slopePct: -9, legGainM: 0, legLossM: 109, water: 'stream', refuge: null, terrain: 'Shoreline footpath', note: 'Join GR-11 climbing east.' },
      { index: 5, name: 'Port de Ratera', km: 7.4, altitudeM: 2594, slopePct: 25, legGainM: 358, legLossM: 0, water: 'none', refuge: null, terrain: 'Granite switchbacks', note: 'High point overlooking Encantats twin spires.' },
      { index: 6, name: 'Estanh de Ratera', km: 8.6, altitudeM: 2390, slopePct: -17, legGainM: 0, legLossM: 204, water: 'stream', refuge: null, terrain: 'Graded boulder path', note: 'Optional spur to Refugio Amitges.' },
      { index: 7, name: 'Collada de Sendrosa Spur', km: 9.5, altitudeM: 2415, slopePct: 3, legGainM: 25, legLossM: 0, water: 'none', refuge: null, terrain: 'Alpine meadow bench', note: 'Wide horizon across Val d’Aran.' },
      { index: 8, name: 'Estanh Clòto', km: 10.6, altitudeM: 2205, slopePct: -19, legGainM: 0, legLossM: 210, water: 'stream', refuge: null, terrain: 'Rhododendron slope', note: 'Gentle descent along outlet creek.' },
      { index: 9, name: 'Estanh Long Dam', km: 11.4, altitudeM: 2145, slopePct: -8, legGainM: 0, legLossM: 60, water: 'stream', refuge: null, terrain: 'Granite causeway', note: 'Rejoin Colomers outflow trail.' },
      { index: 10, name: 'Pònt d’Aiguamòg', km: 12.3, altitudeM: 2010, slopePct: -15, legGainM: 0, legLossM: 135, water: 'stream', refuge: null, terrain: 'Forest footpath', note: 'Final stream crossing.' },
      { index: 11, name: 'Banhs de Tredòs Return', km: 13.2, altitudeM: 1920, slopePct: -10, legGainM: 0, legLossM: 90, water: 'stream', refuge: null, terrain: 'Gravel track', note: 'Circuit complete.' },
    ],
  },
];

export const topoRefugesData: TopoRefuge[] = [
  {
    id: 'renclusa',
    code: 'REF-2140',
    name: 'Refugio de La Renclusa',
    massif: 'Maladeta · Pyrenees',
    altitudeM: 2140,
    utm: '31T 306120E 4726190N',
    status: 'guarded',
    bedsOpen: 14,
    bedsTotal: 93,
    snowlineM: 2850,
    windKmh: 24,
    tempC: 7,
    water: 'Potable spring tap',
    radioChannel: 'VHF Ch. 07 (146.175)',
    lastUpdated: 'Today · 06:40 CEST',
    approachNote: '45 min from La Besurta (+240 m) on well-marked granite flagstones. Park shuttle operates 05:00–20:30.',
    bookingNote: 'FAM online reservation required for half-board. Early 04:30 mountaineer breakfast available for Aneto teams.',
  },
  {
    id: 'cabrones',
    code: 'REF-2034',
    name: 'Refugio Jou de los Cabrones',
    massif: 'Urrieles · Picos de Europa',
    altitudeM: 2034,
    utm: '30T 351480E 4785920N',
    status: 'guarded',
    bedsOpen: 4,
    bedsTotal: 20,
    snowlineM: 2350,
    windKmh: 38,
    tempC: 5,
    water: 'Low-flow karst spring (150 m N)',
    radioChannel: 'REMER Ch. 03 (146.300)',
    lastUpdated: 'Today · 07:15 CEST',
    approachNote: 'Most remote guarded hut in Picos: 5h 30m from Poncebos via Amuesa and Cuesta del Trave (cabled pitch).',
    bookingNote: 'Strictly 20 bunks; no walk-in guarantee in July–August. Cash only; no card terminal or cellular signal.',
  },
  {
    id: 'falier',
    code: 'REF-2074',
    name: 'Rifugio Onorio Falier',
    massif: 'Marmolada · Dolomites',
    altitudeM: 2074,
    utm: '32T 720640E 5144220N',
    status: 'guarded',
    bedsOpen: 19,
    bedsTotal: 48,
    snowlineM: 2920,
    windKmh: 18,
    tempC: 9,
    water: 'Spring fountain at terrace',
    radioChannel: 'CAI VHF 161.300',
    lastUpdated: 'Today · 06:10 CEST',
    approachNote: '1h 50m from Malga Ciapela along CAI 610 (+624 m). Clear pasture trail with no technical sections.',
    bookingNote: 'CAI members receive bunk discount. Bivacco Dal Bianco (600 m higher) stays open as emergency overflow.',
  },
  {
    id: 'dal-bianco',
    code: 'BIV-2702',
    name: 'Bivacco Marco Dal Bianco',
    massif: 'Marmolada · Dolomites',
    altitudeM: 2702,
    utm: '32T 718410E 5145360N',
    status: 'unmanned',
    bedsOpen: 6,
    bedsTotal: 6,
    snowlineM: 2880,
    windKmh: 52,
    tempC: 1,
    water: 'No water · melt snow only',
    radioChannel: 'CNSAS Relay 118',
    lastUpdated: 'Yesterday · 19:20 CEST',
    approachNote: 'Located directly at Passo Ombretta col (2,702 m). Exposed to katabatic gusts from Marmolada glacier.',
    bookingNote: 'Emergency / unguarded timber bivouac with wool blankets. No reservations; pack out all waste and seal door latch.',
  },
  {
    id: 'coronas',
    code: 'BIV-1970',
    name: 'Refugio de Pescadores (Vallibierna)',
    massif: 'Maladeta South · Pyrenees',
    altitudeM: 1970,
    utm: '31T 308290E 4717980N',
    status: 'unmanned',
    bedsOpen: 8,
    bedsTotal: 12,
    snowlineM: 2900,
    windKmh: 14,
    tempC: 11,
    water: 'River creek 40 m east (filter)',
    radioChannel: 'GREIM VHF Ch. 07',
    lastUpdated: 'Today · 08:00 CEST',
    approachNote: 'Accessible by 4x4 shuttle from Senarta or 2h 15m foot approach up Valle de Vallibierna.',
    bookingNote: 'Free open stone shelter with fireplace and wood platforms. First-come basis; bring warm sleeping pad.',
  },
  {
    id: 'monte-rosa',
    code: 'SAC-2883',
    name: 'Monte Rosa Hütte (Winter Annex)',
    massif: 'Pennine Alps · Valais',
    altitudeM: 2883,
    utm: '32T 408210E 5092480N',
    status: 'winter-room',
    bedsOpen: 10,
    bedsTotal: 12,
    snowlineM: 2680,
    windKmh: 46,
    tempC: -2,
    water: 'Snowmelt stove only',
    radioChannel: 'REGA 161.300 MHz',
    lastUpdated: 'Today · 05:50 CEST',
    approachNote: 'Glacier crossing from Rotenboden takes 3h 30m; crampons and rope team mandatory during winter-room period.',
    bookingNote: 'Winter room unlocked off-season with wood stove, blankets, and emergency radio. Log overnight fee via SAC portal.',
  },
];

export const topoGearItems: TopoGearItem[] = [
  // Shelter
  { id: 'tarp-dcf', name: 'Dyneema Pyramid Mid Tarp', category: 'Shelter', grams: 410, spec: '0.51 oz/yd² DCF · 1-person storm pitch', defaultPacked: true },
  { id: 'groundsheet', name: 'Polycro Groundsheet', category: 'Shelter', grams: 42, spec: '215 × 95 cm waterproof barrier', defaultPacked: true },
  { id: 'ti-stakes', name: 'Titanium V-Stakes (×8)', category: 'Shelter', grams: 88, spec: '16 cm alpine rocky soil pegs', defaultPacked: true },
  { id: 'bivy-bug', name: 'Breathable Wind Bivy', category: 'Shelter', grams: 195, spec: 'Pertex Shield splash & spindrift shell', defaultPacked: false },

  // Sleep
  { id: 'quilt-850', name: '850FP Down Quilt (-2°C)', category: 'Sleep', grams: 540, spec: 'Hydrophobic goose down · draft collar', defaultPacked: true },
  { id: 'pad-r45', name: 'Insulated Pad (R-4.5)', category: 'Sleep', grams: 370, spec: '183 cm · alpine rock thermal barrier', defaultPacked: true },
  { id: 'pillow-air', name: 'Ultralight Pillow', category: 'Sleep', grams: 48, spec: '20D TPU stretch knit', defaultPacked: false },

  // Clothing
  { id: 'shell-3l', name: '3-Layer Alpine Hardshell', category: 'Clothing', grams: 295, spec: '28,000 mm · helmet-compatible hood', defaultPacked: true },
  { id: 'down-hoody', name: '900FP Belay Down Jacket', category: 'Clothing', grams: 245, spec: 'Summit & bivouac thermal layer', defaultPacked: true },
  { id: 'merino-base', name: 'Merino 150 Thermal Top', category: 'Clothing', grams: 165, spec: 'Long sleeve sleep & ridge layer', defaultPacked: true },
  { id: 'wind-gloves', name: 'Softshell Ridge Gloves', category: 'Clothing', grams: 74, spec: 'Reinforced palm for granite & cables', defaultPacked: true },

  // Kitchen
  { id: 'ti-pot', name: 'Titanium 650 ml Pot', category: 'Kitchen', grams: 78, spec: 'Graduated ml markings + lid', defaultPacked: true },
  { id: 'micro-stove', name: 'Isobutane Micro-Burner', category: 'Kitchen', grams: 45, spec: '2,800 W · wind-baffled head', defaultPacked: true },
  { id: 'water-filter', name: 'Hollow-Fiber Squeeze Filter', category: 'Kitchen', grams: 65, spec: '0.1 micron · 1 L collapsible flask', defaultPacked: true },
  { id: 'ti-spoon', name: 'Long-Handle Ti Spoon', category: 'Kitchen', grams: 16, spec: '21 cm reach for freeze-dried pouches', defaultPacked: true },

  // Safety
  { id: 'headlamp', name: '450 lm Rechargeable Headlamp', category: 'Safety', grams: 72, spec: 'Red bivouac mode + lockout switch', defaultPacked: true },
  { id: 'first-aid', name: 'Alpine First Aid & Foil Bivy', category: 'Safety', grams: 185, spec: 'Elastic bandage, tape, emergency blanket', defaultPacked: true },
  { id: 'compass-map', name: 'Baseplate Compass + 1:25k Sheet', category: 'Safety', grams: 94, spec: 'Declination-adjusted · waterproof pouch', defaultPacked: true },
  { id: 'micro-crampons', name: 'Aluminium 10-Point Crampons', category: 'Safety', grams: 380, spec: 'Early-summer névé crossings', defaultPacked: false },
];

export const topoFieldDispatches: TopoFieldDispatch[] = [
  {
    id: 'dispatch-01',
    code: 'FN-2026-07',
    title: 'Glacier Recession & Bare Ice Timing on the Aneto North-East Approach',
    date: '14 July 2026',
    sector: 'Maladeta · Central Pyrenees',
    elevationBand: '2,900 – 3,350 m',
    category: 'Snow & Glacier',
    summary:
      'Field soundings confirm bare blue ice emerging three weeks earlier than the 10-year mean between Portillón Superior and Collado de Coronas.',
    body: [
      'Repeated thermal inversions in late June stripped the seasonal firn layer across the 3,050–3,220 m diagonal. Teams relying on lightweight trail microspikes have experienced uncontrolled slips on morning refreeze.',
      'Our survey team recommends steel 10- or 12-point crampons and a classic 55–65 cm mountaineering axe for all ascents through September, even when valley temperatures exceed 28°C. Crossing via Ibón del Salterillo avoids the most fractured moraine rim.',
    ],
    takeaway: 'Treat the Aneto glacier traverse as hard alpine ice after 06:00; verify snow-bridge thickness before unroping.',
  },
  {
    id: 'dispatch-02',
    code: 'FN-2026-06',
    title: 'Karst Hydrology: Carrying Strategy for Dry High Bowls in Picos de Europa',
    date: '28 June 2026',
    sector: 'Urrieles · Picos de Europa',
    elevationBand: '1,400 – 2,648 m',
    category: 'Hydrology',
    summary:
      'Because Carboniferous limestone drains vertically within minutes of snowmelt, routes above 1,600 m behave like high-altitude deserts.',
    body: [
      'Unlike granite ranges such as Aigüestortes or Maladeta where tarns appear every two kilometres, the Urrieles massif swallows meltwater through deep sinkholes (jous).',
      'On Canal de Dobresengos and Torrecerredo, plan for zero refill points over 1,900 vertical meters. Pair 2.5 L of bladder capacity with a 500 ml electrolyte soft-flask, and confirm spring yield at Refugio Cabrones before setting out.',
    ],
    takeaway: 'Never trust topographic stream lines in limestone karst during late summer without a hut guardian confirmation.',
  },
  {
    id: 'dispatch-03',
    code: 'FN-2026-05',
    title: 'High-Altitude Bivouac Ethics Above 2,200 Meters in National Parks',
    date: '11 June 2026',
    sector: 'Pyrenees & Dolomites',
    elevationBand: '2,200 m+',
    category: 'Bivouac Ethics',
    summary:
      'Pitching at dusk and striking camp at dawn preserves fragile alpine turf and keeps bivouacking legally distinct from prohibited wild camping.',
    body: [
      'In Ordesa y Monte Perdido, bivouacking is permitted exclusively above designated altitude thresholds (e.g., 2,100 m in Góriz sector) from one hour before sunset to one hour after sunrise.',
      'Select durable mineral surfaces — flat granite slabs or compacted gravel rather than cushion plants or lake margins. Keep kitchen gray-water 60 meters away from tarns and pack out all biodegradable scraps.',
    ],
    takeaway: 'Pitch after 20:00, strike before 07:30, pitch on stone, and leave zero stone rings behind.',
  },
  {
    id: 'dispatch-04',
    code: 'FN-2026-04',
    title: 'Dead-Zone VHF Relays & Precision UTM Reporting to Mountain Rescue',
    date: '24 May 2026',
    sector: 'All Alpine Sectors',
    elevationBand: 'All Elevations',
    category: 'Safety Protocol',
    summary:
      'In deep glacial cirques where cellular networks vanish, giving your exact UTM grid reference cuts helicopter search grids from kilometres to 10 meters.',
    body: [
      'Always record your datum (WGS84), grid zone (e.g., 31T), and 6-digit Easting/Northing before entering fog or technical terrain. Voice descriptions like "near the second lake" delay dispatch when multiple cirques share colloquial names.',
      'In Spain’s Pyrenees and Picos, emergency VHF repeater channel 07 (146.175 MHz) connects to refuge networks when 112 cellular service drops out.',
    ],
    takeaway: 'Report 5 items clearly: UTM coordinates, altitude, injury status, headcount, and local wind/visibility for rotorcraft.',
  },
];

export const sacScaleReference: Array<{ grade: SacGrade; title: string; terrain: string }> = [
  { grade: 'T2', title: 'Mountain Hiking', terrain: 'Continuous clear trail; occasional steep sections, low fall risk.' },
  { grade: 'T3', title: 'Demanding Mountain', terrain: 'Exposed passages, fixed cables or iron pegs, scree and talus.' },
  { grade: 'T4', title: 'Alpine Hiking', terrain: 'Pathless granite or glacial névé; surefootedness and alpine gear.' },
  { grade: 'T5', title: 'Demanding Alpine', terrain: 'Sustained II UIAA scrambling, severe exposure, route-finding crux.' },
];
