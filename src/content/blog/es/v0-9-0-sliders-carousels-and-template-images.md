---
title: 'v0.9.0: Sliders y carruseles (38 componentes) e imágenes hero en 17 plantillas'
description: 'astro-component-kit 0.9.0 añade la categoría Sliders & Carousels con 38 componentes (carruseles de fotos, carruseles de entradas y controles de rango) e imágenes hero generadas para 17 plantillas, y el CLI ahora copia las imágenes que usa un componente.'
date: '2026-12-01'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Novedades de la 0.9.0

**astro-component-kit 0.9.0** añade una categoría completa, **Sliders & Carousels**, y da a 17 plantillas fotografía hero real. Actualizar no requiere cambios en tu código.

```bash
npm install astro-component-kit@0.9.0
```

## Sliders y carruseles: 38 componentes nuevos

La nueva categoría está disponible como `astro-component-kit/sliders` y tiene su propia sección en el [catálogo de componentes](/components/). Todos funcionan con teclado y táctil, tienen anillos de foco visibles y siguen el mismo diseño con tokens y modo oscuro primero del resto de la librería. Cada página de documentación muestra varios ejemplos en vivo.

- **17 carruseles de fotos** — `HeroSlider`, `CoverflowCarousel`, `FadeCarousel`, `KenBurnsSlider`, `ParallaxSlider`, `FilmstripCarousel`, `LightboxCarousel`, `ThumbnailGallerySlider`, `BeforeAfterSlider`, `InfiniteMarqueeGallery`, `PolaroidCarousel` y más.
- **14 carruseles de contenido y entradas** — `PostCarousel`, `FeaturedPostSlider`, `CategoryPostRail`, `MagazineSlider`, `ProductCarousel`, `TeamCarousel`, `QuoteSlider`, `TimelineCarousel`, `LogoCarousel`, `NewsTicker` y más.
- **7 controles de rango** — `RangeSlider`, `DualRangeSlider`, `VerticalRangeSlider`, `SteppedSlider`, `GradientValueSlider`, `KnobSlider` y `SatisfactionSlider`.

El servidor MCP también conoce la nueva categoría: incluye pistas de búsqueda y rutas de importación, así que tu asistente de IA puede encontrarlos y usarlos.

## Imágenes hero en 17 plantillas

Diecisiete plantillas incluyen ahora fotografía generada: una imagen hero y, en algunos casos, una editorial, con un máximo de cuatro por plantilla.

- Cada sección tiene una prop opcional `image` con una ruta por defecto. Pasa `image=""` para volver al diseño anterior.
- La imagen va bajo un velo teñido con el fondo del tema, así que funciona en claro y oscuro.
- La plantilla de festival recibe un hero y tres fotos de escenarios; inmobiliaria y bodega, dos imágenes cada una.

Los scripts de generación (`scripts/generate-images.mjs` y los manifiestos de `scripts/image-manifests/`) están en el repositorio, y `GEMINI_API_KEY` está documentada en `.env.example`. Solo se usa en el servidor.

## CLI y paquete

- `npx astro-component-kit add` ahora copia a tu proyecto los archivos de `/images/` que referencia un componente, para que la plantilla se vea igual que en la vista previa.
- El paquete incluye `public/images/`.

## Pruébalo

Explora los [componentes](/components/), las [plantillas](/templates/) y el [changelog](https://github.com/konstantinWDK/astro-components/blob/main/CHANGELOG.md).
