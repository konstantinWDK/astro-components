// src/components/lib/templates/component-library/data.ts
// Tessera UI — demo data for a component-library website: routes, brand,
// categories, components, plans, FAQ and releases. Replace with your own.

export interface TessRouteMap {
  home: string;
  components: string;
  component: string;
  pricing: string;
  changelog: string;
}

export const tessRoutes: TessRouteMap = {
  home: '/preview/component-library/',
  components: '/preview/component-library/components/',
  component: '/preview/component-library/components/button/',
  pricing: '/preview/component-library/pricing/',
  changelog: '/preview/component-library/changelog/',
};

export interface TessBrand {
  name: string;
  version: string;
  tagline: string;
  install: string;
  github: string;
  stars: string;
}

export const tessBrand: TessBrand = {
  name: 'Tessera UI',
  version: '2.4',
  tagline: 'Accessible components you copy, own and ship.',
  install: 'npx tessera-ui add button',
  github: '#',
  stars: '18.2k',
};

export type TessCategoryId = 'inputs' | 'overlays' | 'navigation' | 'data' | 'feedback' | 'layout';

export interface TessCategory {
  id: TessCategoryId;
  name: string;
  description: string;
}

export const tessCategories: TessCategory[] = [
  { id: 'inputs', name: 'Inputs', description: 'Buttons, fields, selects, sliders and toggles.' },
  { id: 'overlays', name: 'Overlays', description: 'Dialogs, drawers, menus, popovers and hover cards.' },
  { id: 'navigation', name: 'Navigation', description: 'Tabs, breadcrumbs, pagination and command menus.' },
  { id: 'data', name: 'Data display', description: 'Tables, avatars, badges, lists and stats.' },
  { id: 'feedback', name: 'Feedback', description: 'Toasts, alerts, progress and skeletons.' },
  { id: 'layout', name: 'Layout', description: 'Stacks, grids, separators and resizable panels.' },
];

export type TessStatus = 'stable' | 'new' | 'beta';
export type TessPreview = 'button' | 'input' | 'switch' | 'slider' | 'select' | 'dialog' | 'menu' | 'tooltip' | 'drawer' | 'tabs' | 'breadcrumb' | 'pagination' | 'command' | 'table' | 'avatar' | 'badge' | 'toast' | 'progress' | 'skeleton' | 'alert' | 'grid' | 'separator' | 'resizable' | 'card';

export interface TessComponent {
  slug: string;
  name: string;
  category: TessCategoryId;
  description: string;
  status: TessStatus;
  preview: TessPreview;
}

export const tessComponents: TessComponent[] = [
  { slug: 'button', name: 'Button', category: 'inputs', description: 'Primary, secondary and ghost actions with loading and icon slots.', status: 'stable', preview: 'button' },
  { slug: 'input', name: 'Input', category: 'inputs', description: 'Text field with label, hint, error and add-ons.', status: 'stable', preview: 'input' },
  { slug: 'switch', name: 'Switch', category: 'inputs', description: 'On/off control built on a native checkbox.', status: 'stable', preview: 'switch' },
  { slug: 'slider', name: 'Slider', category: 'inputs', description: 'Range input with value bubble and ticks.', status: 'new', preview: 'slider' },
  { slug: 'select', name: 'Select', category: 'inputs', description: 'Native select with custom chevron and states.', status: 'stable', preview: 'select' },
  { slug: 'dialog', name: 'Dialog', category: 'overlays', description: 'Modal on the native dialog element with focus return.', status: 'stable', preview: 'dialog' },
  { slug: 'dropdown-menu', name: 'Dropdown menu', category: 'overlays', description: 'Menu button with shortcuts, groups and type-ahead.', status: 'new', preview: 'menu' },
  { slug: 'tooltip', name: 'Tooltip', category: 'overlays', description: 'Hover and focus hint that respects WCAG 1.4.13.', status: 'stable', preview: 'tooltip' },
  { slug: 'drawer', name: 'Drawer', category: 'overlays', description: 'Side sheet for filters, carts and settings.', status: 'beta', preview: 'drawer' },
  { slug: 'tabs', name: 'Tabs', category: 'navigation', description: 'WAI-ARIA tabs with arrow keys and lazy panels.', status: 'stable', preview: 'tabs' },
  { slug: 'breadcrumb', name: 'Breadcrumb', category: 'navigation', description: 'Path trail with collapsible middle items.', status: 'stable', preview: 'breadcrumb' },
  { slug: 'pagination', name: 'Pagination', category: 'navigation', description: 'Page links with ellipsis and compact mobile mode.', status: 'stable', preview: 'pagination' },
  { slug: 'command', name: 'Command menu', category: 'navigation', description: '⌘K palette with groups, search and recent items.', status: 'beta', preview: 'command' },
  { slug: 'table', name: 'Table', category: 'data', description: 'Sortable data table with sticky header and captions.', status: 'stable', preview: 'table' },
  { slug: 'avatar', name: 'Avatar', category: 'data', description: 'Picture with initials fallback and presence.', status: 'stable', preview: 'avatar' },
  { slug: 'badge', name: 'Badge', category: 'data', description: 'Status labels in six tones and three sizes.', status: 'stable', preview: 'badge' },
  { slug: 'card', name: 'Card', category: 'data', description: 'Surface with header, media, body and actions.', status: 'stable', preview: 'card' },
  { slug: 'toast', name: 'Toast', category: 'feedback', description: 'Stacked notifications with actions and auto-dismiss.', status: 'stable', preview: 'toast' },
  { slug: 'progress', name: 'Progress', category: 'feedback', description: 'Linear and circular progress with labels.', status: 'stable', preview: 'progress' },
  { slug: 'skeleton', name: 'Skeleton', category: 'feedback', description: 'Loading placeholders that match your layout.', status: 'stable', preview: 'skeleton' },
  { slug: 'alert', name: 'Alert', category: 'feedback', description: 'Inline messages for info, success, warning and errors.', status: 'stable', preview: 'alert' },
  { slug: 'grid', name: 'Grid', category: 'layout', description: 'Responsive grid with gap and column helpers.', status: 'stable', preview: 'grid' },
  { slug: 'separator', name: 'Separator', category: 'layout', description: 'Dividers with optional labels.', status: 'stable', preview: 'separator' },
  { slug: 'resizable', name: 'Resizable', category: 'layout', description: 'Panes with a draggable, keyboard-ready handle.', status: 'new', preview: 'resizable' },
];

export interface TessFeature {
  icon: 'a11y' | 'zero' | 'tokens' | 'code' | 'moon' | 'type';
  title: string;
  text: string;
}

export const tessFeatures: TessFeature[] = [
  { icon: 'a11y', title: 'Accessible by default', text: 'Every component follows the WAI-ARIA patterns and is tested with screen readers and keyboard only.' },
  { icon: 'zero', title: 'Zero runtime', text: 'Static HTML and scoped CSS. A few lines of progressive script only where interaction needs it.' },
  { icon: 'tokens', title: 'Design tokens', text: 'Colour, radius, spacing and type are CSS variables. Rebrand the whole kit in one file.' },
  { icon: 'code', title: 'Copy the source', text: 'The CLI drops the file into your project. No black box, no version lock-in.' },
  { icon: 'moon', title: 'Dark and light', text: 'Both themes ship tuned, with contrast checked to WCAG AA on every surface.' },
  { icon: 'type', title: 'Typed props', text: 'Strict TypeScript, native attributes forwarded, sensible defaults everywhere.' },
];

export interface TessPlan {
  id: string;
  name: string;
  monthly: number;
  yearly: number;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

export const tessPlans: TessPlan[] = [
  { id: 'free', name: 'Open source', monthly: 0, yearly: 0, description: 'Every component, MIT licensed, forever.', features: ['80+ components', 'CLI and npm package', 'Dark and light themes', 'Community support'], cta: 'Get started' },
  { id: 'pro', name: 'Pro', monthly: 19, yearly: 149, description: 'Blocks and templates for shipping faster.', features: ['Everything in Open source', '160 page blocks', '12 full templates', 'Figma kit', 'Private Discord'], cta: 'Buy Pro', featured: true },
  { id: 'team', name: 'Team', monthly: 79, yearly: 599, description: 'For design systems used by a whole company.', features: ['Everything in Pro', 'Up to 25 seats', 'Theme builder export', 'Priority support', 'Invoice billing'], cta: 'Talk to us' },
];

export interface TessFaq { q: string; a: string }

export const tessFaqs: TessFaq[] = [
  { q: 'Is the open-source part really free?', a: 'Yes. All components are MIT licensed and stay free. Pro pays for blocks, templates and the Figma kit.' },
  { q: 'Do I need React or Tailwind?', a: 'No. Components are plain Astro files with scoped CSS and design tokens. They work in any Astro project.' },
  { q: 'Can I use it in client projects?', a: 'Yes, in unlimited projects. Pro and Team licences cover commercial work for the seats you buy.' },
  { q: 'What happens when a new version ships?', a: 'Run the CLI with the diff flag to see what changed and pull only the updates you want.' },
];

export type TessChangeType = 'added' | 'improved' | 'fixed';

export interface TessRelease {
  version: string;
  date: string;
  title: string;
  summary: string;
  changes: { type: TessChangeType; text: string }[];
}

export const tessReleases: TessRelease[] = [
  { version: '2.4.0', date: '2026-11-28', title: 'Menus, hover cards and resizable panels', summary: 'Eight new primitives and a faster CLI.', changes: [
    { type: 'added', text: 'Dropdown menu with checkable items and type-ahead.' },
    { type: 'added', text: 'Hover card, alert dialog and resizable panels.' },
    { type: 'improved', text: 'CLI installs 3× faster and copies referenced images.' },
    { type: 'fixed', text: 'Slider value bubble overflowed on small screens.' },
  ] },
  { version: '2.3.0', date: '2026-10-14', title: 'Theme builder', summary: 'Generate tokens from one brand colour.', changes: [
    { type: 'added', text: 'Theme builder with contrast checks for every pair.' },
    { type: 'improved', text: 'Light theme surfaces have stronger borders.' },
    { type: 'fixed', text: 'Tabs lost focus after closing a dialog inside a panel.' },
  ] },
  { version: '2.2.1', date: '2026-09-02', title: 'Accessibility pass', summary: 'Audit with screen reader users.', changes: [
    { type: 'improved', text: 'Toasts pause while hovered or focused.' },
    { type: 'fixed', text: 'Command menu announced results twice in VoiceOver.' },
    { type: 'fixed', text: 'Pagination links had no accessible name on mobile.' },
  ] },
];

export interface TessProp {
  name: string;
  type: string;
  default: string;
  description: string;
}

export const tessButtonProps: TessProp[] = [
  { name: 'variant', type: "'primary' | 'secondary' | 'ghost'", default: "'primary'", description: 'Visual style.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height and padding.' },
  { name: 'href', type: 'string', default: '—', description: 'Renders an <a> instead of a <button>.' },
  { name: 'loading', type: 'boolean', default: 'false', description: 'Shows a spinner and sets aria-busy.' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the button (links get aria-disabled).' },
  { name: 'class', type: 'string', default: '—', description: 'Extra classes merged on the root.' },
];
