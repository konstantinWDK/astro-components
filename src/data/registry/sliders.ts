// src/data/registry/sliders.ts
import type { ComponentDoc } from './types';
import { source } from './sources';

export const sliders: ComponentDoc[] = [
  {
    slug: 'hero-slider',
    name: 'Hero Slider',
    description: "Full-width crossfading hero with captions, dots, swipe and a pausable autoplay.",
    category: 'sliders',
    tags: ["hero", "slider", "carousel", "autoplay", "images"],
    featured: true,
    code: source('sliders/HeroSlider.astro'),
    usage: `---
import { HeroSlider } from 'astro-component-kit/sliders';

const slides = [
  { image: '/images/festival/hero.webp', title: 'Three nights under the stars', text: 'Live stages and sunrise sets.', cta: 'Get tickets', href: '/tickets' },
  { image: '/images/winery/hero.webp', title: 'Harvest season is here', cta: 'Book a visit', href: '/visits' },
];
---

<!-- Glass caption with autoplay (pause button included) -->
<HeroSlider slides={slides} label="Upcoming events" />

<!-- Solid caption, small, manual only -->
<HeroSlider slides={slides} variant="solid" size="sm" interval={0} />

<!-- Minimal caption, tall -->
<HeroSlider slides={slides} variant="minimal" size="lg" />`,
  },
  {
    slug: 'fade-carousel',
    name: 'Fade Carousel',
    description: "Compact crossfading photo carousel with caption pill and 01 / 04 counter.",
    category: 'sliders',
    tags: ["carousel", "photos", "fade", "gallery"],
    featured: true,
    code: source('sliders/FadeCarousel.astro'),
    usage: `---
import { FadeCarousel } from 'astro-component-kit/sliders';

const photos = [
  { image: '/images/restaurant/hero.webp', alt: 'Chef plating over an open fire', caption: 'Fire kitchen' },
  { image: '/images/perfumery/hero.webp', alt: 'Perfume bottles on dark stone', caption: 'Night collection' },
];
---

<FadeCarousel photos={photos} />
<FadeCarousel photos={photos} variant="framed" size="sm" />
<FadeCarousel photos={photos} variant="square" size="lg" label="Our work" />`,
  },
  {
    slug: 'thumbnail-gallery-slider',
    name: 'Thumbnail Gallery Slider',
    description: "Main photo with a clickable thumbnail strip below, beside or over the image.",
    category: 'sliders',
    tags: ["gallery", "thumbnails", "product", "property", "slider"],
    featured: true,
    code: source('sliders/ThumbnailGallerySlider.astro'),
    usage: `---
import { ThumbnailGallerySlider } from 'astro-component-kit/sliders';

const photos = [
  { image: '/images/real-estate/hero.webp', alt: 'House facade at dusk' },
  { image: '/images/real-estate/valuation.webp', alt: 'Living room' },
  { image: '/images/winery/story.webp', alt: 'Cellar' },
];
---

<ThumbnailGallerySlider photos={photos} />
<ThumbnailGallerySlider photos={photos} variant="side" />
<ThumbnailGallerySlider photos={photos} variant="overlay" size="sm" />`,
  },
  {
    slug: 'ken-burns-slider',
    name: 'Ken Burns Slider',
    description: "Cinematic slideshow with slow zoom and pan, story-style progress bars and a pause button.",
    category: 'sliders',
    tags: ["slideshow", "ken burns", "autoplay", "hero", "images"],
    featured: true,
    code: source('sliders/KenBurnsSlider.astro'),
    usage: `---
import { KenBurnsSlider } from 'astro-component-kit/sliders';

const slides = [
  { image: '/images/motocross/hero.webp', kicker: 'Season 26', title: 'Built for the mud' },
  { image: '/images/gym/hero.webp', kicker: 'Train hard', title: 'Stronger every week' },
];
---

<KenBurnsSlider slides={slides} />
<KenBurnsSlider slides={slides} variant="left" size="sm" interval={5000} />
<KenBurnsSlider slides={slides} variant="none" size="lg" label="Ambient photos" />`,
  },
  {
    slug: 'coverflow-carousel',
    name: 'Coverflow Carousel',
    description: "3D coverflow carousel: the front card faces you, neighbours rotate away in perspective.",
    category: 'sliders',
    tags: ["coverflow", "3d", "carousel", "cards", "images"],
    featured: true,
    code: source('sliders/CoverflowCarousel.astro'),
    usage: `---
import { CoverflowCarousel } from 'astro-component-kit/sliders';

const items = [
  { image: '/images/festival/stage-sol.webp', title: 'Sol Stage', meta: 'Main stage' },
  { image: '/images/festival/stage-luna.webp', title: 'Luna Stage', meta: 'Electronic' },
  { image: '/images/festival/stage-bosque.webp', title: 'Bosque Stage', meta: 'Acoustic' },
];
---

<CoverflowCarousel items={items} />
<CoverflowCarousel items={items} variant="scale" size="sm" />
<CoverflowCarousel items={items} variant="flat" size="lg" />`,
  },
  {
    slug: 'stacked-cards-slider',
    name: 'Stacked Cards Slider',
    description: "Deck of stacked photo cards: Next sends the top card to the back, with fan, stack and tilt layouts.",
    category: 'sliders',
    tags: ["cards", "deck", "stack", "swipe", "slider"],
    featured: true,
    code: source('sliders/StackedCardsSlider.astro'),
    usage: `---
import { StackedCardsSlider } from 'astro-component-kit/sliders';

const cards = [
  { image: '/images/winery/hero.webp', title: 'Solera Reserva', text: 'Oak-aged red.' },
  { image: '/images/perfumery/hero.webp', title: 'Umbra Nº 3', text: 'Smoked vetiver.' },
  { image: '/images/restaurant/hero.webp', title: 'Tasting menu', text: 'Nine courses.' },
];
---

<StackedCardsSlider cards={cards} />
<StackedCardsSlider cards={cards} variant="stack" size="sm" />
<StackedCardsSlider cards={cards} variant="tilt" size="lg" />`,
  },
  {
    slug: 'filmstrip-carousel',
    name: 'Filmstrip Carousel',
    description: "35mm film strip of photo frames with sprocket holes, frame numbers and snap scrolling.",
    category: 'sliders',
    tags: ["film", "strip", "photos", "gallery", "carousel"],
    featured: true,
    code: source('sliders/FilmstripCarousel.astro'),
    usage: `---
import { FilmstripCarousel } from 'astro-component-kit/sliders';

const frames = [
  { image: '/images/fishing/hero.webp', alt: 'Angler at dawn', label: 'Lake' },
  { image: '/images/motocross/hero.webp', alt: 'Rider mid-jump', label: 'Track' },
  { image: '/images/theater/hero.webp', alt: 'Theatre curtain', label: 'Stage' },
];
---

<FilmstripCarousel frames={frames} />
<FilmstripCarousel frames={frames} variant="clean" size="lg" />
<FilmstripCarousel frames={frames} variant="contact" size="sm" />`,
  },
  {
    slug: 'split-slider',
    name: 'Split Slider',
    description: "Two-column slider with photo and text sliding in sync; numbered pager and next button.",
    category: 'sliders',
    tags: ["split", "case study", "feature", "slider", "images"],
    featured: true,
    code: source('sliders/SplitSlider.astro'),
    usage: `---
import { SplitSlider } from 'astro-component-kit/sliders';

const slides = [
  { image: '/images/architecture/hero.webp', kicker: 'Case study', title: 'Casa Ladera', text: 'A hillside home that follows the sun.', cta: 'Read the project', href: '/work/ladera' },
  { image: '/images/construction/hero.webp', kicker: 'In progress', title: 'Torre Norte', text: 'Twelve floors of timber hybrid.' },
];
---

<SplitSlider slides={slides} />
<SplitSlider slides={slides} variant="image-right" size="sm" />
<SplitSlider slides={slides} variant="overlap" size="lg" />`,
  },
  {
    slug: 'vertical-slider',
    name: 'Vertical Slider',
    description: "Vertical scroll-snap slider with a side rail of dots, numbers or lines.",
    category: 'sliders',
    tags: ["vertical", "scroll snap", "slider", "images"],
    featured: true,
    code: source('sliders/VerticalSlider.astro'),
    usage: `---
import { VerticalSlider } from 'astro-component-kit/sliders';

const slides = [
  { image: '/images/gym/hero.webp', title: 'Strength', text: 'Open 24/7.' },
  { image: '/images/fishing/hero.webp', title: 'Calm', text: 'Quiet lakes.' },
];
---

<VerticalSlider slides={slides} />
<VerticalSlider slides={slides} variant="numbers" size="sm" />
<VerticalSlider slides={slides} variant="line" size="lg" />`,
  },
  {
    slug: 'fullscreen-slider',
    name: 'Fullscreen Slider',
    description: "Viewport-height slider with huge titles, slide numbers and a progress line; slide, fade or zoom.",
    category: 'sliders',
    tags: ["fullscreen", "hero", "slider", "images"],
    featured: true,
    code: source('sliders/FullscreenSlider.astro'),
    usage: `---
import { FullscreenSlider } from 'astro-component-kit/sliders';

const slides = [
  { image: '/images/tech-event/hero.webp', title: 'Pulse Summit 2027', text: 'Four tracks, sixty speakers.' },
  { image: '/images/festival/stage-luna.webp', title: 'After dark' },
];
---

<FullscreenSlider slides={slides} size="lg" />
<FullscreenSlider slides={slides} variant="fade" />
<FullscreenSlider slides={slides} variant="zoom" size="sm" />`,
  },
  {
    slug: 'polaroid-carousel',
    name: 'Polaroid Carousel',
    description: "Row of tilted instant-photo prints with handwritten captions that straighten on hover.",
    category: 'sliders',
    tags: ["polaroid", "photos", "gallery", "carousel", "playful"],
    featured: true,
    code: source('sliders/PolaroidCarousel.astro'),
    usage: `---
import { PolaroidCarousel } from 'astro-component-kit/sliders';

const photos = [
  { image: '/images/festival/stage-bosque.webp', alt: 'Forest stage', caption: 'Bosque, Saturday' },
  { image: '/images/winery/story.webp', alt: 'Cellar', caption: 'Cellar tour' },
];
---

<PolaroidCarousel photos={photos} />
<PolaroidCarousel photos={photos} variant="cream" size="lg" />
<PolaroidCarousel photos={photos} variant="dark" size="sm" />`,
  },
  {
    slug: 'parallax-slider',
    name: 'Parallax Slider',
    description: "Horizontal card slider where each photo drifts slower than its card for a depth effect.",
    category: 'sliders',
    tags: ["parallax", "depth", "slider", "portfolio", "images"],
    featured: true,
    code: source('sliders/ParallaxSlider.astro'),
    usage: `---
import { ParallaxSlider } from 'astro-component-kit/sliders';

const slides = [
  { image: '/images/architecture/hero.webp', title: 'Casa Ladera', meta: 'Residential' },
  { image: '/images/law-firm/hero.webp', title: 'Fuero offices', meta: 'Interior' },
];
---

<ParallaxSlider slides={slides} />
<ParallaxSlider slides={slides} variant="wide" strength={28} />
<ParallaxSlider slides={slides} variant="square" size="sm" strength={0} />`,
  },
  {
    slug: 'before-after-slider',
    name: 'Before After Slider',
    description: "Drag-to-compare image slider built on a native range input (keyboard friendly).",
    category: 'sliders',
    tags: ["before after", "compare", "image", "range", "slider"],
    featured: true,
    code: source('sliders/BeforeAfterSlider.astro'),
    usage: `---
import { BeforeAfterSlider } from 'astro-component-kit/sliders';
---

<BeforeAfterSlider before="/images/construction/hero.webp" after="/images/architecture/hero.webp" />

<!-- Same photo, "before" desaturated -->
<BeforeAfterSlider before="/images/winery/hero.webp" after="/images/winery/hero.webp" filter="grayscale(1)" variant="line" beforeLabel="Original" afterLabel="Graded" />

<BeforeAfterSlider variant="pill" size="sm" start={30} />`,
  },
  {
    slug: 'lightbox-carousel',
    name: 'Lightbox Carousel',
    description: "Photo grid that opens a full-screen carousel in a native dialog, with keys, swipe and captions.",
    category: 'sliders',
    tags: ["lightbox", "gallery", "dialog", "carousel", "images"],
    featured: true,
    code: source('sliders/LightboxCarousel.astro'),
    usage: `---
import { LightboxCarousel } from 'astro-component-kit/sliders';

const photos = [
  { image: '/images/festival/hero.webp', alt: 'Crowd at the main stage', caption: 'Main stage' },
  { image: '/images/festival/stage-sol.webp', alt: 'Sunset stage', caption: 'Sol stage' },
  { image: '/images/festival/stage-luna.webp', alt: 'Night stage', caption: 'Luna stage' },
];
---

<LightboxCarousel photos={photos} />
<LightboxCarousel photos={photos} variant="mosaic" />
<LightboxCarousel photos={photos} variant="row" size="sm" label="Event photos" />`,
  },
  {
    slug: 'peek-carousel',
    name: 'Peek Carousel',
    description: "Center-mode carousel: the active slide sits in the middle while neighbours peek in, dimmed, blurred or scaled.",
    category: 'sliders',
    tags: ["center mode", "peek", "carousel", "cards", "images"],
    featured: true,
    code: source('sliders/PeekCarousel.astro'),
    usage: `---
import { PeekCarousel } from 'astro-component-kit/sliders';

const slides = [
  { image: '/images/academy/hero.webp', title: 'UX Foundations', text: '8 weeks · Beginner' },
  { image: '/images/tech-event/hero.webp', title: 'Public speaking', text: '4 weeks' },
  { image: '/images/university/hero.webp', title: 'Research methods', text: '10 weeks' },
];
---

<PeekCarousel slides={slides} />
<PeekCarousel slides={slides} variant="blur" size="sm" />
<PeekCarousel slides={slides} variant="scale" loop={false} />`,
  },
  {
    slug: 'infinite-marquee-gallery',
    name: 'Infinite Marquee Gallery',
    description: "Endless CSS marquee of photos in one to three rows running in opposite directions, with a pause button.",
    category: 'sliders',
    tags: ["marquee", "infinite", "gallery", "autoplay", "images"],
    featured: true,
    code: source('sliders/InfiniteMarqueeGallery.astro'),
    usage: `---
import { InfiniteMarqueeGallery } from 'astro-component-kit/sliders';

const photos = [
  { image: '/images/festival/hero.webp', alt: 'Festival crowd' },
  { image: '/images/winery/hero.webp', alt: 'Vineyard' },
  { image: '/images/gym/hero.webp', alt: 'Gym' },
  { image: '/images/perfumery/hero.webp', alt: 'Perfume bottles' },
];
---

<InfiniteMarqueeGallery photos={photos} />
<InfiniteMarqueeGallery photos={photos} rows={3} size="sm" speed={60} />
<InfiniteMarqueeGallery photos={photos} rows={1} variant="circle" />`,
  },
  {
    slug: 'masonry-carousel',
    name: 'Masonry Carousel',
    description: "Sideways masonry board: columns of photos with alternating heights that scroll horizontally.",
    category: 'sliders',
    tags: ["masonry", "pinterest", "gallery", "carousel", "images"],
    featured: true,
    code: source('sliders/MasonryCarousel.astro'),
    usage: `---
import { MasonryCarousel } from 'astro-component-kit/sliders';

const photos = [
  { image: '/images/perfumery/hero.webp', alt: 'Perfume bottles', title: 'Umbra' },
  { image: '/images/winery/hero.webp', alt: 'Vineyard', title: 'Solera' },
  { image: '/images/restaurant/hero.webp', alt: 'Kitchen', title: 'Lumbre' },
];
---

<MasonryCarousel photos={photos} />
<MasonryCarousel photos={photos} variant="zoom" size="sm" />
<MasonryCarousel photos={photos} variant="none" size="lg" />`,
  },
  {
    slug: 'post-carousel',
    name: 'Post Carousel',
    description: "Rail of blog post cards with cover, category, excerpt, author and reading time; card, overlay or minimal.",
    category: 'sliders',
    tags: ["blog", "posts", "articles", "carousel", "cards"],
    featured: true,
    code: source('sliders/PostCarousel.astro'),
    usage: `---
import { PostCarousel } from 'astro-component-kit/sliders';

const posts = [
  { image: '/images/restaurant/hero.webp', category: 'Food', title: 'Why we cook over oak embers', excerpt: 'Fire changes flavour.', author: 'Marta Ruiz', date: 'Nov 12', readTime: '6 min', href: '/blog/embers' },
  { image: '/images/architecture/hero.webp', category: 'Design', title: 'Designing around the winter sun', author: 'Iker Sanz', date: 'Nov 8', href: '/blog/winter-sun' },
];
---

<PostCarousel posts={posts} />
<PostCarousel posts={posts} variant="overlay" title="Editor’s picks" />
<PostCarousel posts={posts} variant="minimal" size="sm" />`,
  },
  {
    slug: 'featured-post-slider',
    name: 'Featured Post Slider',
    description: "Big featured article plus a headline list (tablist) that swaps it, with optional autoplay and progress bars.",
    category: 'sliders',
    tags: ["blog", "featured", "news", "tabs", "slider"],
    featured: true,
    code: source('sliders/FeaturedPostSlider.astro'),
    usage: `---
import { FeaturedPostSlider } from 'astro-component-kit/sliders';

const posts = [
  { image: '/images/festival/hero.webp', category: 'Music', title: 'Sonora announces its biggest line-up', excerpt: 'Sixty artists across three stages.', author: 'Clara Núñez', date: 'Nov 20', href: '/news/lineup' },
  { image: '/images/university/hero.webp', category: 'Education', title: 'Applications open for 2027', excerpt: 'New merit scholarships.', author: 'Veritas Press', date: 'Nov 15', href: '/news/2027' },
];
---

<FeaturedPostSlider posts={posts} />
<FeaturedPostSlider posts={posts} variant="bottom" interval={6000} />
<FeaturedPostSlider posts={posts} variant="overlay" size="lg" />`,
  },
  {
    slug: 'news-ticker',
    name: 'News Ticker',
    description: "Breaking-news bar with a live badge and headlines that scroll, flip one by one or sit still; pausable.",
    category: 'sliders',
    tags: ["news", "ticker", "marquee", "headlines", "breaking"],
    featured: true,
    code: source('sliders/NewsTicker.astro'),
    usage: `---
import { NewsTicker } from 'astro-component-kit/sliders';

const items = [
  { tag: 'Live', text: 'Friday pass sold out in 14 minutes', href: '/news/1' },
  { tag: 'Tech', text: 'Pulse Summit adds a fourth track', href: '/news/2' },
];
---

<NewsTicker items={items} />
<NewsTicker items={items} variant="flip" label="Update" />
<NewsTicker items={items} variant="static" size="sm" label="New" />`,
  },
  {
    slug: 'story-carousel',
    name: 'Story Carousel',
    description: "Instagram-style story rings that open a full-screen viewer with segmented progress, tap zones and pause.",
    category: 'sliders',
    tags: ["stories", "instagram", "social", "dialog", "carousel"],
    featured: true,
    code: source('sliders/StoryCarousel.astro'),
    usage: `---
import { StoryCarousel } from 'astro-component-kit/sliders';

const stories = [
  { name: 'Sonora', avatar: '/images/festival/stage-sol.webp', image: '/images/festival/hero.webp', caption: 'Doors open at 18:00' },
  { name: 'Solera', avatar: '/images/winery/hero.webp', image: '/images/winery/story.webp', caption: 'Barrel tasting tonight' },
];
---

<StoryCarousel stories={stories} />
<StoryCarousel stories={stories} variant="solid" size="lg" duration={4000} />
<StoryCarousel stories={stories} variant="square" size="sm" />`,
  },
  {
    slug: 'category-post-rail',
    name: 'Category Post Rail',
    description: "Post rail with category filter chips (pills, underline or segmented) and a live result count.",
    category: 'sliders',
    tags: ["blog", "filter", "categories", "posts", "rail"],
    featured: true,
    code: source('sliders/CategoryPostRail.astro'),
    usage: `---
import { CategoryPostRail } from 'astro-component-kit/sliders';

const posts = [
  { image: '/images/festival/stage-luna.webp', category: 'Music', title: 'Inside the Luna light show', date: 'Nov 19', href: '/blog/luna' },
  { image: '/images/restaurant/hero.webp', category: 'Food', title: 'Five fire-cooked dishes', date: 'Nov 17', href: '/blog/fire' },
];
---

<CategoryPostRail posts={posts} />
<CategoryPostRail posts={posts} variant="underline" size="sm" />
<CategoryPostRail posts={posts} variant="segmented" title="Journal" />`,
  },
  {
    slug: 'magazine-slider',
    name: 'Magazine Slider',
    description: "Editorial cover slider with an oversized italic serif headline, issue number and framed photo.",
    category: 'sliders',
    tags: ["magazine", "editorial", "covers", "slider", "typography"],
    featured: true,
    code: source('sliders/MagazineSlider.astro'),
    usage: `---
import { MagazineSlider } from 'astro-component-kit/sliders';

const issues = [
  { image: '/images/perfumery/hero.webp', issue: 'Nº 12 · Winter', title: 'The Scent of Smoke', deck: 'How perfumers bottle bonfires.', href: '/issues/12' },
  { image: '/images/winery/story.webp', issue: 'Nº 11 · Autumn', title: 'Underground', deck: 'A season inside the cellars.' },
];
---

<MagazineSlider issues={issues} />
<MagazineSlider issues={issues} variant="inverted" />
<MagazineSlider issues={issues} variant="centered" size="lg" />`,
  },
  {
    slug: 'timeline-carousel',
    name: 'Timeline Carousel',
    description: "Horizontal timeline with year markers (tablist) and a photo panel for each milestone.",
    category: 'sliders',
    tags: ["timeline", "history", "milestones", "tabs", "carousel"],
    featured: true,
    code: source('sliders/TimelineCarousel.astro'),
    usage: `---
import { TimelineCarousel } from 'astro-component-kit/sliders';

const milestones = [
  { year: '1998', title: 'A garage and two lathes', text: 'We start repairing neighbourhood bikes.', image: '/images/bike-workshop/hero.webp' },
  { year: '2014', title: 'New workshop', text: 'A 600 m² space with a paint booth.', image: '/images/construction/hero.webp' },
  { year: '2026', title: '1,000 frames', text: 'The thousandth hand-built frame.' },
];
---

<TimelineCarousel milestones={milestones} />
<TimelineCarousel milestones={milestones} variant="years" size="sm" />
<TimelineCarousel milestones={milestones} variant="cards" label="Company history" />`,
  },
  {
    slug: 'quote-slider',
    name: 'Quote Slider',
    description: "One large testimonial at a time with avatar buttons to switch person; centered, left or card.",
    category: 'sliders',
    tags: ["testimonials", "quotes", "reviews", "tabs", "slider"],
    featured: true,
    code: source('sliders/QuoteSlider.astro'),
    usage: `---
import { QuoteSlider } from 'astro-component-kit/sliders';

const quotes = [
  { quote: 'Cancellations dropped by a third.', name: 'Elena Prieto', role: 'Owner, Lumbre', avatar: '/images/restaurant/hero.webp' },
  { quote: 'Every detail was considered.', name: 'Hugo Ferrer', role: 'Director, Cota Studio' },
];
---

<QuoteSlider quotes={quotes} />
<QuoteSlider quotes={quotes} variant="left" size="lg" />
<QuoteSlider quotes={quotes} variant="card" size="sm" />`,
  },
  {
    slug: 'video-card-carousel',
    name: 'Video Card Carousel',
    description: "Video thumbnail rail with play icon, duration badge and channel; optional inline player in a native dialog.",
    category: 'sliders',
    tags: ["video", "youtube", "thumbnails", "carousel", "media"],
    featured: true,
    code: source('sliders/VideoCardCarousel.astro'),
    usage: `---
import { VideoCardCarousel } from 'astro-component-kit/sliders';

const videos = [
  { image: '/images/bike-workshop/hero.webp', title: 'Brazing a steel frame', channel: 'Biela Workshop', duration: '18:42', href: '/videos/brazing' },
  // With \`src\` the card opens an inline player instead of a link:
  { image: '/images/restaurant/hero.webp', title: 'Building an ember bed', channel: 'Lumbre', duration: '9:05', src: '/videos/embers.mp4' },
];
---

<VideoCardCarousel videos={videos} />
<VideoCardCarousel videos={videos} variant="cinema" title="Featured films" />
<VideoCardCarousel videos={videos} variant="compact" size="lg" />`,
  },
  {
    slug: 'product-carousel',
    name: 'Product Carousel',
    description: "Product rail with badge, rating, sale price and an add-to-cart button that emits product-carousel:add.",
    category: 'sliders',
    tags: ["ecommerce", "products", "shop", "carousel", "cart"],
    featured: true,
    code: source('sliders/ProductCarousel.astro'),
    usage: `---
import { ProductCarousel } from 'astro-component-kit/sliders';

const products = [
  { image: '/images/perfumery/hero.webp', name: 'Umbra Nº 3', price: 128, rating: 4.8, badge: 'Bestseller', href: '/p/umbra-3' },
  { image: '/images/winery/hero.webp', name: 'Solera Reserva 2019', price: 34, oldPrice: 42, href: '/p/reserva' },
];
---

<ProductCarousel products={products} />
<ProductCarousel products={products} variant="plain" currency="$" />
<ProductCarousel products={products} variant="tile" size="lg" title="New in" />

<script>
  document.addEventListener('product-carousel:add', (e) => console.log(e.detail));
</script>`,
  },
  {
    slug: 'logo-carousel',
    name: 'Logo Carousel',
    description: "\"Trusted by\" strip of partner logos: endless marquee, static grid or soft fade; wordmarks or your own images.",
    category: 'sliders',
    tags: ["logos", "partners", "clients", "marquee", "social proof"],
    featured: true,
    code: source('sliders/LogoCarousel.astro'),
    usage: `---
import { LogoCarousel } from 'astro-component-kit/sliders';

const logos = [
  { name: 'Northwind' },
  { name: 'Lumen', src: '/logos/lumen.svg' },
  { name: 'Driftly' },
];
---

<LogoCarousel logos={logos} />
<LogoCarousel logos={logos} variant="grid" title="Our clients" />
<LogoCarousel logos={logos} variant="fade" size="lg" />`,
  },
  {
    slug: 'team-carousel',
    name: 'Team Carousel',
    description: "Team member rail with photo, role, bio that slides up on hover/focus, and social links.",
    category: 'sliders',
    tags: ["team", "people", "about", "carousel", "cards"],
    featured: true,
    code: source('sliders/TeamCarousel.astro'),
    usage: `---
import { TeamCarousel } from 'astro-component-kit/sliders';

const members = [
  { name: 'Lucía Varela', role: 'Head chef', photo: '/team/lucia.webp', photoAlt: 'Lucía smiling in the kitchen', bio: 'Twenty years cooking over fire.', links: [{ label: 'Instagram', href: 'https://instagram.com/...' }] },
  { name: 'Andrés Molina', role: 'Frame builder', photo: '/team/andres.webp' },
];
---

<TeamCarousel members={members} />
<TeamCarousel members={members} variant="round" size="sm" />
<TeamCarousel members={members} variant="minimal" title="Our people" />`,
  },
  {
    slug: 'event-carousel',
    name: 'Event Carousel',
    description: "Upcoming events rail with date block, venue, price chip and sold-out state; localisable dates.",
    category: 'sliders',
    tags: ["events", "tickets", "calendar", "carousel", "cards"],
    featured: true,
    code: source('sliders/EventCarousel.astro'),
    usage: `---
import { EventCarousel } from 'astro-component-kit/sliders';

const events = [
  { image: '/images/festival/stage-sol.webp', date: '2027-06-18', title: 'Sonora Opening Night', venue: 'Sol Stage', price: 'From €45', href: '/events/opening' },
  { image: '/images/theater/hero.webp', date: '2027-02-04', title: 'Hamlet', venue: 'Teatro Telón', soldOut: true, href: '/events/hamlet' },
];
---

<EventCarousel events={events} />
<EventCarousel events={events} variant="side" locale="es-ES" title="Próximos eventos" />
<EventCarousel events={events} variant="ticket" size="sm" />`,
  },
  {
    slug: 'onboarding-slider',
    name: 'Onboarding Slider',
    description: "App onboarding steps with dots, Skip, Back and Get started; emits onboarding:finish.",
    category: 'sliders',
    tags: ["onboarding", "steps", "welcome", "app", "slider"],
    featured: true,
    code: source('sliders/OnboardingSlider.astro'),
    usage: `---
import { OnboardingSlider } from 'astro-component-kit/sliders';

const steps = [
  { image: '/images/saas-clinic/hero.webp', title: 'See a doctor from home', text: 'Video consultations within 15 minutes.' },
  { image: '/images/academy/hero.webp', title: 'Your history in one place', text: 'Reports and prescriptions, always private.' },
];
---

<OnboardingSlider steps={steps} finishHref="/signup" />
<OnboardingSlider steps={steps} variant="phone" />
<OnboardingSlider steps={steps} variant="split" finishLabel="Create account" />

<script>
  document.addEventListener('onboarding:finish', (e) => console.log(e.detail)); // { skipped, step }
</script>`,
  },
  {
    slug: 'range-slider',
    name: 'Range Slider',
    description: "Range input with filled track, floating value bubble, ticks and prefix/suffix; native and form-ready.",
    category: 'sliders',
    tags: ["range", "slider", "input", "form", "value"],
    featured: true,
    code: source('sliders/RangeSlider.astro'),
    usage: `---
import { RangeSlider } from 'astro-component-kit/sliders';
---

<form>
  <RangeSlider name="volume" label="Volume" value={60} />
  <RangeSlider name="budget" label="Budget" min={0} max={5000} step={100} value={1200} prefix="€" suffix="" ticks={6} variant="glass" />
  <RangeSlider name="opacity" label="Opacity" variant="minimal" size="sm" />
  <RangeSlider label="Locked" disabled />
</form>`,
  },
  {
    slug: 'dual-range-slider',
    name: 'Dual Range Slider',
    description: "Min/max range on one track with highlighted span and synced number fields; handles cannot cross.",
    category: 'sliders',
    tags: ["range", "price filter", "min max", "slider", "form"],
    featured: true,
    code: source('sliders/DualRangeSlider.astro'),
    usage: `---
import { DualRangeSlider } from 'astro-component-kit/sliders';
---

<form>
  <DualRangeSlider label="Price" min={0} max={1000} from={150} to={650} nameFrom="price_min" nameTo="price_max" />
  <DualRangeSlider label="Year" min={1990} max={2027} step={1} from={2005} to={2020} prefix="" variant="glass" size="lg" />
</form>`,
  },
  {
    slug: 'stepped-slider',
    name: 'Stepped Slider',
    description: "Slider that snaps to named stops (plans, seats, speeds) with clickable labels and a detail line.",
    category: 'sliders',
    tags: ["steps", "discrete", "pricing", "slider", "form"],
    featured: true,
    code: source('sliders/SteppedSlider.astro'),
    usage: `---
import { SteppedSlider } from 'astro-component-kit/sliders';
---

<SteppedSlider name="seats" label="Team size" value={1} />

<SteppedSlider
  name="speed"
  label="Delivery"
  variant="bars"
  value={0}
  stops={[
    { label: 'Standard', detail: '3-5 days · free' },
    { label: 'Express', detail: '24 h · €6' },
    { label: 'Same day', detail: 'Before 21:00 · €12' },
  ]}
/>`,
  },
  {
    slug: 'vertical-range-slider',
    name: 'Vertical Range Slider',
    description: "Vertical faders for volume or an equalizer bank; fader, pill or LED meter styles.",
    category: 'sliders',
    tags: ["vertical", "equalizer", "volume", "mixer", "slider"],
    featured: true,
    code: source('sliders/VerticalRangeSlider.astro'),
    usage: `---
import { VerticalRangeSlider } from 'astro-component-kit/sliders';
---

<VerticalRangeSlider />

<VerticalRangeSlider
  label="Mixer"
  variant="meter"
  min={0}
  max={100}
  suffix="%"
  channels={[
    { label: 'Mic', value: 72, name: 'mic' },
    { label: 'Music', value: 45, name: 'music' },
    { label: 'FX', value: 30, name: 'fx' },
  ]}
/>

<VerticalRangeSlider variant="pill" size="sm" label="Volume" min={0} max={100} suffix="%" channels={[{ label: 'Master', value: 80 }]} />`,
  },
  {
    slug: 'gradient-value-slider',
    name: 'Gradient Value Slider',
    description: "Slider on a colour gradient whose thumb takes the colour beneath it, plus a zone word (never colour alone).",
    category: 'sliders',
    tags: ["gradient", "temperature", "color", "slider", "form"],
    featured: true,
    code: source('sliders/GradientValueSlider.astro'),
    usage: `---
import { GradientValueSlider } from 'astro-component-kit/sliders';
---

<GradientValueSlider name="temp" />

<GradientValueSlider
  name="hue"
  label="Hue"
  variant="spectrum"
  min={0}
  max={360}
  step={1}
  value={200}
  suffix="°"
  zones={[{ upTo: 60, label: 'Red–yellow' }, { upTo: 180, label: 'Green–cyan' }, { upTo: 300, label: 'Blue–violet' }, { upTo: 360, label: 'Magenta' }]}
/>

<GradientValueSlider variant="mono" size="sm" label="Intensity" min={0} max={10} step={1} value={4} suffix="" zones={[{ upTo: 3, label: 'Low' }, { upTo: 7, label: 'Medium' }, { upTo: 10, label: 'High' }]} />`,
  },
  {
    slug: 'satisfaction-slider',
    name: 'Satisfaction Slider',
    description: "0-10 NPS / feedback slider with an SVG face that morphs from sad to happy and a word for each score.",
    category: 'sliders',
    tags: ["nps", "feedback", "rating", "survey", "slider"],
    featured: true,
    code: source('sliders/SatisfactionSlider.astro'),
    usage: `---
import { SatisfactionSlider } from 'astro-component-kit/sliders';
---

<form>
  <SatisfactionSlider name="nps" />
  <SatisfactionSlider name="visit" variant="scale" question="How was your visit today?" lowLabel="Bad" highLabel="Great" />
  <SatisfactionSlider name="support" variant="minimal" size="sm" value={9} question="Rate our support" />
</form>`,
  },
  {
    slug: 'knob-slider',
    name: 'Knob Slider',
    description: "Rotary dial (role=\"slider\") you drag, scroll or move with the keyboard; arc, notch or dotted styles.",
    category: 'sliders',
    tags: ["knob", "dial", "rotary", "audio", "slider"],
    featured: true,
    code: source('sliders/KnobSlider.astro'),
    usage: `---
import { KnobSlider } from 'astro-component-kit/sliders';
---

<div style="display:flex;gap:2rem">
  <KnobSlider label="Cutoff" name="cutoff" />
  <KnobSlider label="Resonance" variant="notch" value={30} />
  <KnobSlider label="Gain" variant="dots" min={-12} max={12} step={0.5} value={3} suffix="dB" size="lg" />
</div>`,
  },
];
