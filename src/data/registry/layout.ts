// src/data/registry/layout.ts
import type { ComponentDoc } from './types';
import { source } from './sources';

export const layout: ComponentDoc[] = [
  {
    slug: 'centered-container',
    name: 'Centered Container',
    description: 'A responsive container that limits content width and centers it.',
    category: 'layout',
    tags: ['layout', 'container', 'grid'],
    code: source('layout/CenteredContainer.astro'),
    usage: `<CenteredContainer maxWidth="1200px">Content</CenteredContainer>`,
  },
  {
    slug: 'glass-card-grid',
    name: 'Glass Card Grid',
    description: 'A responsive grid specifically designed for card layouts with auto-fill columns.',
    category: 'layout',
    tags: ['layout', 'grid', 'cards'],
    code: source('layout/GlassCardGrid.astro'),
    usage: `<GlassCardGrid>Content</GlassCardGrid>`,
  },
  {
    slug: 'split-screen-layout',
    name: 'Split Screen',
    description: 'A layout divided into two equal halves, perfect for landing pages.',
    category: 'layout',
    tags: ['layout', 'split', 'landing'],
    code: source('layout/SplitScreenLayout.astro'),
    usage: `<SplitScreenLayout>Content</SplitScreenLayout>`,
  },
  {
    slug: 'masonry-grid',
    name: 'Masonry Layout',
    description: 'A CSS-based masonry layout for items of varying heights.',
    category: 'layout',
    tags: ['layout', 'masonry', 'columns'],
    code: source('layout/MasonryGrid.astro'),
    usage: `<MasonryGrid>Content</MasonryGrid>`,
  },
  {
    slug: 'section-divider-text',
    name: 'Divider with Text',
    description: 'A minimalist line divider with a label in the middle.',
    category: 'layout',
    tags: ['layout', 'divider', 'typography'],
    code: source('layout/SectionDividerText.astro'),
    usage: `<SectionDividerText>Content</SectionDividerText>`,
  },
  {
    slug: 'feature-hero',
    name: 'Feature Hero Section',
    description: 'Impactful header section with large typography and CTA buttons.',
    category: 'layout',
    tags: ['hero', 'layout', 'landing'],
    code: source('layout/FeatureHero.astro'),
    usage: `<FeatureHero>Content</FeatureHero>`,
  },
  {
    slug: 'vertical-stack',
    name: 'Auto-Stack (Vertical)',
    description: 'Utility layout for stacking elements with consistent spacing.',
    category: 'layout',
    tags: ['layout', 'stack', 'spacing'],
    code: source('layout/VerticalStack.astro'),
    usage: `<VerticalStack gap="1.5rem">Content</VerticalStack>`,
  },
  {
    slug: 'sidebar-layout-wrapper',
    name: 'Sidebar Page Layout',
    description: 'Two-column layout with fixed-width sidebar and liquid content.',
    category: 'layout',
    tags: ['layout', 'sidebar', 'dashboard'],
    code: source('layout/SidebarLayoutWrapper.astro'),
    usage: `<SidebarLayoutWrapper>Content</SidebarLayoutWrapper>`,
  },
  {
    slug: 'bento-grid-3',
    name: 'Bento Grid (3 Column)',
    description: 'Modern dashboard grid inspired by Bento-box layouts.',
    category: 'layout',
    tags: ['layout', 'grid', 'dashboard'],
    code: source('layout/BentoGrid3.astro'),
    usage: `<BentoGrid3>Content</BentoGrid3>`,
  },
  {
    slug: 'glass-section-header',
    name: 'Glass Section Header',
    description: 'Visual header for page sections with a blurred underline.',
    category: 'layout',
    tags: ['layout', 'header', 'glass'],
    code: source('layout/GlassSectionHeader.astro'),
    usage: `<GlassSectionHeader title="Example" subtitle="A description">Content</GlassSectionHeader>`,
  },
  {
    slug: 'full-bleed-section',
    name: 'Full Bleed Section',
    description: 'Section that breaks out of the container to hit viewport edges.',
    category: 'layout',
    tags: ['layout', 'full-width', 'design'],
    code: source('layout/FullBleedSection.astro'),
    usage: `<FullBleedSection>Content</FullBleedSection>`,
  },
  {
    slug: 'minimal-footer-grid',
    name: 'Modern Footer Layout',
    description: 'Multi-column grid footer for project links and brand info.',
    category: 'layout',
    tags: ['layout', 'footer', 'grid'],
    code: source('layout/MinimalFooterGrid.astro'),
    usage: `<MinimalFooterGrid>Content</MinimalFooterGrid>`,
  },
  {
    slug: 'scroll-snap-section',
    name: 'Scroll Snap Page',
    description: 'Layout wrapper that snaps sections to the full viewport height.',
    category: 'layout',
    tags: ['layout', 'scroll-snap', 'ux'],
    code: source('layout/ScrollSnapSection.astro'),
    usage: `<ScrollSnapSection>Content</ScrollSnapSection>`,
  },
  {
    slug: 'sticky-sidebar-wrapper',
    name: 'Sticky Side Column',
    description: 'Main content area with a side column that remains fixed while scrolling.',
    category: 'layout',
    tags: ['layout', 'sticky', 'sidebar'],
    code: source('layout/StickySidebarWrapper.astro'),
    usage: `<StickySidebarWrapper>Content</StickySidebarWrapper>`,
  },
  {
    slug: 'cluster-horizontal',
    name: 'Horizontal Cluster',
    description: 'Auto-wrapping flex row for buttons, badges, or list items.',
    category: 'layout',
    tags: ['layout', 'flex', 'spacing'],
    code: source('layout/ClusterHorizontal.astro'),
    usage: `<ClusterHorizontal>Content</ClusterHorizontal>`,
  },
  {
    slug: 'center-fixed-box',
    name: 'Absolute Center Box',
    description: 'Overlay or layout utility to fix content exactly in the screen center.',
    category: 'layout',
    tags: ['layout', 'utility', 'absolute'],
    code: source('layout/CenterFixedBox.astro'),
    usage: `<CenterFixedBox>Content</CenterFixedBox>`,
  },
  {
    slug: 'gallery-grid-4',
    name: '4-Column Portfolio Grid',
    description: 'Square aspect-ratio grid for visual galleries and photos.',
    category: 'layout',
    tags: ['layout', 'grid', 'gallery'],
    code: source('layout/GalleryGrid4.astro'),
    usage: `<GalleryGrid4>Content</GalleryGrid4>`,
  },
  {
    slug: 'step-layout-vertical',
    name: 'Vertical Progress Steps',
    description: 'Large scale vertical steps with space for detailed descriptions.',
    category: 'layout',
    tags: ['layout', 'onboarding', 'steps'],
    code: source('layout/StepLayoutVertical.astro'),
    usage: `<StepLayoutVertical>Content</StepLayoutVertical>`,
  },
  {
    slug: 'landing-section-split',
    name: 'Split Media Section',
    description: 'Landing page section with text on one side and a large media placeholder on the other.',
    category: 'layout',
    tags: ['layout', 'landing', 'media'],
    code: source('layout/LandingSectionSplit.astro'),
    usage: `<LandingSectionSplit>Content</LandingSectionSplit>`,
  },
  {
    slug: 'footer-centered-minimal',
    name: 'Bottom Brand Footer',
    description: 'Extremely simple centered footer for portfolio or personal sites.',
    category: 'layout',
    tags: ['layout', 'footer', 'personal'],
    code: source('layout/FooterCenteredMinimal.astro'),
    usage: `<FooterCenteredMinimal>Content</FooterCenteredMinimal>`,
  },
  {
    slug: 'holy-grail-grid',
    name: 'Holy Grail Grid',
    description: 'Modern CSS grid-based responsive layout with header, collapsible left sidebar, dynamic main content area, right aside, and footer.',
    category: 'layout',
    tags: ["layout","grid","holygrail","dashboard","structure"],
    featured: true,
    code: source('layout/HolyGrailGrid.astro'),
    usage: `<HolyGrailGrid><div slot="header">Header</div><div slot="left">Sidebar</div><div slot="main">Content</div><div slot="footer">Footer</div></HolyGrailGrid>`,
  },
  {
    slug: 'diagonal-section-divider',
    name: 'Diagonal Section Divider',
    description: 'SVG slant angle section separator creating dynamic non-rectangular transitions between landing page sections.',
    category: 'layout',
    tags: ["layout","divider","diagonal","slant","separator"],
    featured: false,
    code: source('layout/DiagonalSectionDivider.astro'),
    usage: `<DiagonalSectionDivider angle="slant-down" fill="var(--c-bg-subtle)" height={60} />`,
  },
  {
    slug: 'aspect-ratio',
    name: 'Aspect Ratio',
    description: "Box that locks a width/height ratio for images, video and embeds, with a loading shimmer and an optional caption.",
    category: 'layout',
    tags: ["layout", "aspect-ratio", "media", "image"],
    featured: true,
    code: source('layout/AspectRatio.astro'),
    usage: `---
import { AspectRatio } from 'astro-component-kit';
---

<AspectRatio ratio="4/3" src="/images/architecture/hero.webp" alt="Concrete house at dusk" />
<AspectRatio ratio="16/9"><iframe src="https://www.youtube-nocookie.com/embed/ID" title="Video"></iframe></AspectRatio>`,
  },
  {
    slug: 'separator',
    name: 'Separator',
    description: "Horizontal or vertical divider: solid, gradient, dashed or dotted, with an optional centred or aligned label.",
    category: 'layout',
    tags: ["layout", "separator", "divider", "hr"],
    featured: true,
    code: source('layout/Separator.astro'),
    usage: `---
import { Separator } from 'astro-component-kit';
---

<Separator />
<Separator label="or" />
<Separator variant="gradient" size="lg" />`,
  },
  {
    slug: 'resizable-panels',
    name: 'Resizable Panels',
    description: "Two panes split by a draggable, keyboard-operable handle, horizontal or vertical, with size limits and remembered layout.",
    category: 'layout',
    tags: ["layout", "resizable", "split", "panels", "editor"],
    featured: true,
    code: source('layout/ResizablePanels.astro'),
    usage: `---
import { ResizablePanels } from 'astro-component-kit';
---

<ResizablePanels initial={30} storageKey="editor">
  <div slot="first">Files</div>
  <div slot="second">Editor</div>
</ResizablePanels>`,
  },
  {
    slug: 'marquee',
    name: 'Marquee',
    description: "Infinite scroller for words, badges or any slotted markup in four directions, with edge fade, hover pause and a pause button.",
    category: 'layout',
    tags: ["layout", "marquee", "scroll", "ticker", "animation"],
    featured: true,
    code: source('layout/Marquee.astro'),
    usage: `---
import { Marquee } from 'astro-component-kit';
---

<Marquee items={['Accessible', 'Zero dependencies', 'Dark mode first']} />
<Marquee direction="right" variant="outline" size="lg" />`,
  },
  {
    slug: 'aurora-background',
    name: 'Aurora Background',
    description: 'Section wrapper with slow drifting aurora bands of blurred colour behind its content. Pure CSS.',
    category: 'layout',
    tags: ["background","aurora","gradient","hero"],
    featured: true,
    code: source('layout/AuroraBackground.astro'),
    usage: `---
import { AuroraBackground } from 'astro-component-kit/layout';
---

<AuroraBackground size="lg" variant="primary">
  <h2>Your content</h2>
</AuroraBackground>`,
  },
  {
    slug: 'grain-gradient-background',
    name: 'Grain Gradient Background',
    description: 'Soft multi-colour gradient with an inline-SVG film-grain texture for a tactile, print-like look.',
    category: 'layout',
    tags: ["background","grain","gradient","texture"],
    featured: true,
    code: source('layout/GrainGradientBackground.astro'),
    usage: `---
import { GrainGradientBackground } from 'astro-component-kit/layout';
---

<GrainGradientBackground grain={0.35}>
  <h2>Your content</h2>
</GrainGradientBackground>`,
  },
  {
    slug: 'dot-grid-spotlight-background',
    name: 'Dot Grid Spotlight Background',
    description: 'Quiet dot grid that lights up in a soft circle under the pointer.',
    category: 'layout',
    tags: ["background","dots","grid","spotlight"],
    featured: true,
    code: source('layout/DotGridSpotlightBackground.astro'),
    usage: `---
import { DotGridSpotlightBackground } from 'astro-component-kit/layout';
---

<DotGridSpotlightBackground spacing={26}>
  <h2>Your content</h2>
</DotGridSpotlightBackground>`,
  },
  {
    slug: 'beams-background',
    name: 'Beams Background',
    description: 'Thin vertical light beams that fade in, drift and fade out like searchlights through haze.',
    category: 'layout',
    tags: ["background","beams","light","hero"],
    featured: true,
    code: source('layout/BeamsBackground.astro'),
    usage: `---
import { BeamsBackground } from 'astro-component-kit/layout';
---

<BeamsBackground beams={8}>
  <h2>Your content</h2>
</BeamsBackground>`,
  },
  {
    slug: 'mesh-orbs-background',
    name: 'Mesh Orbs Background',
    description: 'Large soft colour orbs floating and overlapping, blended like a mesh gradient.',
    category: 'layout',
    tags: ["background","orbs","mesh","gradient"],
    featured: true,
    code: source('layout/MeshOrbsBackground.astro'),
    usage: `---
import { MeshOrbsBackground } from 'astro-component-kit/layout';
---

<MeshOrbsBackground orbs={5}>
  <h2>Your content</h2>
</MeshOrbsBackground>`,
  },
  {
    slug: 'liquid-orb',
    name: 'Liquid Orb',
    description: 'Glossy shape-shifting orb whose silhouette morphs like a drop of liquid. Decorative, pure CSS.',
    category: 'layout',
    tags: ["orb","liquid","decorative","hero"],
    featured: true,
    code: source('layout/LiquidOrb.astro'),
    usage: `---
import { LiquidOrb } from 'astro-component-kit/layout';
---

<LiquidOrb size="md" variant="primary" />`,
  },
];
