---
title: 'v0.9.0: Sliders & Carousels (38 Components) and Hero Images in 17 Templates'
description: 'astro-component-kit 0.9.0 adds a new Sliders & Carousels category with 38 components (photo carousels, post rails and range inputs) and generated hero images for 17 templates, and the CLI now copies the images a component uses.'
date: '2026-12-01'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## What's new in 0.9.0

**astro-component-kit 0.9.0** adds a whole new category, **Sliders & Carousels**, and gives 17 templates real hero photography. Upgrading needs no code changes.

```bash
npm install astro-component-kit@0.9.0
```

## Sliders & Carousels: 38 new components

The new category is available as `astro-component-kit/sliders` and has its own section in the [components catalog](/components/). Every component works with keyboard and touch, has visible focus rings and follows the same token-based, dark-mode-first design as the rest of the library. Each docs page shows several live examples.

- **17 photo carousels** — `HeroSlider`, `CoverflowCarousel`, `FadeCarousel`, `KenBurnsSlider`, `ParallaxSlider`, `FilmstripCarousel`, `LightboxCarousel`, `ThumbnailGallerySlider`, `BeforeAfterSlider`, `InfiniteMarqueeGallery`, `PolaroidCarousel` and more.
- **14 content and post carousels** — `PostCarousel`, `FeaturedPostSlider`, `CategoryPostRail`, `MagazineSlider`, `ProductCarousel`, `TeamCarousel`, `QuoteSlider`, `TimelineCarousel`, `LogoCarousel`, `NewsTicker` and more.
- **7 range inputs** — `RangeSlider`, `DualRangeSlider`, `VerticalRangeSlider`, `SteppedSlider`, `GradientValueSlider`, `KnobSlider` and `SatisfactionSlider`.

The MCP server knows the new category too: search hints and import paths are included, so your AI assistant can find and use them.

## Hero images in 17 templates

Seventeen templates now ship with generated photography: a hero image and, in a few cases, an editorial one, with at most four per template.

- Each section has an optional `image` prop with a default path. Pass `image=""` to go back to the previous design.
- The image sits under a scrim tinted with the theme background, so it works in light and dark.
- The festival template gets a hero plus three stage photos; real estate and winery get two images each.

The generation scripts (`scripts/generate-images.mjs` and the manifests in `scripts/image-manifests/`) are in the repository, and `GEMINI_API_KEY` is documented in `.env.example`. It is only used server-side.

## CLI and package

- `npx astro-component-kit add` now copies the `/images/` files a component references into your project, so the template looks the same as the preview.
- The package ships `public/images/`.

## Try it

Browse the [components](/components/), the [templates](/templates/) and the [changelog](https://github.com/konstantinWDK/astro-components/blob/main/CHANGELOG.md).
