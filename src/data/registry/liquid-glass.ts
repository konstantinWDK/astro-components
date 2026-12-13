// src/data/registry/liquid-glass.ts
// Liquid glass: components built on one shared engine (glass-core.ts) and one
// surface stylesheet (liquid-glass.css). Code is loaded from the real files.
import type { ComponentDoc } from './types';
import { source } from './sources';

const ENGINE = 'glass-core.ts and liquid-glass.css';

const manual = (file: string) =>
  `1. No npm dependencies — vanilla TypeScript + CSS.
2. Copy the shared engine (${ENGINE}) from the "Liquid Glass" page into src/components/liquid-glass/.
3. Copy ${file} next to them.
4. Refraction renders in Chromium; Firefox and Safari show a frosted fallback automatically.`;

export const liquidGlass: ComponentDoc[] = [
  {
    slug: 'liquid-glass',
    name: 'Liquid Glass',
    description: 'Base liquid glass surface: the backdrop bends at the rim like a thick lens, with a colour fringe, light rim and gel-like motion.',
    category: 'liquid-glass',
    tags: ['glass', 'liquid', 'refraction', 'foundation', 'svg-filter'],
    featured: true,
    code: `${source('liquid-glass/LiquidGlass.astro')}

// ─────────────────────────────────────────────────────────────
// glass-core.ts
// ─────────────────────────────────────────────────────────────
${source('liquid-glass/glass-core.ts')}

/* ─────────────────────────────────────────────────────────────
   liquid-glass.css
   ───────────────────────────────────────────────────────────── */
${source('liquid-glass/liquid-glass.css')}`,
    usage: `---
import { LiquidGlass } from 'astro-component-kit/liquid-glass';
---

<!-- A static panel -->
<LiquidGlass variant="clear" size="lg">
  <h3>Bends what is behind it</h3>
</LiquidGlass>

<!-- Swells under the pointer and stretches like gel when dragged -->
<LiquidGlass variant="tinted" radius="full" interactive pull refraction={60}>
  Drag me
</LiquidGlass>

<!-- Any element can become glass: add the class and data-lg -->
<div class="lg-glass lg-glass--frost" data-lg data-lg-motion="swell light">…</div>`,
    installation: {
      manual: `1. No npm dependencies — vanilla TypeScript + CSS.
2. Copy LiquidGlass.astro, glass-core.ts and liquid-glass.css (all shown below) into src/components/liquid-glass/.
3. Refraction renders in Chromium; Firefox and Safari show a frosted fallback automatically.`,
    },
  },
  {
    slug: 'liquid-glass-button',
    name: 'Liquid Glass Button',
    description: 'Glass button that swells under the pointer, bulges on press and stretches like gel when dragged.',
    category: 'liquid-glass',
    tags: ['button', 'glass', 'liquid', 'spring', 'link'],
    featured: true,
    code: source('liquid-glass/LiquidGlassButton.astro'),
    usage: `---
import { LiquidGlassButton } from 'astro-component-kit/liquid-glass';
---

<LiquidGlassButton>Get started</LiquidGlassButton>
<LiquidGlassButton variant="tinted" size="lg">Upgrade</LiquidGlassButton>
<LiquidGlassButton variant="frost" href="/docs">
  Read the docs
  <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
</LiquidGlassButton>
<LiquidGlassButton loading>Saving</LiquidGlassButton>
<LiquidGlassButton disabled>Unavailable</LiquidGlassButton>`,
    installation: { manual: manual('LiquidGlassButton.astro') },
  },
  {
    slug: 'liquid-glass-card',
    name: 'Liquid Glass Card',
    description: 'Glass panel whose backdrop bends at the rim like a thick lens, with drifting demo orbs and a pointer highlight.',
    category: 'liquid-glass',
    tags: ['card', 'glass', 'liquid', 'refraction'],
    featured: true,
    code: source('liquid-glass/LiquidGlassCard.astro'),
    usage: `---
import { LiquidGlassCard } from 'astro-component-kit/liquid-glass';
---

<LiquidGlassCard title="Liquid glass" />
<LiquidGlassCard variant="primary" size="lg" refraction={80} title="Tinted" />

<!-- Over your own image: drop the demo orbs -->
<LiquidGlassCard backdrop={false} variant="accent" title="Frosted">
  <p>Any content goes here.</p>
</LiquidGlassCard>`,
    installation: { manual: manual('LiquidGlassCard.astro') },
  },
  {
    slug: 'liquid-glass-badge',
    name: 'Liquid Glass Badge',
    description: 'One-word glass pill with a band of light flowing through the glass and the label.',
    category: 'liquid-glass',
    tags: ['badge', 'glass', 'liquid', 'status', 'shimmer'],
    featured: true,
    code: source('liquid-glass/LiquidGlassBadge.astro'),
    usage: `---
import { LiquidGlassBadge } from 'astro-component-kit/liquid-glass';
---

<LiquidGlassBadge>New</LiquidGlassBadge>
<LiquidGlassBadge variant="tinted" size="lg">Pro</LiquidGlassBadge>
<LiquidGlassBadge variant="frost" dot tone="success" role="status">Online</LiquidGlassBadge>
<LiquidGlassBadge size="sm" flow={false}>Beta</LiquidGlassBadge>`,
    installation: { manual: manual('LiquidGlassBadge.astro') },
  },
  {
    slug: 'liquid-glass-tabs',
    name: 'Liquid Glass Tabs',
    description: 'Accessible tabs whose selection is a glass lens that glides on a spring and bends the labels it crosses.',
    category: 'liquid-glass',
    tags: ['tabs', 'segmented', 'glass', 'liquid', 'keyboard'],
    featured: true,
    code: source('liquid-glass/LiquidGlassTabs.astro'),
    usage: `---
import { LiquidGlassTabs } from 'astro-component-kit/liquid-glass';

const tabs = [
  { label: 'Overview', content: 'A quick look at this week.' },
  { label: 'Activity' },
  { label: 'Settings', disabled: true },
];
---

<LiquidGlassTabs tabs={tabs} label="Project">
  <div slot="panel-1">Rich HTML for the second tab.</div>
</LiquidGlassTabs>

<!-- Bare segmented control -->
<LiquidGlassTabs panels={false} size="sm" label="Range" tabs={[{ label: 'Day' }, { label: 'Week' }, { label: 'Month' }]} />

<script>
  document.addEventListener('liquid-tabs:change', (e) => console.log((e as CustomEvent).detail.index));
</script>`,
    installation: { manual: manual('LiquidGlassTabs.astro') },
  },
  {
    slug: 'liquid-glass-switch',
    name: 'Liquid Glass Switch',
    description: 'Native switch whose knob swells into a clear glass lens as it crosses the track.',
    category: 'liquid-glass',
    tags: ['switch', 'toggle', 'glass', 'liquid', 'form'],
    featured: true,
    code: source('liquid-glass/LiquidGlassSwitch.astro'),
    usage: `---
import { LiquidGlassSwitch } from 'astro-component-kit/liquid-glass';
---

<LiquidGlassSwitch label="Wi-Fi" name="wifi" checked />
<LiquidGlassSwitch label="Dark mode" variant="primary" size="lg" />
<LiquidGlassSwitch label="Airplane mode" variant="neutral" size="sm" disabled />`,
    installation: { manual: manual('LiquidGlassSwitch.astro') },
  },
  {
    slug: 'liquid-glass-checkbox',
    name: 'Liquid Glass Checkbox',
    description: 'Native checkbox under a cap of clear glass that magnifies the tick and bounces on change.',
    category: 'liquid-glass',
    tags: ['checkbox', 'glass', 'liquid', 'form', 'indeterminate'],
    featured: true,
    code: source('liquid-glass/LiquidGlassCheckbox.astro'),
    usage: `---
import { LiquidGlassCheckbox } from 'astro-component-kit/liquid-glass';
---

<LiquidGlassCheckbox label="Remember me" name="remember" checked />
<LiquidGlassCheckbox label="Email updates" description="One message a month, no spam." variant="success" />
<LiquidGlassCheckbox label="Select all" indeterminate size="lg" />`,
    installation: { manual: manual('LiquidGlassCheckbox.astro') },
  },
  {
    slug: 'liquid-orb',
    name: 'Liquid Orb',
    description: 'Glossy shape-shifting orb whose silhouette morphs like a drop of liquid. Decorative, pure CSS.',
    category: 'liquid-glass',
    tags: ['orb', 'liquid', 'decorative', 'hero'],
    featured: true,
    code: source('liquid-glass/LiquidOrb.astro'),
    usage: `---
import { LiquidOrb } from 'astro-component-kit/liquid-glass';
---

<LiquidOrb size="md" variant="primary" />`,
  },
  {
    slug: 'liquid-progress',
    name: 'Liquid Progress',
    description: 'Linear progress bar whose leading edge is a rippling liquid front. Pure CSS.',
    category: 'liquid-glass',
    tags: ['progress', 'liquid', 'bar', 'css'],
    featured: true,
    code: source('liquid-glass/LiquidProgress.astro'),
    usage: `---
import { LiquidProgress } from 'astro-component-kit/liquid-glass';
---

<LiquidProgress value={62} label="Upload" showValue />`,
  },
  {
    slug: 'liquid-glass-lens',
    name: 'Liquid Glass Lens',
    description: 'A block of liquid glass you drag over a picture: it magnifies the middle, bends the edges and splits colour at the rim. WebGL, so it refracts the same in every browser.',
    category: 'liquid-glass',
    tags: ['glass', 'lens', 'refraction', 'webgl', 'image', 'draggable'],
    featured: true,
    code: `${source('liquid-glass/LiquidGlassLens.astro')}

// ─────────────────────────────────────────────────────────────
// lens-core.ts (uses Spring/animate from glass-core.ts)
// ─────────────────────────────────────────────────────────────
${source('liquid-glass/lens-core.ts')}`,
    usage: `---
import { LiquidGlassLens } from 'astro-component-kit/liquid-glass';
---

<LiquidGlassLens
  src="/images/theater.webp"
  alt="An opera house lit by a single spotlight"
  heading="Depth"
  caption="Gold balconies, bent through glass."
  refraction={80}
  dispersion={50}
/>

<!-- Frosted, vertical title, a wider frame -->
<LiquidGlassLens src="/images/stage.webp" alt="A concert stage in purple light"
  variant="frost" direction="vertical" heading="Night" aspect="16 / 9" size="sm" />

<!-- Drive it from code -->
<script>
  import { getLens } from 'astro-component-kit/liquid-glass';
  const lens = getLens(document.querySelector('[data-lg-lens]'));
  lens?.set({ refraction: 100, radius: 60 });
</script>`,
    installation: {
      manual: `1. No npm dependencies — vanilla TypeScript + WebGL.
2. Copy LiquidGlassLens.astro and lens-core.ts (shown below) into src/components/liquid-glass/, next to glass-core.ts (it reuses its springs).
3. Use images from your own site, or images served with CORS headers, so WebGL can read them.`,
    },
  },
];
