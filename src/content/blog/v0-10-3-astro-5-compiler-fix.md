---
title: 'v0.10.3: Astro 5 Compiler Fix in PulseSpeakers'
description: 'astro-component-kit 0.10.3 fixes an Astro 5 CompilerError caused by an HTML comment inside a JSX conditional expression in PulseSpeakers.astro. Thanks to @mikionakajima for reporting issue #1.'
date: '2026-12-10'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## What's fixed in 0.10.3

**astro-component-kit 0.10.3** is a patch release that fixes an Astro 5 compilation error when importing components from the root `astro-component-kit` entry point.

```bash
npm install astro-component-kit@0.10.3
```

### Fixed: `CompilerError: Unexpected token` in `app/PulseSpeakers.astro:48:7`

`PulseSpeakers.astro` had an HTML comment (`<!-- Track Filter Tabs -->`) directly inside a `{!featuredOnly && (...)}` conditional expression. While newer Astro compilers tolerated it, Astro 5's compiler rejects HTML comments inside JavaScript expressions and threw a `CompilerError` even when importing other components from the root barrel.

- Moved the HTML comment outside the `{!featuredOnly && (...)}` block in `src/components/lib/app/PulseSpeakers.astro`.
- Audited all remaining `.astro` files under `src/components/lib/` to confirm there are no other misplaced HTML comments inside expressions.

## Thank you

Special thanks to **[@mikionakajima](https://github.com/mikionakajima)** for reporting this in [issue #1](https://github.com/konstantinWDK/astro-components/issues/1) and pinpointing the exact line!
