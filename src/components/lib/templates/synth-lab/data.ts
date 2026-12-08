// src/components/lib/templates/synth-lab/data.ts
// Authentic Eurorack hardware catalog, patch recipes, firmware releases, and route map for KLANGWERK.

export interface SynthRouteMap {
  home: string;
  modules: string;
  moduleDetail: string;
  patchLab: string;
  docs: string;
  workshop: string;
}

export const synthRoutes: SynthRouteMap = {
  home: '/',
  modules: '/modules',
  moduleDetail: '/modules/kw-01',
  patchLab: '/patch-lab',
  docs: '/docs',
  workshop: '/workshop',
};

export const synthBrand = {
  name: 'KLANGWERK',
  series: 'KW-SERIES IV',
  tagline: 'Precision Analog & Hybrid Eurorack Instruments',
  city: 'Berlin-Kreuzberg',
  address: 'Oranienstraße 184, Hinterhof II, 10999 Berlin',
  email: 'lab@klangwerk-berlin.de',
  phone: '+49 30 6120 9480',
  standard: 'DIN 41494 / 3U EURORACK',
  voltage: '±12V DC · 10-PIN IDC',
  founded: '2018',
} as const;

export type SynthModuleCategory = 'VCO' | 'VCF' | 'Envelope' | 'Sequencer' | 'Utility';

export interface SynthModule {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: SynthModuleCategory;
  hp: number;
  depthMm: number;
  powerPlus12: number;
  powerMinus12: number;
  powerPlus5: number;
  priceEur: number;
  inStock: boolean;
  revision: 'Rev A' | 'Rev B';
  panelFinish: string;
  inputImpedance: string;
  outputImpedance: string;
  jacks: string[];
  controls: string[];
  description: string;
  highlights: string[];
  compatibleWith: string[];
  faceplateVariant: 'vco' | 'vcf' | 'env' | 'seq' | 'fold' | 'res' | 'vca' | 'mult';
}

export const synthModules: SynthModule[] = [
  {
    id: 'kw-01',
    code: 'KW-01',
    name: 'Oszillator',
    subtitle: 'Through-Zero Analog Triangle-Core VCO',
    category: 'VCO',
    hp: 14,
    depthMm: 28,
    powerPlus12: 62,
    powerMinus12: 48,
    powerPlus5: 0,
    priceEur: 340,
    inStock: true,
    revision: 'Rev B',
    panelFinish: '2.0 mm bead-blasted 5052 anodized aluminum',
    inputImpedance: '100 kΩ (1V/Oct temperature-compensated)',
    outputImpedance: '1 kΩ (±5Vpp calibrated)',
    jacks: ['1V/OCT', 'TZ-FM IN', 'LIN FM', 'SYNC', 'FOLD CV', 'SINE OUT', 'SAW OUT', 'SQR OUT', 'SUB -1'],
    controls: ['COARSE', 'FINE', 'TZ-FM INDEX', 'WAVEFOLD', 'PULSE WIDTH'],
    description:
      'Discrete SSI2130 triangle-core oscillator engineered for stable 8-octave tracking, phase-coherent through-zero FM, and continuous soft-clipping harmonic folding.',
    highlights: [
      '0.01% thermal pitch drift across 8 octaves after 60-second warm-up',
      'True AC/DC switchable Through-Zero linear FM with bipolar attenuverter',
      'Simultaneous Sine, Saw, Variable Pulse, and -1/-2 Oct Sub outputs',
      'Hand-calibrated in Berlin on Keysight 6.5-digit bench references',
    ],
    compatibleWith: ['kw-02', 'kw-03', 'kw-04', 'kw-07'],
    faceplateVariant: 'vco',
  },
  {
    id: 'kw-02',
    code: 'KW-02',
    name: 'Kammfilter',
    subtitle: 'Dual State-Variable 12/24 dB Filter',
    category: 'VCF',
    hp: 12,
    depthMm: 24,
    powerPlus12: 45,
    powerMinus12: 42,
    powerPlus5: 0,
    priceEur: 290,
    inStock: true,
    revision: 'Rev B',
    panelFinish: '2.0 mm bead-blasted 5052 anodized aluminum',
    inputImpedance: '100 kΩ (dual summed audio inputs)',
    outputImpedance: '1 kΩ (LP / BP / HP parallel)',
    jacks: ['AUDIO 1', 'AUDIO 2', 'CUTOFF CV', 'RES CV', '1V/OCT', 'LP OUT', 'BP OUT', 'HP OUT'],
    controls: ['CUTOFF', 'RESONANCE', 'DRIVE', 'CV ATTEN', 'SLOPE 12/24'],
    description:
      'Zero-delay feedback state-variable filter with clean sine self-oscillation over 5 octaves and symmetrical JFET saturation on the input mixer.',
    highlights: [
      'Simultaneous Low-Pass, Band-Pass, and High-Pass buffered outputs',
      'Compensated resonance circuit preserves low-end punch at high Q',
      'Temperature-tracked 1V/Oct input doubles as a pure sine ping voice',
    ],
    compatibleWith: ['kw-01', 'kw-03', 'kw-07'],
    faceplateVariant: 'vcf',
  },
  {
    id: 'kw-03',
    code: 'KW-03',
    name: 'Hüllkurve',
    subtitle: 'Dual Looping Function & ADSR Generator',
    category: 'Envelope',
    hp: 10,
    depthMm: 22,
    powerPlus12: 38,
    powerMinus12: 24,
    powerPlus5: 0,
    priceEur: 220,
    inStock: true,
    revision: 'Rev B',
    panelFinish: '2.0 mm bead-blasted 5052 anodized aluminum',
    inputImpedance: '100 kΩ (1.5V Schmitt trigger gate)',
    outputImpedance: '1 kΩ (0–+8V / ±5V bipolar)',
    jacks: ['TRIG A', 'TRIG B', 'RISE CV', 'FALL CV', 'ENV A OUT', 'ENV B OUT', 'EOC GATE', 'INV OUT'],
    controls: ['ATTACK', 'DECAY', 'CURVE EXP/LIN', 'CYCLE SWITCH', 'RANGE MS/SEC'],
    description:
      'Two snappy 0.8 ms analog function generators with continuous logarithmic-to-exponential slope morphing, self-cycling LFO mode, and end-of-cycle trigger outputs.',
    highlights: [
      'Sub-millisecond 0.8 ms transient rise for percussive techno plucks',
      'Continuous curve response from logarithmic swell to snappy exponential',
      'End-of-Cycle (EOC) trigger output for self-generating Krell patches',
    ],
    compatibleWith: ['kw-01', 'kw-02', 'kw-06', 'kw-07'],
    faceplateVariant: 'env',
  },
  {
    id: 'kw-04',
    code: 'KW-04',
    name: 'Taktgeber',
    subtitle: '4-Channel Euclidean & 16-Step Sequencer',
    category: 'Sequencer',
    hp: 18,
    depthMm: 26,
    powerPlus12: 95,
    powerMinus12: 12,
    powerPlus5: 0,
    priceEur: 460,
    inStock: true,
    revision: 'Rev B',
    panelFinish: '2.0 mm bead-blasted 5052 anodized aluminum',
    inputImpedance: '100 kΩ (Clock / Reset 3.3V–10V)',
    outputImpedance: '470 Ω (16-bit DAC CV + 5V Gates)',
    jacks: ['CLK IN', 'RST IN', 'CLK OUT', 'GATE 1', 'GATE 2', 'CV A', 'CV B', 'ACCENT'],
    controls: ['TEMPO BPM', 'SWING %', 'STEP MATRIX', 'SCALE QUANT', 'RUN / STOP'],
    description:
      'Tactile 16-step hardware clock and dual 16-bit quantized CV sequencer with per-channel Euclidean rotation, micro-swing, and rock-solid ±0.05 ms jitter.',
    highlights: [
      'Dual calibrated 16-bit DAC pitch lanes with built-in scale quantizer',
      'Mechanical Kailh low-profile step keys with recessed LED lightpipes',
      'USB-C DFU firmware update port accessible without removing from skiff',
    ],
    compatibleWith: ['kw-01', 'kw-02', 'kw-03', 'kw-08'],
    faceplateVariant: 'seq',
  },
  {
    id: 'kw-05',
    code: 'KW-05',
    name: 'Wellenformer',
    subtitle: 'West-Coast Dual Wavefolder & Timbre Shaper',
    category: 'VCO',
    hp: 10,
    depthMm: 25,
    powerPlus12: 54,
    powerMinus12: 36,
    powerPlus5: 0,
    priceEur: 275,
    inStock: true,
    revision: 'Rev A',
    panelFinish: '2.0 mm bead-blasted 5052 anodized aluminum',
    inputImpedance: '100 kΩ (AC/DC selectable)',
    outputImpedance: '1 kΩ (±5Vpp)',
    jacks: ['SIG IN', 'FOLD CV', 'SYM CV', 'SUB IN', 'FOLD OUT', 'ODD OUT'],
    controls: ['FOLDS', 'SYMMETRY', 'TIMBRE DRIVE', 'STAGE 3/5'],
    description:
      'Five-stage diode-bridge wavefolder with bipolar symmetry offset and parallel odd-harmonic extraction for metallic FM textures and organic brass tones.',
    highlights: [
      'Matched transistor-array folding stages for zero DC thump under fast CV',
      'Switchable 3-stage gentle warmth or 5-stage aggressive overtone fold',
      'Dedicated odd-harmonic parallel tap for stereo widening patches',
    ],
    compatibleWith: ['kw-01', 'kw-03', 'kw-06'],
    faceplateVariant: 'fold',
  },
  {
    id: 'kw-06',
    code: 'KW-06',
    name: 'Resonator',
    subtitle: '3-Band Spectral Formant & Comb Bank',
    category: 'VCF',
    hp: 14,
    depthMm: 30,
    powerPlus12: 110,
    powerMinus12: 28,
    powerPlus5: 0,
    priceEur: 385,
    inStock: false,
    revision: 'Rev A',
    panelFinish: '2.0 mm bead-blasted 5052 anodized aluminum',
    inputImpedance: '100 kΩ (Audio + Exciter Ping)',
    outputImpedance: '1 kΩ (Stereo L/R)',
    jacks: ['AUDIO IN', 'PING IN', 'TUNE CV', 'DAMP CV', 'SPREAD CV', 'OUT L', 'OUT R'],
    controls: ['FREQUENCY', 'DECAY', 'BRIGHTNESS', 'HARMONIC RATIO', 'STEREO SPREAD'],
    description:
      'Hybrid analog-front-end physical-modeling bank combining three coupled resonant filters with a short-delay comb core for struck wood, glass, and dub chords.',
    highlights: [
      '24-bit / 96 kHz low-latency internal DSP engine with analog input limiter',
      'Dedicated exciter ping jack turns any trigger into acoustic percussion',
      'True stereo panning spread across odd and even modal bands',
    ],
    compatibleWith: ['kw-03', 'kw-04', 'kw-07'],
    faceplateVariant: 'res',
  },
  {
    id: 'kw-07',
    code: 'KW-07',
    name: 'Verstärker',
    subtitle: 'Quad Linear/Exp VCA & Cascading Mixer',
    category: 'Utility',
    hp: 8,
    depthMm: 20,
    powerPlus12: 30,
    powerMinus12: 28,
    powerPlus5: 0,
    priceEur: 175,
    inStock: true,
    revision: 'Rev B',
    panelFinish: '2.0 mm bead-blasted 5052 anodized aluminum',
    inputImpedance: '100 kΩ (DC-coupled)',
    outputImpedance: '1 kΩ (normalized sum bus)',
    jacks: ['IN 1–4', 'CV 1–4', 'OUT 1–4', 'SUM OUT'],
    controls: ['LEVEL 1–4', 'RESPONSE LIN/EXP', 'MASTER TRIM'],
    description:
      'Four ultra-low-noise THAT2180 VCAs normalized to a cascading studio mix bus, with individual response morphing from linear CV scaling to punchy exponential audio.',
    highlights: [
      '-104 dBu noise floor with zero CV bleed on fast envelope transients',
      'Smart jack normalization lets channels split into two 2:1 submixes',
      'Bi-color LED metering per channel shows positive/negative CV polarity',
    ],
    compatibleWith: ['kw-01', 'kw-02', 'kw-03', 'kw-06'],
    faceplateVariant: 'vca',
  },
  {
    id: 'kw-08',
    code: 'KW-08',
    name: 'Verteiler',
    subtitle: 'Buffered 1→4 Multiple & Precision Slew',
    category: 'Utility',
    hp: 6,
    depthMm: 18,
    powerPlus12: 22,
    powerMinus12: 18,
    powerPlus5: 0,
    priceEur: 130,
    inStock: true,
    revision: 'Rev B',
    panelFinish: '2.0 mm bead-blasted 5052 anodized aluminum',
    inputImpedance: '1 MΩ (zero-droop OPA2134 buffer)',
    outputImpedance: '100 Ω (pitch-accurate)',
    jacks: ['MULT IN', 'OUT 1', 'OUT 2', 'OUT 3', 'OUT 4', 'SLEW IN', 'SLEW OUT', '+5V REF'],
    controls: ['RISE SLEW', 'FALL SLEW', 'OFFSET BIAS'],
    description:
      'Compact 6 HP studio utility pairing a zero-droop 1-to-4 pitch multiple with an independent rise/fall portamento slew limiter and precision voltage reference.',
    highlights: [
      'Sub-millivolt pitch accuracy across four oscillators simultaneously',
      'Independent rise and fall slew pots for classic acid portamento glide',
      'Calibrated +5.000V precision reference output for field tuning',
    ],
    compatibleWith: ['kw-01', 'kw-04', 'kw-07'],
    faceplateVariant: 'mult',
  },
];

export type PatchSignalType = 'audio' | 'cv' | 'gate' | 'clock';

export interface SynthPatchCable {
  from: string;
  to: string;
  signal: PatchSignalType;
  label: string;
}

export interface SynthPatchRecipe {
  id: string;
  name: string;
  tag: string;
  bpm: number;
  summary: string;
  signalFlow: string[];
  knobs: Array<{ module: string; control: string; value: string }>;
  cables: SynthPatchCable[];
}

export const synthPatchRecipes: SynthPatchRecipe[] = [
  {
    id: 'berlin-dub-chord',
    name: 'Berlin Dub Chord',
    tag: 'TECHNO / SUB',
    bpm: 122,
    summary:
      'Sawtooth and sub-octave feed the 12 dB Band-Pass filter while a snappy exponential envelope pings cutoff and VCA simultaneously.',
    signalFlow: ['KW-04 CV A -> KW-01 1V/OCT', 'KW-01 SAW -> KW-02 IN', 'KW-03 ENV A -> KW-02 CUTOFF & KW-07 VCA'],
    knobs: [
      { module: 'KW-01', control: 'WAVEFOLD', value: '28%' },
      { module: 'KW-02', control: 'CUTOFF / RES', value: '620 Hz / 64%' },
      { module: 'KW-03', control: 'DECAY', value: '190 ms (EXP)' },
      { module: 'KW-07', control: 'SUM LEVEL', value: '-3 dB' },
    ],
    cables: [
      { from: 'kw04-cva', to: 'kw01-voct', signal: 'cv', label: '1V/Oct Pitch Sequence' },
      { from: 'kw04-g1', to: 'kw03-triga', signal: 'gate', label: 'Chord Trigger Gate' },
      { from: 'kw01-saw', to: 'kw02-in1', signal: 'audio', label: 'Sawtooth Carrier Audio' },
      { from: 'kw03-enva', to: 'kw02-cutcv', signal: 'cv', label: 'Filter Cutoff Pluck' },
      { from: 'kw02-bp', to: 'kw07-in1', signal: 'audio', label: 'Band-Pass Dub Output' },
      { from: 'kw03-envb', to: 'kw07-cv1', signal: 'cv', label: 'Amplitude Envelope' },
    ],
  },
  {
    id: 'acid-303-bassline',
    name: 'Self-Osc Acid Bass',
    tag: 'ACID / 24DB',
    bpm: 134,
    summary:
      'High-resonance 24 dB Low-Pass sweep driven by dual accent gates and subtle through-zero FM grit on accented 16th steps.',
    signalFlow: ['KW-04 CV A -> KW-01 1V/OCT', 'KW-04 ACCENT -> KW-02 RES CV', 'KW-01 SQR -> KW-02 LP -> KW-07 SUM'],
    knobs: [
      { module: 'KW-01', control: 'PULSE WIDTH', value: '42%' },
      { module: 'KW-02', control: 'CUTOFF / RES', value: '310 Hz / 86%' },
      { module: 'KW-03', control: 'DECAY', value: '140 ms (EXP)' },
      { module: 'KW-02', control: 'DRIVE', value: '+6 dB JFET' },
    ],
    cables: [
      { from: 'kw04-cva', to: 'kw01-voct', signal: 'cv', label: 'Acid Pitch Lane' },
      { from: 'kw04-g1', to: 'kw03-triga', signal: 'gate', label: '16th Gate Pulse' },
      { from: 'kw04-acc', to: 'kw02-rescv', signal: 'clock', label: 'Accent Resonance Spike' },
      { from: 'kw01-sqr', to: 'kw02-in1', signal: 'audio', label: 'Square Wave Audio' },
      { from: 'kw03-enva', to: 'kw02-cutcv', signal: 'cv', label: 'Squeltch Cutoff Env' },
      { from: 'kw02-lp', to: 'kw07-in1', signal: 'audio', label: '24 dB Low-Pass Out' },
    ],
  },
  {
    id: 'tzfm-bell-percussion',
    name: 'Through-Zero FM Bell',
    tag: 'WEST COAST / FM',
    bpm: 112,
    summary:
      'Self-oscillating Kammfilter modulates Oszillator through-zero FM input while a fast envelope scales index depth for metallic chimes.',
    signalFlow: ['KW-02 LP SINE -> KW-01 TZ-FM', 'KW-01 SINE -> KW-07 IN 1', 'KW-03 ENV A -> KW-07 CV 1'],
    knobs: [
      { module: 'KW-01', control: 'TZ-FM INDEX', value: '74% AC' },
      { module: 'KW-02', control: 'RESONANCE', value: '100% SELF-OSC' },
      { module: 'KW-03', control: 'ATTACK / FALL', value: '1 ms / 640 ms' },
      { module: 'KW-07', control: 'RESPONSE', value: 'EXPONENTIAL' },
    ],
    cables: [
      { from: 'kw04-cva', to: 'kw01-voct', signal: 'cv', label: 'Carrier Pitch CV' },
      { from: 'kw04-g2', to: 'kw03-triga', signal: 'gate', label: 'Bell Strike Trigger' },
      { from: 'kw02-lp', to: 'kw01-tzfm', signal: 'audio', label: 'Sine Modulator -> TZ-FM' },
      { from: 'kw01-sine', to: 'kw07-in1', signal: 'audio', label: 'FM Bell Audio Out' },
      { from: 'kw03-enva', to: 'kw07-cv1', signal: 'cv', label: 'Natural Decay Contour' },
    ],
  },
  {
    id: 'krell-generative',
    name: 'Self-Generating Krell',
    tag: 'GENERATIVE / EOC',
    bpm: 96,
    summary:
      'End-of-Cycle trigger from Hüllkurve clocks Taktgeber asynchronously, varying pitch, filter timbre, and envelope fall time on every note.',
    signalFlow: ['KW-03 EOC -> KW-04 CLK IN', 'KW-04 CV A -> KW-01 & KW-03 FALL', 'KW-01 SAW -> KW-02 -> KW-07'],
    knobs: [
      { module: 'KW-03', control: 'CYCLE', value: 'LOOP ON' },
      { module: 'KW-04', control: 'CLOCK MODE', value: 'EXT EOC' },
      { module: 'KW-02', control: 'CUTOFF / RES', value: '1.1 kHz / 48%' },
      { module: 'KW-01', control: 'WAVEFOLD', value: '55%' },
    ],
    cables: [
      { from: 'kw03-eoc', to: 'kw04-clkin', signal: 'clock', label: 'End-of-Cycle Clock Loop' },
      { from: 'kw04-cva', to: 'kw01-voct', signal: 'cv', label: 'Quantized Pitch Note' },
      { from: 'kw04-acc', to: 'kw03-fallcv', signal: 'cv', label: 'Dynamic Decay Modulation' },
      { from: 'kw01-saw', to: 'kw02-in1', signal: 'audio', label: 'Harmonic Core Audio' },
      { from: 'kw02-bp', to: 'kw07-in1', signal: 'audio', label: 'Formant Filtered Signal' },
      { from: 'kw03-enva', to: 'kw07-cv1', signal: 'cv', label: 'Amplitude Gate Envelope' },
    ],
  },
];

export interface SynthFirmwareRelease {
  version: string;
  module: string;
  date: string;
  revision: 'Rev A' | 'Rev B';
  status: 'STABLE' | 'RECOMMENDED' | 'MAINTENANCE';
  sizeKb: number;
  sha256: string;
  summary: string;
  changes: string[];
  dfuSteps: string[];
}

export const synthFirmwareReleases: SynthFirmwareRelease[] = [
  {
    version: 'v2.4.1',
    module: 'KW-04 TAKTGEBER',
    date: '2026-03-14',
    revision: 'Rev B',
    status: 'RECOMMENDED',
    sizeKb: 148,
    sha256: '8f4b2e91c7a604d3e119b5f2d80c44a7e39f10b6d28e5c4a91f7b3e02d84a61c',
    summary: 'Eliminates 1-sample DIN-sync phase offset on external clock reset and adds micro-swing quantization.',
    changes: [
      'Tightened external clock PLL lock time from 3 pulses to 1 pulse under ±15% tempo jitter.',
      'Added per-track Euclidean offset rotation via SHIFT + encoder turn.',
      'Fixed rare LED dim artifact on step 16 when switching patterns mid-bar.',
    ],
    dfuSteps: [
      'Power off the Eurorack skiff and connect a shielded USB-C cable to the rear DFU header on KW-04.',
      'Hold STEP 1 + RUN while powering on until LED 1 blinks steady International Orange.',
      'Run: dfu-util -a 0 -s 0x08000000:leave -D kw04_revb_v2.4.1.bin',
      'Verify checksum match and power-cycle the chassis to boot v2.4.1.',
    ],
  },
  {
    version: 'v2.4.0',
    module: 'KW-06 RESONATOR',
    date: '2026-01-28',
    revision: 'Rev A',
    status: 'STABLE',
    sizeKb: 212,
    sha256: '4a9c71d0e5f82b3610a4d9c3f7e28b5169c0d4e2a8f713b5c90e42d6a1b8f305',
    summary: 'Introduces 96 kHz oversampled comb damping filter and bipolar stereo spread CV attenuation.',
    changes: [
      'Upgraded modal resonator damping kernel to 32-bit floating-point state-variable topology.',
      'Reduced self-noise floor by 4.2 dB when input gain is set above +9 dB.',
      'Added calibration routine for 1V/Oct comb tracking across 4 octaves.',
    ],
    dfuSteps: [
      'Disconnect audio cables and attach USB-C cable directly to KW-06 service port.',
      'Press and hold PING button for 3 seconds until status LED flashes green/orange.',
      'Run: dfu-util -a 0 -s 0x08000000:leave -D kw06_reva_v2.4.0.bin',
      'Confirm LED returns to solid green, then run 1V/Oct trim calibration.',
    ],
  },
  {
    version: 'v2.3.2',
    module: 'KW-04 TAKTGEBER',
    date: '2025-11-09',
    revision: 'Rev A',
    status: 'MAINTENANCE',
    sizeKb: 142,
    sha256: 'd2e790a4b1f638c5e92a47d10b8f36c451e9a0d7f2c8b436e10a5d9f7c3b82e1',
    summary: 'Backports DAC auto-calibration lookup table and gate pulse-width selector for Rev A boards.',
    changes: [
      'Backported 16-bit DAC temperature compensation curve for early Rev A silicon.',
      'Added selectable 2 ms / 5 ms / 10 ms trigger pulse length in setup menu.',
    ],
    dfuSteps: [
      'Connect USB-C cable to KW-04 Rev A board with rack power switched OFF.',
      'Hold STEP 1 + STEP 16 and power on skiff to enter STM32 DFU bootloader.',
      'Run: dfu-util -a 0 -s 0x08000000:leave -D kw04_reva_v2.3.2.bin',
    ],
  },
  {
    version: 'v2.2.0',
    module: 'KW-04 TAKTGEBER',
    date: '2025-08-19',
    revision: 'Rev B',
    status: 'STABLE',
    sizeKb: 138,
    sha256: 'b71f4e83c2a905d6f18e43b7a2c905d1e6f83b4a7c2910d5e8f3a6b4c1d90e72',
    summary: 'Adds 8 user-storable microtonal / harmonic minor quantizer scales and pattern chaining.',
    changes: [
      'Implemented chain playback across banks A–D up to 64 steps seamless.',
      'Added visual LED playhead brightness dimmer for dark live club booths.',
    ],
    dfuSteps: [
      'Attach USB-C to KW-04 rear header and hold STEP 1 + RUN on power-up.',
      'Flash binary via dfu-util and wait 5 seconds for internal EEPROM migration.',
    ],
  },
  {
    version: 'v2.1.4',
    module: 'KW-06 RESONATOR',
    date: '2025-05-03',
    revision: 'Rev A',
    status: 'MAINTENANCE',
    sizeKb: 196,
    sha256: '6c3e9a15d8f247b0e19c53a8d6f402b7e91c48a3d5f706b2e8c14a9d3f507b6e',
    summary: 'Stabilizes ping exciter transient threshold when triggered by 3.3V digital clocks.',
    changes: [
      'Lowered exciter trigger comparator threshold from 4.1V to 2.2V for wider Eurorack compatibility.',
      'Corrected stereo spread center detent deadzone.',
    ],
    dfuSteps: [
      'Connect USB-C cable to KW-06 service port and hold PING for 3 seconds.',
      'Flash kw06_reva_v2.1.4.bin with dfu-util and verify CRC OK LED blink.',
    ],
  },
];

export const synthWorkshopServices = [
  {
    code: 'SRV-01',
    title: 'Precision 1V/Oct Bench Calibration',
    duration: '45 min · Same-day',
    price: '€45',
    description:
      'Full 8-octave tracking alignment, through-zero symmetry trim, and power-rail ripple diagnostics on Keysight 34465A lab instruments.',
  },
  {
    code: 'SRV-02',
    title: 'Custom Anodized Faceplate Milling',
    duration: '5–7 business days',
    price: 'From €95',
    description:
      'CNC-milled 2.0 mm 5052 aluminum panels in natural silver or matte carbon black with laser-etched DIN typography for bespoke studio rigs.',
  },
  {
    code: 'SRV-03',
    title: 'Skiff Power & Busbar Commissioning',
    duration: '2 hours',
    price: '€120',
    description:
      'Low-noise linear power supply installation, star-ground verification, and thermal load testing up to 2000 mA per rail.',
  },
] as const;

export function getSynthNav(routes: SynthRouteMap = synthRoutes) {
  return [
    { label: 'Overview', href: routes.home },
    { label: 'Modules', href: routes.modules },
    { label: 'Patch Lab', href: routes.patchLab },
    { label: 'Docs & FW', href: routes.docs },
    { label: 'Workshop', href: routes.workshop },
  ];
}
