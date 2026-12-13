// src/components/docs/liquid-glass-previews.ts
// Preview stages for the liquid-glass category. Glass only shows its bend over
// something with detail, so every demo sits on an animated canvas backdrop
// (liquid-stage.ts) and several items can share one stage (e.g. a row of buttons).
//   aurora → drifting colour blobs under a square grid
//   lines  → drifting colour blobs under diagonal stripes

export interface LiquidItem {
  props?: Record<string, any>;
  /** Default-slot text (button labels, badge words). */
  text?: string;
}

export interface LiquidExample {
  label: string;
  items: LiquidItem[];
  backdrop?: 'aurora' | 'lines' | 'none';
  /** Stack items vertically instead of a wrapping row. */
  column?: boolean;
  maxWidth?: string;
}

export const liquidPreview: Record<string, LiquidExample[]> = {
  'liquid-glass': [
    {
      label: 'Clear · interactive (hover, press, drag)',
      // Diagonal stripes, not the square grid: a grid line running parallel to a long
      // flat edge gets smeared along the rim into a solid bar.
      backdrop: 'lines',
      items: [{ props: { variant: 'clear', size: 'lg', interactive: true, pull: true, refraction: 40 }, text: 'Liquid glass bends the scene behind it' }],
    },
    {
      label: 'Tinted · frost · pill',
      backdrop: 'lines',
      items: [
        { props: { variant: 'tinted', radius: 'full', interactive: true }, text: 'Tinted' },
        { props: { variant: 'frost', radius: 'full', interactive: true }, text: 'Frost' },
        { props: { variant: 'clear', radius: 'full', interactive: true, refraction: 90 }, text: 'Strong bend' },
      ],
    },
  ],
  'liquid-glass-button': [
    {
      label: 'Variants · drag a button to stretch it',
      backdrop: 'aurora',
      items: [
        { props: { variant: 'clear' }, text: 'Clear' },
        { props: { variant: 'tinted' }, text: 'Tinted' },
        { props: { variant: 'frost' }, text: 'Frost' },
      ],
    },
    {
      label: 'Sizes · states',
      backdrop: 'lines',
      items: [
        { props: { size: 'sm' }, text: 'Small' },
        { props: { size: 'md', variant: 'tinted' }, text: 'Medium' },
        { props: { size: 'lg' }, text: 'Large' },
        { props: { size: 'xl', variant: 'frost' }, text: 'Extra large' },
        { props: { loading: true }, text: 'Saving' },
        { props: { disabled: true }, text: 'Disabled' },
      ],
    },
  ],
  'liquid-glass-card': [
    { label: 'Neutral (clear) · built-in orbs', backdrop: 'none', items: [{ props: {} }] },
    {
      label: 'Over your own backdrop · no orbs · tinted',
      backdrop: 'lines',
      items: [{ props: { backdrop: false, variant: 'primary', size: 'lg', title: 'Tonight on the lake stage', subtitle: 'Doors at 19:00 — the light show starts at sunset.' } }],
      maxWidth: '460px',
    },
    {
      label: 'Frosted · strong bend',
      backdrop: 'lines',
      items: [{ props: { backdrop: false, variant: 'accent', refraction: 90, title: 'Frosted', subtitle: 'Milky glass for long text over busy backgrounds.' } }],
      maxWidth: '460px',
    },
  ],
  'liquid-glass-badge': [
    {
      label: 'Variants',
      backdrop: 'aurora',
      items: [
        { props: { variant: 'clear' }, text: 'New' },
        { props: { variant: 'tinted' }, text: 'Pro' },
        { props: { variant: 'frost', dot: true, tone: 'success' }, text: 'Online' },
      ],
    },
    {
      label: 'Sizes · tones',
      backdrop: 'lines',
      items: [
        { props: { size: 'sm' }, text: 'Beta' },
        { props: { size: 'md', dot: true, tone: 'warning' }, text: 'Pending' },
        { props: { size: 'lg', dot: true, tone: 'danger', variant: 'frost' }, text: 'Live' },
        { props: { size: 'md', flow: false }, text: 'Static' },
      ],
    },
  ],
  'liquid-glass-tabs': [
    { label: 'Tabs with panels · use ← → keys', backdrop: 'lines', items: [{ props: { label: 'Project' } }], maxWidth: '560px' },
    {
      label: 'Segmented control · sizes',
      backdrop: 'lines',
      column: true,
      items: [
        { props: { panels: false, size: 'sm', label: 'Range', tabs: [{ label: 'Day' }, { label: 'Week' }, { label: 'Month' }, { label: 'Year' }] } },
        { props: { panels: false, variant: 'clear', label: 'View', defaultIndex: 1, tabs: [{ label: 'List' }, { label: 'Board' }, { label: 'Timeline' }] } },
        { props: { panels: false, size: 'lg', variant: 'tinted', label: 'Plan', tabs: [{ label: 'Free' }, { label: 'Team' }, { label: 'Enterprise', disabled: true }] } },
      ],
    },
  ],
  'liquid-glass-switch': [
    {
      label: 'Variants · press and hold the knob',
      backdrop: 'aurora',
      column: true,
      items: [
        { props: { label: 'Wi-Fi', checked: true } },
        { props: { label: 'Dark mode', variant: 'primary' } },
        { props: { label: 'Silent', variant: 'neutral', checked: true } },
      ],
    },
    {
      label: 'Sizes · disabled',
      backdrop: 'lines',
      items: [
        { props: { label: 'Small', size: 'sm', checked: true } },
        { props: { label: 'Large', size: 'lg', variant: 'primary', checked: true } },
        { props: { label: 'Disabled', disabled: true } },
      ],
    },
  ],
  'liquid-glass-checkbox': [
    {
      label: 'Variants',
      backdrop: 'aurora',
      column: true,
      items: [
        { props: { label: 'Remember me', checked: true } },
        { props: { label: 'Email updates', description: 'One message a month, no spam.', variant: 'success' } },
        { props: { label: 'Select all', indeterminate: true, variant: 'neutral' } },
      ],
    },
    {
      label: 'Sizes · disabled',
      backdrop: 'lines',
      items: [
        { props: { label: 'Small', size: 'sm', checked: true } },
        { props: { label: 'Large', size: 'lg', checked: true, variant: 'success' } },
        { props: { label: 'Disabled', disabled: true, checked: true } },
      ],
    },
  ],
  'liquid-orb': [
    {
      label: 'Variants',
      backdrop: 'none',
      items: [{ props: { variant: 'primary', size: 'sm' } }, { props: { variant: 'accent', size: 'md' } }, { props: { variant: 'neutral', size: 'sm' } }],
    },
  ],
  'liquid-progress': [
    {
      label: 'Variants · sizes',
      backdrop: 'none',
      column: true,
      items: [
        { props: { value: 62, label: 'Upload', showValue: true } },
        { props: { value: 35, label: 'Sync', variant: 'accent', size: 'sm' } },
        { props: { value: 88, label: 'Render', variant: 'neutral', size: 'lg', showValue: true } },
      ],
      maxWidth: '480px',
    },
  ],
  'liquid-glass-lens': [
    {
      label: 'Drag the lens · arrow keys move it',
      backdrop: 'none',
      items: [{ props: { src: '/images/theater/hero.webp', alt: 'An opera house lit by a single spotlight', heading: 'Depth', caption: 'Gold balconies, bent through glass.', aspect: '16 / 10', x: 40, y: 50, refraction: 80, dispersion: 55 } }],
      maxWidth: '720px',
    },
    {
      label: 'Frost · vertical title',
      backdrop: 'none',
      items: [{ props: { src: '/images/festival/stage-luna.webp', alt: 'A concert stage in purple light', variant: 'frost', direction: 'vertical', heading: 'Night', size: 'sm', aspect: '16 / 10', x: 62 } }],
      maxWidth: '720px',
    },
  ],
};
