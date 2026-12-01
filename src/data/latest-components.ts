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
}

export const latestComponents: LatestComponent[] = [
  { slug: 'fade-carousel', version: '0.9.0', props: { size: 'sm' } },
  { slug: 'coverflow-carousel', version: '0.9.0', props: { size: 'sm' } },
  { slug: 'before-after-slider', version: '0.9.0' },
  { slug: 'polaroid-carousel', version: '0.9.0' },
  { slug: 'quote-slider', version: '0.9.0' },
  { slug: 'story-carousel', version: '0.9.0' },
  { slug: 'news-ticker', version: '0.9.0' },
  { slug: 'product-carousel', version: '0.9.0' },
  { slug: 'stacked-cards-slider', version: '0.9.0', props: { size: 'sm' } },
  { slug: 'timeline-carousel', version: '0.9.0' },
  { slug: 'dual-range-slider', version: '0.9.0' },
  { slug: 'satisfaction-slider', version: '0.9.0' },
  { slug: 'knob-slider', version: '0.9.0' },
  { slug: 'logo-carousel', version: '0.9.0' },
  { slug: 'combobox', version: '0.8.3', props: { id: 'new-combobox', label: 'Framework', placeholder: 'Search…', options: [{ value: 'astro', label: 'Astro' }, { value: 'next', label: 'Next.js' }, { value: 'nuxt', label: 'Nuxt' }, { value: 'svelte', label: 'SvelteKit' }] } },
  { slug: 'glass-checkbox', version: '0.8.3', props: { id: 'new-checkbox', label: 'Email updates', description: 'One short note per release.', checked: true } },
  { slug: 'date-input', version: '0.8.3', props: { id: 'new-date', label: 'Launch date', value: '2026-12-01' } },
  { slug: 'sortable-table', version: '0.8.3', props: { caption: 'Releases', columns: [{ key: 'v', label: 'Version' }, { key: 'n', label: 'Components', align: 'end' }], rows: [{ v: '0.9.0', n: 38 }, { v: '0.8.3', n: 4 }, { v: '0.8.2', n: 0 }] } },
];
