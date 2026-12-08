// src/data/latest-components.ts
// Components highlighted in the "New components" carousel on the home page,
// newest release first. Add the next release's picks at the top.
export interface LatestComponent {
  /** Registry slug (also the /docs/<slug> page). */
  slug: string;
  /** Release that introduced it. */
  version: string;
  /** Props for the live preview. */
  props?: Record<string, any>;
  /** Optional zoom factor for wider template/app components (default 0.72). */
  scale?: number;
  /** Optional vertical alignment inside the preview window (default center). */
  alignTop?: boolean;
}

export const latestComponents: LatestComponent[] = [
  // v0.10.2 — Signature interactive components from the 5 new templates
  { slug: 'synth-sequencer', version: '0.10.2', scale: 0.36, alignTop: true },
  { slug: 'type-glyph-inspector', version: '0.10.2', scale: 0.36, alignTop: true },
  { slug: 'vinyl-turntable-preview', version: '0.10.2', scale: 0.36, alignTop: true },
  { slug: 'topo-elevation-profile', version: '0.10.2', scale: 0.36, alignTop: true },
  { slug: 'roast-brew-timer', version: '0.10.2', scale: 0.36, alignTop: true },

  // v0.10.0 — Menus category & zero-dependency visual effects
  { slug: 'rain-glass-card', version: '0.10.0' },
  { slug: 'liquid-glass-card', version: '0.10.0' },
  { slug: 'holo-card', version: '0.10.0' },
  { slug: 'aurora-border-card', version: '0.10.0' },
  { slug: 'jelly-button', version: '0.10.0' },
  { slug: 'fireworks-button', version: '0.10.0' },
  { slug: 'liquid-orb', version: '0.10.0' },
  { slug: 'liquid-progress', version: '0.10.0' },
  { slug: 'segmented-ring-progress', version: '0.10.0' },
  { slug: 'thermal-text', version: '0.10.0' },
  { slug: 'ink-text', version: '0.10.0' },
  { slug: 'tide-loader', version: '0.10.0' },
  { slug: 'mega-menu-columns', version: '0.10.0', scale: 0.55, alignTop: true },
];
