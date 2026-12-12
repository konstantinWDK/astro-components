---
title: 'Liquid Glass Components for Astro: Glass That Bends the Page Behind It'
description: 'A new Liquid Glass category for astro-component-kit: real refraction at the rim, colour fringes, a moving highlight and gel-like springs. Nine accessible, zero-dependency components with live previews right in this note.'
date: '2026-12-12'
tag: 'New Category'
heroImage: '/galaxy-bg.svg'
---

The kit has a new category: **Liquid Glass**. These are not the usual frosted panels. The glass **bends the page behind it**: lines curve as they reach the rim, colours split into a thin fringe, and a highlight follows the pointer. Press a button and it bulges; drag it and it stretches like gel before springing back.

Every component is live at the end of this note. There is also a dedicated [Liquid Glass landing page](/liquid-glass/) and the [category page](/components/liquid-glass/).

```astro
---
import { LiquidGlass, LiquidGlassButton, LiquidGlassSwitch } from 'astro-component-kit/liquid-glass';
---

<LiquidGlass variant="clear" radius="xl" interactive>
  <LiquidGlassSwitch label="Wi-Fi" checked />
  <LiquidGlassButton variant="tinted">Continue</LiquidGlassButton>
</LiquidGlass>
```

## What is in the category

| Component | What it does |
| --- | --- |
| `LiquidGlass` | The base surface: any element can become a lens. `clear`, `tinted` and `frost` variants. |
| `LiquidGlassButton` | Swells under the pointer, bulges on press, stretches like gel when dragged. Renders a link when `href` is set. |
| `LiquidGlassCard` | Glass panel with a heading, optional demo orbs and a pointer highlight. |
| `LiquidGlassBadge` | One-word pill with a band of light flowing through it. |
| `LiquidGlassTabs` | ARIA tabs whose selection is a glass lens gliding on a spring. |
| `LiquidGlassSwitch` | Native switch whose knob turns into a clear lens as it crosses the track. |
| `LiquidGlassCheckbox` | Native checkbox under a cap of clear glass, with indeterminate state. |
| `LiquidOrb` | Decorative orb whose silhouette morphs like a drop of liquid. |
| `LiquidProgress` | Progress bar with a rippling liquid front. |

## How the glass works

- **Refraction.** Each element gets its own displacement map, painted for its exact size and corner radius. Near the rim the page behind is pushed outward like through a thick lens; red, green and blue are bent by slightly different amounts, which gives the colour fringe.
- **Motion.** Damped springs drive every reaction, so the glass never jumps: it swells, bulges and stretches, then settles.
- **Sharp on any screen.** Each glass element gets its own compositing layer, so the refraction covers the whole element on Retina and HiDPI displays too.
- **Nested lenses.** The tab lens, the switch knob and the checkbox cap sit beside their track instead of inside it, so they bend both the control and the page behind it.

## Accessibility and fallbacks

Underneath the glass are native buttons, links, checkboxes and ARIA tabs with full keyboard support and visible focus rings. Text keeps at least 4.5:1 contrast. `prefers-reduced-motion` turns off the springs, `prefers-reduced-transparency` swaps the glass for a solid surface, and forced-colours mode gets plain borders.

> Refraction runs in Chromium-based browsers (Chrome, Edge, Arc, Brave, Opera). Safari and Firefox show the same components as frosted glass, with all motion and interaction intact.

## Available in the MCP server

The MCP server reads the same registry as the docs, so `search_components`, `get_component` and `get_component_code` return all nine Liquid Glass components with their `astro-component-kit/liquid-glass` import. Ask your AI assistant for "a liquid glass settings panel" and it can find and use them.
