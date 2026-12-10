---
title: 'v0.10.4: Full Astro 7.5 Compatibility (While Keeping Astro 5 & 6 Support)'
description: 'astro-component-kit 0.10.4 upgrades and audits all 869 components and 35 templates under Astro 7.5 (Rust compiler, Vite 8 / Rolldown, Sätteri), while guaranteeing zero breaking changes for projects on Astro 5 and Astro 6.'
date: '2026-12-10'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## What's new in 0.10.4

**astro-component-kit 0.10.4** is now audited and verified against **Astro 7.5.0** — including Astro 7's strict Rust `.astro` compiler, **Vite 8 + Rolldown**, and the **Sätteri** Markdown pipeline — with **zero breaking changes** for existing projects running **Astro 5** or **Astro 6**.

```bash
npm install astro-component-kit@0.10.4
```

## Astro 7.5 audit across all 869 components & 35 templates

Astro 7 introduced major under-the-hood changes, notably a stricter Rust `.astro` compiler that rejects unclosed or malformed tags that previous versions quietly tolerated, plus Vite 8 / Rolldown bundling and `compressHTML: 'jsx'`.

We upgraded the repository to `astro@7.5.0`, `@astrojs/sitemap@3.7.7`, and `@astrojs/check@0.9.12` and ran the full suite (`registry:check`, `astro check` across 1,704 files, and a full `astro build --timings` of all 4,081 pages):

- **0 errors, 0 warnings** across every component, section and template under the Astro 7.5 Rust compiler.
- **Faster bundling**: prerender bundle dropped from ~39s to **22.2s** and client bundle dropped from ~4.5s to **1.22s** with Vite 8 / Rolldown.
- **Content schema cleanup**: migrated `src/content.config.ts` from the deprecated `z` export in `astro:content` to `astro/zod`.
- **Memoized CSS pruner**: cached inline `<style>` analysis in `astro.config.mjs` to further accelerate static builds.

## Safe for Astro 5 and Astro 6 users

Upgrading `astro-component-kit` to `0.10.4` will **not** break projects still on Astro 5 or Astro 6:

- `peerDependencies.astro` stays `>=5.0.0` (compatible with Astro 5, 6 and 7).
- `engines.node` stays `>=22.12.0` so Astro 5/6 users on Node 22.12+ get zero engine warnings (note that Astro 7.4+ itself requires Node `>=22.23.4`).
- Every component inside `src/components/lib/` only imports universal Astro APIs (`astro/types` and `astro:components`) — no Astro-7-only APIs are required to consume the library.
