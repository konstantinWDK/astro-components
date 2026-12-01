---
title: 'v0.9.0: слайдеры и карусели (38 компонентов) и hero-изображения в 17 шаблонах'
description: 'astro-component-kit 0.9.0 добавляет категорию Sliders & Carousels с 38 компонентами (фотокарусели, карусели записей и ползунки диапазона) и сгенерированные hero-изображения для 17 шаблонов, а CLI теперь копирует изображения, которые использует компонент.'
date: '2026-12-01'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Что нового в 0.9.0

**astro-component-kit 0.9.0** добавляет целую категорию **Sliders & Carousels** и дарит 17 шаблонам настоящие hero-фотографии. Для обновления не нужно менять код.

```bash
npm install astro-component-kit@0.9.0
```

## Слайдеры и карусели: 38 новых компонентов

Новая категория доступна как `astro-component-kit/sliders` и имеет собственный раздел в [каталоге компонентов](/components/). Все компоненты работают с клавиатурой и касанием, имеют заметные кольца фокуса и следуют тому же дизайну на токенах с приоритетом тёмной темы, что и остальная библиотека. На каждой странице документации есть несколько живых примеров.

- **17 фотокаруселей** — `HeroSlider`, `CoverflowCarousel`, `FadeCarousel`, `KenBurnsSlider`, `ParallaxSlider`, `FilmstripCarousel`, `LightboxCarousel`, `ThumbnailGallerySlider`, `BeforeAfterSlider`, `InfiniteMarqueeGallery`, `PolaroidCarousel` и другие.
- **14 каруселей контента и записей** — `PostCarousel`, `FeaturedPostSlider`, `CategoryPostRail`, `MagazineSlider`, `ProductCarousel`, `TeamCarousel`, `QuoteSlider`, `TimelineCarousel`, `LogoCarousel`, `NewsTicker` и другие.
- **7 ползунков диапазона** — `RangeSlider`, `DualRangeSlider`, `VerticalRangeSlider`, `SteppedSlider`, `GradientValueSlider`, `KnobSlider` и `SatisfactionSlider`.

MCP-сервер тоже знает о новой категории: в нём есть подсказки для поиска и пути импорта, поэтому ваш ИИ-ассистент сможет находить и использовать эти компоненты.

## Hero-изображения в 17 шаблонах

В семнадцати шаблонах теперь есть сгенерированные фотографии: hero-изображение и, в некоторых случаях, редакционное, не более четырёх на шаблон.

- У каждой секции есть необязательный проп `image` с путём по умолчанию. Передайте `image=""`, чтобы вернуть прежний дизайн.
- Изображение лежит под полупрозрачной вуалью цвета фона темы, поэтому работает и в светлой, и в тёмной теме.
- Шаблон фестиваля получил hero и три фото сцен; у недвижимости и винодельни по два изображения.

Скрипты генерации (`scripts/generate-images.mjs` и манифесты в `scripts/image-manifests/`) лежат в репозитории, а `GEMINI_API_KEY` описан в `.env.example`. Он используется только на сервере.

## CLI и пакет

- `npx astro-component-kit add` теперь копирует в ваш проект файлы из `/images/`, на которые ссылается компонент, чтобы шаблон выглядел так же, как в превью.
- В пакет включена папка `public/images/`.

## Попробуйте

Изучите [компоненты](/components/), [шаблоны](/templates/) и [changelog](https://github.com/konstantinWDK/astro-components/blob/main/CHANGELOG.md).
