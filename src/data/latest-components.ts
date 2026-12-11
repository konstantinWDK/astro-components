// src/data/latest-components.ts
// Curated dark-mode components highlighted in the home page carousel,
// mixed across multiple releases for visual variety and consistent contrast.
export interface LatestComponent {
  /** Registry slug (also the /docs/<slug> page). */
  slug: string;
  /** Release that introduced it. */
  version: string;
  /** Props for the live preview. */
  props?: Record<string, any>;
  /** Optional default slot text for components that render children (e.g. buttons). */
  slotText?: string;
  /** Optional zoom factor for wider components (default 0.72). */
  scale?: number;
  /** Optional vertical alignment inside the preview window (default center). */
  alignTop?: boolean;
  /** Keep intrinsic width instead of stretching to 100% (ideal for buttons, orbs, knobs, rings). */
  fitContent?: boolean;
}

export const latestComponents: LatestComponent[] = [
  { slug: 'holo-card', version: '0.10.0', scale: 0.78 },
  { slug: 'knob-slider', version: '0.9.0', scale: 0.95, fitContent: true },
  { slug: 'music-player-mini', version: '0.7.1', scale: 0.76 },
  { slug: 'radar-chart', version: '0.4.0', scale: 0.56, alignTop: true },
  { slug: 'aurora-border-card', version: '0.10.0', scale: 0.78 },
  { slug: 'code-snippet', version: '0.9.2', scale: 0.62, alignTop: true },
  { slug: 'fireworks-button', version: '0.10.0', scale: 1.05, fitContent: true, slotText: 'Launch release' },
  { slug: 'gradient-value-slider', version: '0.9.0', scale: 0.82 },
  { slug: 'github-repo-card', version: '0.7.1', scale: 0.74 },
  { slug: 'liquid-orb', version: '0.10.0', scale: 0.95, fitContent: true },
  { slug: 'gauge-chart', version: '0.4.0', scale: 0.58, alignTop: true },
  { slug: 'button-group', version: '0.9.2', scale: 0.86, fitContent: true },
  { slug: 'liquid-glass-card', version: '0.10.0', scale: 0.76 },
  { slug: 'cyber-feature-card', version: '0.7.1', scale: 0.68 },
  { slug: 'segmented-ring-progress', version: '0.10.0', scale: 1.0, fitContent: true },
  { slug: 'dual-range-slider', version: '0.9.0', scale: 0.82 },
  { slug: 'rain-glass-card', version: '0.10.0', scale: 0.76 },
  { slug: 'heatmap-chart', version: '0.4.0', scale: 0.56, alignTop: true },
];
