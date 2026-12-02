// builder/src/data/examples.ts
// Ready-made starting points. Industry kits are derived from the schema (every section of a niche,
// in registry order) so they never go stale; the generic ones list explicit slugs, and any slug
// that no longer exists is dropped instead of breaking the example.
import { bySlug, schema } from '../lib/schema';
import type { BuilderDoc, BuilderNode } from '../lib/doc';

export type ExampleTag = 'Landing' | 'Business' | 'Creative' | 'Commerce' | 'Industry';
export const EXAMPLE_TAGS: ExampleTag[] = ['Landing', 'Business', 'Creative', 'Commerce', 'Industry'];

export interface Example {
  id: string;
  name: string;
  description: string;
  tag: ExampleTag;
  pages: number;
  components: number;
  doc: BuilderDoc;
}

const nodes = (slugs: string[], scope: string): BuilderNode[] =>
  slugs.filter((s) => bySlug.has(s)).map((slug, i) => ({ id: `${scope}${i}`, slug, props: {} }));

const niche = (key: string) => schema.components.filter((c) => c.category === 'sections' && c.sectionCategory === key).map((c) => c.slug);

function make(id: string, name: string, description: string, tag: ExampleTag, pages: { name: string; path: string; slugs: string[] }[]): Example {
  const doc: BuilderDoc = {
    version: 1,
    name,
    theme: {},
    pages: pages.map((p, i) => ({ id: `p${i + 1}`, name: p.name, path: p.path, nodes: nodes(p.slugs, `p${i + 1}n`) })),
  };
  return { id, name, description, tag, pages: doc.pages.length, components: doc.pages.reduce((n, p) => n + p.nodes.length, 0), doc };
}

const single = (id: string, name: string, description: string, tag: ExampleTag, slugs: string[]) => make(id, name, description, tag, [{ name: 'Home', path: '/', slugs }]);

const kits: [string, string, string, ExampleTag, string][] = [
  ['restaurant', 'Restaurant', 'Tasting menu, bookings and a warm hero for a restaurant.', 'Industry', 'restaurant'],
  ['gym', 'Gym & fitness', 'Disciplines, class schedule, plans and a free-trial form.', 'Industry', 'gym'],
  ['dental', 'Dental clinic', 'Treatments, before/after and an online booking wizard.', 'Industry', 'dental'],
  ['clinic', 'Medical centre', 'Doctor directory and appointment booking.', 'Industry', 'healthcare'],
  ['food-delivery', 'Food delivery', 'Menu board, partner pitch and a scroll story.', 'Industry', 'food'],
  ['law-firm', 'Law firm', 'Practice areas, team, fees and a consultation form.', 'Business', 'law'],
  ['digital-bank', 'Digital bank', 'Cards, plans, fee table and a savings calculator.', 'Business', 'fintech'],
  ['real-estate', 'Real estate', 'Listings, neighbourhoods, agents and a valuation CTA.', 'Business', 'real-estate'],
  ['construction', 'Construction', 'Blueprint hero, project sheets and a tender form.', 'Business', 'construction'],
  ['moving', 'Moving company', 'Volume estimator, fleet, pricing tiers and careers.', 'Business', 'moving'],
  ['academy', 'Online academy', 'Learning tracks, course pages, curriculum and instructors.', 'Business', 'academy'],
  ['architecture', 'Architecture studio', 'Projects, sun study, process and an estimate form.', 'Creative', 'architecture'],
  ['festival', 'Music festival', 'Line-up, stage schedule, tickets and sponsors.', 'Creative', 'festival'],
  ['cyberpunk', 'Cyberpunk', 'Neon hero, ticker, bento grid and a terminal-style form.', 'Creative', 'cyberpunk'],
  ['fashion-store', 'Editorial fashion store', 'Lookbook, collection mosaic and editorial reviews.', 'Commerce', 'commerce'],
  ['toy-store', 'Toy store', 'Character rails, age finder and a collector club.', 'Commerce', 'toys'],
  ['fishing-shop', 'Fishing gear shop', 'Product pages, kit builder and a cart.', 'Commerce', 'fishing'],
  ['motocross-shop', 'Motocross shop', 'Product comparison, size guide, financing and cart.', 'Commerce', 'motocross'],
  ['perfumery', 'Perfumery', 'Fragrance collection, scent quiz and discovery set.', 'Commerce', 'perfumery'],
  ['winery', 'Winery', 'Vintages, terroir, visits and a wine club.', 'Commerce', 'winery'],
  ['theater', 'Theater & tickets', 'Shows, show detail pages and a ticket cart.', 'Commerce', 'theater'],
];

export const examples: Example[] = [
  single('saas-landing', 'SaaS landing page', 'The classic: hero, logos, features, stats, testimonials, pricing, FAQ and CTA.', 'Landing', [
    'hero-gradient', 'logo-cloud-section', 'feature-bento-grid', 'stats-metric-showcase', 'testimonial-wall-glass',
    'pricing-tier-cards', 'faq-accordion-section', 'cta-glow-banner', 'footer-mega-section',
  ]),
  single('product-launch', 'Product launch', 'A split hero, alternating feature rows, how-it-works steps and a newsletter CTA.', 'Landing', [
    'hero-split', 'feature-alternating-rows', 'how-it-works-steps', 'integrations-grid', 'testimonial-featured', 'cta-newsletter-section', 'footer-mega-section',
  ]),
  single('waitlist', 'Waitlist page', 'Short and focused: waitlist hero, icon grid, FAQ and newsletter signup.', 'Landing', [
    'hero-waitlist', 'feature-icon-grid', 'faq-two-column', 'cta-newsletter-section', 'footer-mega-section',
  ]),
  single('dashboard-product', 'Product with dashboard preview', 'Dashboard hero, feature tabs, stats band and pricing comparison.', 'Landing', [
    'hero-dashboard-preview', 'feature-tabs-showcase', 'stats-counter-band', 'pricing-comparison-matrix', 'cta-split-image', 'footer-mega-section',
  ]),
  make('agency', 'Digital agency', 'Two pages: a kinetic home with case work and pricing, plus a services page.', 'Business', [
    { name: 'Home', path: '/', slugs: ['agency-header', 'agency-hero-kinetic', 'agency-service-pillars', 'agency-results-band', 'agency-work-grid', 'agency-process-steps', 'agency-pricing-packages', 'agency-quotes', 'agency-audit-cta', 'agency-footer-cta'] },
    { name: 'Services', path: '/services', slugs: ['agency-header', 'agency-page-hero', 'agency-services-list', 'agency-platforms-marquee', 'agency-team-grid', 'agency-contact-brief', 'agency-footer-cta'] },
  ]),
  make('dev-portfolio', 'Developer portfolio', 'Home with projects and contributions, plus a blog and a contact page.', 'Creative', [
    { name: 'Home', path: '/', slugs: ['dev-header', 'dev-hero', 'dev-projects-showcase', 'dev-repo-list', 'dev-contributions', 'dev-contact', 'dev-footer'] },
    { name: 'Projects', path: '/projects', slugs: ['dev-header', 'dev-page-hero', 'dev-project-grid', 'dev-footer'] },
    { name: 'Blog', path: '/blog', slugs: ['dev-header', 'dev-page-hero', 'dev-post-list', 'dev-footer'] },
    { name: 'Contact', path: '/contact', slugs: ['dev-header', 'dev-page-hero', 'dev-contact-form', 'dev-footer'] },
  ]),
  ...kits.map(([id, name, desc, tag, key]) => single(id, name, desc, tag, niche(key))),
].filter((e) => e.components > 0);
