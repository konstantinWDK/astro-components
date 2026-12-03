// src/components/docs/extra-previews.ts
// Labelled demos for the newer primitives (button group, theme toggle, input
// group…). Rendered by PreviewRenderer exactly like the slider examples.
import type { SliderExample } from './slider-previews';

export const extraPreview: Record<string, SliderExample[]> = {
  'button-group': [
    { label: 'Secondary · icons', props: {} },
    { label: 'Primary · small', props: { variant: 'primary', size: 'sm', items: [{ label: 'Day' }, { label: 'Week' }, { label: 'Month' }, { label: 'Year' }] } },
    { label: 'Icon only · ghost', props: { variant: 'ghost', label: 'Formatting', items: [{ label: 'Add', icon: 'plus', iconOnly: true }, { label: 'Copy', icon: 'copy', iconOnly: true }, { label: 'Download', icon: 'download', iconOnly: true }, { label: 'Delete', icon: 'trash', iconOnly: true, danger: true }] } },
    { label: 'Vertical · links', props: { orientation: 'vertical', items: [{ label: 'Overview', href: '#' }, { label: 'Deployments', href: '#' }, { label: 'Settings', href: '#', disabled: true }] }, maxWidth: '220px' },
  ],
  'toggle-button': [
    { label: 'Pressed · secondary', props: { pressed: true } },
    { label: 'Primary · heart', props: { label: 'Like', icon: 'heart', variant: 'primary' } },
    { label: 'Icon only · editor toolbar', props: { label: 'Bold', icon: 'bold', iconOnly: true, pressed: true, variant: 'ghost' } },
    { label: 'Large · disabled', props: { label: 'Mute', icon: 'mic', size: 'lg', disabled: true } },
  ],
  'theme-toggle': [
    { label: 'Icon button', props: {} },
    { label: 'Switch', props: { variant: 'switch' } },
    { label: 'Segmented · light / dark / system', props: { variant: 'segmented' } },
    { label: 'Segmented · small (icons only)', props: { variant: 'segmented', size: 'sm' } },
  ],
  'input-group': [
    { label: 'Prefix + suffix', props: {}, maxWidth: '420px' },
    { label: 'Icon + action', props: { label: 'Search docs', prefix: '', suffix: '', icon: 'search', placeholder: 'Button, dialog, tabs…', action: 'Search', actionType: 'submit' }, maxWidth: '420px' },
    { label: 'Copy link', props: { label: 'Invite link', prefix: '', suffix: '', icon: 'link', value: 'kit.dev/i/8FQ2', action: 'Copy', actionType: 'copy', hint: 'Anyone with this link can join.' }, maxWidth: '420px' },
    { label: 'Price · primary · large', props: { label: 'Budget', prefix: '€', suffix: 'EUR', placeholder: '2,500', variant: 'primary', size: 'lg', inputmode: 'decimal' }, maxWidth: '420px' },
  ],
  'form-field': [
    { label: 'Stacked · counter', props: {}, maxWidth: '460px' },
    { label: 'Required · error', props: { label: 'Email', description: '', required: true, placeholder: 'you@company.com', type: 'email', maxlength: 0, error: 'Enter an email like name@example.com' }, maxWidth: '460px' },
    { label: 'Textarea · inline layout', props: { label: 'Bio', description: 'A sentence or two about you.', control: 'textarea', maxlength: 160, layout: 'inline', placeholder: 'I design and build…' }, maxWidth: '680px' },
  ],
  'swatch-group': [
    { label: 'List · filter with counts', props: {}, maxWidth: '280px' },
    { label: 'Chips · multiple', props: { variant: 'chips', selected: ['navy', 'sand'] }, maxWidth: '520px' },
    { label: 'Dots · single choice · large', props: { variant: 'dots', mode: 'single', size: 'lg', selected: ['forest'] }, maxWidth: '520px' },
  ],
  'alert-dialog': [
    { label: 'Danger', props: {} },
    { label: 'Type to confirm', props: { trigger: 'Delete repository', title: 'Delete “aurora-site”?', confirm: 'I understand, delete', confirmPhrase: 'aurora-site' } },
    { label: 'Primary', props: { variant: 'primary', trigger: 'Publish changes', title: 'Publish 12 changes?', description: 'Your site will be rebuilt and the new version goes live in about a minute.', confirm: 'Publish' } },
    { label: 'Neutral · small', props: { variant: 'neutral', size: 'sm', trigger: 'Sign out', title: 'Sign out of all devices?', description: 'You will need to sign in again on every device.', confirm: 'Sign out' } },
  ],
  'hover-card': [
    { label: 'Profile · below', props: {} },
    { label: 'Repository · primary', props: { trigger: 'astro-component-kit', name: 'astro-component-kit', handle: 'MIT · TypeScript', bio: 'Accessible Astro components with zero runtime dependencies.', stats: [{ label: 'stars', value: '2.1k' }, { label: 'forks', value: '184' }], meta: 'Updated 2 days ago', variant: 'primary' } },
    { label: 'Small · to the right', props: { placement: 'right', size: 'sm', trigger: '@leo', name: 'Leo Park', handle: '@leo', bio: 'Product designer.', stats: [], meta: '' } },
  ],
  'dropdown-menu': [
    { label: 'Account menu', props: {} },
    { label: 'Primary · aligned end', props: { label: 'Create', variant: 'primary', align: 'end', items: [{ label: 'New page', value: 'page', icon: 'plus', shortcut: 'N' }, { label: 'Invite people', value: 'invite', icon: 'users' }, { separator: true }, { label: 'Help', value: 'help', icon: 'help' }] } },
    { label: 'Ghost · small', props: { label: 'View', variant: 'ghost', size: 'sm', items: [{ group: 'Columns' }, { label: 'Status', value: 'status', checked: true }, { label: 'Owner', value: 'owner', checked: true }, { label: 'Due date', value: 'due', checked: false }] } },
  ],
  'announcement-banner': [
    { label: 'Gradient', props: {} },
    { label: 'Primary · small', props: { variant: 'primary', size: 'sm', tag: 'Sale', message: 'Black Friday: 30% off every template until Sunday.', linkText: 'Shop now' } },
    { label: 'Secondary · not dismissible', props: { variant: 'secondary', tag: '', message: 'Scheduled maintenance on 14 Dec, 02:00–03:00 UTC.', linkText: 'Status page', dismissible: false } },
    { label: 'Ghost pill', props: { variant: 'ghost', size: 'sm', tag: 'Beta', message: 'The page builder is in public beta.', linkText: 'Try it', dismissible: false }, maxWidth: '560px' },
  ],
  'attachment-list': [
    { label: 'Mixed · images and documents', props: {} },
    { label: 'Rows only · read-only', props: { variant: 'rows', removable: false, size: 'sm', files: [{ name: 'contract-signed.pdf', size: '640 KB', type: 'PDF', href: '#' }, { name: 'notes.md', size: '4 KB', type: 'MD', href: '#' }] } },
    { label: 'Tiles · large', props: { variant: 'tiles', size: 'lg', files: [{ name: 'facade.webp', size: '1.2 MB', type: 'WEBP', src: '/images/architecture/hero.webp' }, { name: 'library.webp', size: '940 KB', type: 'WEBP', src: '/images/law-firm/hero.webp' }, { name: 'specs.pdf', size: '3.1 MB', type: 'PDF', progress: 30 }] } },
  ],
  avatar: [
    { label: 'Extra small · initials fallback', props: { size: 'xs' } },
    { label: 'Small · away', props: { name: 'Leo Park', status: 'away', size: 'sm' } },
    { label: 'Medium · busy · badge', props: { name: 'Ana Vidal', status: 'busy', badge: 3 } },
    { label: 'Large · primary ring · rounded', props: { name: 'Sam Okafor', size: 'lg', variant: 'primary', shape: 'rounded' } },
    { label: 'Extra large · offline · square', props: { name: 'Iris Chen', size: 'xl', status: 'offline', shape: 'square' } },
  ],
  'list-item': [
    { label: 'Icon · action', props: {}, maxWidth: '560px' },
    { label: 'Link row · meta', props: { title: 'Billing', description: 'Visa ending 4242 · renews 1 Jan', icon: 'card', href: '#', meta: 'Pro plan' }, maxWidth: '560px' },
    { label: 'Image · primary', props: { title: 'Weekly report is ready', description: 'Traffic grew 18% compared with last week.', media: 'image', image: '/images/architecture/hero.webp', variant: 'primary', action: 'Open' }, maxWidth: '560px' },
    { label: 'Ghost · small', props: { title: 'Notifications', description: 'Email and push', icon: 'bell', variant: 'ghost', size: 'sm', action: 'Edit' }, maxWidth: '560px' },
  ],
  'price-tag': [
    { label: 'Large · discount · period', props: {} },
    { label: 'Extra large · no discount', props: { amount: 249, compareAt: 0, period: 'year', note: 'One licence, unlimited projects', size: 'xl' } },
    { label: 'USD · from · medium', props: { amount: 24.5, compareAt: 0, currency: 'USD', locale: 'en-US', period: '', from: true, note: '', size: 'md' } },
    { label: 'Small · ghost (cart line)', props: { amount: 1290, compareAt: 1490, currency: 'EUR', locale: 'es-ES', period: '', note: '', size: 'sm', variant: 'ghost' } },
  ],
  collapsible: [
    { label: 'Card · closed', props: {}, maxWidth: '560px' },
    { label: 'Card · open', props: { title: 'Show build settings', openTitle: 'Hide build settings', open: true }, maxWidth: '560px' },
    { label: 'Inline link', props: { title: 'Show 3 more', openTitle: 'Show less', variant: 'inline' }, maxWidth: '560px' },
  ],
  'video-player': [
    { label: 'Glass controls', props: {}, maxWidth: '760px' },
    { label: 'Solid bar · 4:3 · small', props: { variant: 'solid', ratio: '4/3', size: 'sm', title: 'Kit overview' }, maxWidth: '480px' },
    { label: 'Minimal · muted · loop', props: { variant: 'minimal', muted: true, loop: true, title: 'Background loop' }, maxWidth: '760px' },
  ],
  'table-of-contents': [
    { label: 'Line', props: { sticky: false } },
    { label: 'Dots', props: { sticky: false, variant: 'dots', progress: false } },
    { label: 'Minimal · small', props: { sticky: false, variant: 'minimal', size: 'sm', progress: false } },
  ],
  'aspect-ratio': [
    { label: '16:9 · rounded', props: {}, maxWidth: '640px' },
    { label: '1:1 · framed · small', props: { ratio: '1/1', variant: 'framed', size: 'sm', src: '/images/law-firm/hero.webp', alt: 'Wood-panelled study with a desk lamp', caption: 'Library, Fuero offices.' }, maxWidth: '380px' },
    { label: '21:9 · square corners', props: { ratio: '21/9', variant: 'square', src: '/images/real-estate/hero.webp', alt: '' }, maxWidth: '760px' },
  ],
  separator: [
    { label: 'Solid', props: {}, maxWidth: '560px' },
    { label: 'With label', props: { label: 'or continue with' }, maxWidth: '560px' },
    { label: 'Gradient · large spacing', props: { variant: 'gradient', size: 'lg' }, maxWidth: '560px' },
    { label: 'Dashed · label at start', props: { variant: 'dashed', label: 'Today', align: 'start' }, maxWidth: '560px' },
  ],
  'resizable-panels': [
    { label: 'Horizontal · grip', props: {} },
    { label: 'Vertical · bar', props: { direction: 'vertical', variant: 'bar', initial: 50, size: 'lg' } },
    { label: 'Ghost handle · small', props: { variant: 'ghost', size: 'sm', initial: 30 } },
  ],
  marquee: [
    { label: 'Pills · left', props: {} },
    { label: 'Outline · right · large', props: { direction: 'right', variant: 'outline', size: 'lg', speed: 40 } },
    { label: 'Text · small · no fade', props: { variant: 'text', size: 'sm', fade: false, items: ['Free shipping over €50', '30-day returns', 'Carbon-neutral delivery', 'Made in Portugal'] } },
  ],
  'code-snippet': [
    { label: 'Window · highlighted line', props: {}, maxWidth: '720px' },
    { label: 'Terminal', props: { code: 'npm install astro-component-kit\nnpx astro-component-kit add glass-button', lang: 'bash', filename: 'Terminal', variant: 'terminal', lineNumbers: false, highlight: [] }, maxWidth: '720px' },
    { label: 'Tabs · several files', props: { files: [{ name: 'Button.astro', lang: 'astro', code: '---\nconst { label } = Astro.props;\n---\n<button class="btn">{label}</button>' }, { name: 'button.css', lang: 'css', code: '.btn {\n  padding: 0 1rem;\n  border-radius: 12px;\n}' }], highlight: [], size: 'sm' }, maxWidth: '720px' },
  ],
  'mega-menu-columns': [
    { label: 'Products panel open · columns + featured card', props: { defaultOpen: 0 } },
  ],
  'mega-menu-tabs': [
    { label: 'Platform panel open · hover a category', props: { defaultOpen: 0 } },
  ],
  'mega-menu-showcase': [
    { label: 'Shop panel open · link columns + tiles', props: { defaultOpen: 0 }, maxWidth: '1000px' },
  ],
  'mega-menu-docs': [
    { label: 'Docs panel open · type to filter', props: { defaultOpen: 0 }, maxWidth: '920px' },
  ],
};
