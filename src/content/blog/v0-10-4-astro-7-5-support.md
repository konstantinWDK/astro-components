---
title: 'Astro 7.5 Is Out: What Changed with Rust & Vite 8, and How astro-component-kit 0.10.4 Adapts Without Breaking Astro 5 or 6'
description: 'Astro 7.5 lands with a Rust .astro compiler, Vite 8 + Rolldown, portable build output and a Rust image engine. Here is what actually matters for your projects, how we audited all 869 components and 35 templates, and live previews you can test right inside this post.'
date: '2026-12-10'
tag: 'News & Release'
heroImage: '/galaxy-bg.svg'
---

**Astro 7.5** has officially arrived — capping off the biggest architectural leap in Astro’s history since v2. Moving to **Rust** across the `.astro` compiler, bundler (**Vite 8 + Rolldown**), Markdown pipeline (**Sätteri**), and image service dramatically changes how fast Astro sites build and how strictly templates are checked.

With **`astro-component-kit@0.10.4`**, we didn’t just bump a version number: we ran all **869 components**, **35 multi-page templates** and **4,081 documentation pages** through Astro 7.5’s strict Rust compiler — while making sure **nothing breaks** for teams still shipping on **Astro 5** or **Astro 6**.

```bash
npm install astro-component-kit@0.10.4
```

---

## What’s actually new in Astro 7.5 (and the 7.x jump)

If you’re coming from Astro 5 or 6, here is what really matters in day-to-day work:

- **Strict Rust `.astro` compiler (7.0+):** Replaces the legacy Go compiler. It is faster, but no longer silently forgives malformed nesting or unclosed tags — bad markup now surfaces immediately at build time instead of causing subtle hydration or layout bugs in production.
- **Vite 8 + Rolldown & Sätteri Markdown (7.0+):** Both the bundler and Markdown/MDX pipeline now run in Rust. In our own 4,081-page docs build, the **prerender bundle dropped from ~39s to 22.2s (~2× faster)** and the **client bundle dropped from ~4.5s to 1.22s (3.7× faster)**.
- **Portable Build Output (new in 7.5):** Build once in CI and deploy `dist/` to any directory or server without rebuilding — server entrypoints resolve relative paths instead of hardcoding build-machine paths.
- **Rust image service `@astrojs/image-napi` (new in 7.5):** Optional Rust-powered image optimization, alongside separated build-time vs. runtime image services (7.4).
- **Content Collections at scale (new in 7.5):** Experimental *Storage Drivers* keep huge collections out of RAM, and *Collection Metadata* lets integrations inspect collection descriptors cleanly.
- **Custom Server Islands prefix (new in 7.5)** & **`astro build --timings` (7.4):** Profile every phase, plugin, and slowest page straight from the terminal.
- **Stricter defaults to watch out for:** Inline whitespace now follows JSX rules (`compressHTML: 'jsx'`), `src/fetch.ts` is reserved for Advanced Routing, and Astro 7.4+ raises its minimum Node.js version to **`>=22.23.4`**.

---

## How `astro-component-kit` adapted (and what it means for you)

When a framework moves to a stricter compiler, UI libraries are usually the first thing to break. We audited the entire library across three dimensions:

1. **Zero errors across 869 components & 35 templates:** Every `.astro` file in `src/components/lib/` compiled cleanly under Astro 7.5’s Rust compiler and `astro check` (`1,704` files checked, **0 errors, 0 warnings**).
2. **Astro 5 & 6 users stay 100% safe:** Combined with the `v0.10.3` Astro 5 compiler fix in `PulseSpeakers.astro`, every component in the npm package imports **only** universal Astro APIs (`astro/types` and `astro:components`). No Astro-7-only APIs leak into your project.
3. **Faster docs & builds:** We migrated `src/content.config.ts` from the deprecated `z` export in `astro:content` to `astro/zod`, upgraded the docs workspace to `astro@7.5.0`, and memoized our post-build scoped CSS pruner (which trims **~2 GB** of unused CSS across our 4,081 static docs pages).

| Your Astro version | `astro-component-kit@0.10.4` | Node requirement | Breaking changes? |
|---|---|---|---|
| **Astro 5.x** | Fully supported (`>=5.0.0`) | `>=22.12.0` | None — works out of the box |
| **Astro 6.x** | Fully supported (`>=5.0.0`) | `>=22.12.0` | None — drop-in upgrade |
| **Astro 7.0 – 7.5** | Verified on Rust compiler & Vite 8 | `>=22.23.4` *(Astro 7.4+)* | None — 0 errors across all 869 components |

---

## Quick upgrade guide for your own project

### Staying on Astro 5 or 6?
Just update the library — no config changes needed:

```bash
npm install astro-component-kit@0.10.4
```

### Ready to upgrade your site to Astro 7.5?
1. Make sure your Node.js version is **`22.23.4` or higher** (`node -v`).
2. Run Astro’s official upgrade CLI:
   ```bash
   npx @astrojs/upgrade
   ```
3. If you use Content Collections, change `import { z } from 'astro:content'` to `import { z } from 'astro/zod'`.
4. Run `npx astro build --timings` to check for any unclosed HTML tags flagged by the new Rust compiler and see where your build spends time.

> **Tip:** Prefer subpath imports like `import { RainGlassCard } from 'astro-component-kit/cards'` or `import { SynthHomePage } from 'astro-component-kit/templates/synth-lab'` for even faster dev startup under Vite 8.
