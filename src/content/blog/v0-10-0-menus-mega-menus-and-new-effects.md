---
title: 'v0.10.0: A New Menus Category, Four Mega Menus and 24 New Effects'
description: 'astro-component-kit 0.10.0 adds a Menus category with four keyboard-accessible mega menus, plus glass and holographic cards, new buttons and loaders, progress indicators, text effects, backgrounds and a liquid orb. No new dependencies.'
date: '2026-12-03'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## What's new in 0.10.0

**astro-component-kit 0.10.0** adds a new **Menus** category and a batch of visual components, all with zero extra dependencies. Upgrading needs no code changes.

```bash
npm install astro-component-kit@0.10.0
```

## Menus: four mega menus

Import them from `astro-component-kit/menus` and pass your own data through the `menus` prop.

- `MegaMenuColumns`: columns of icon links plus an optional featured card.
- `MegaMenuTabs`: a vertical category list; hovering a category swaps the links on the right.
- `MegaMenuShowcase`: a shop-style menu with link columns and large gradient tiles (no images needed).
- `MegaMenuDocs`: a documentation menu with live filtering, badges and a quick-links footer.

They follow the disclosure pattern: click, Enter or Space opens a panel, hover opens it on devices that support it, Escape closes it and returns focus, and the arrow keys move between items. Closed panels are `inert`. Below 861px they become an accordion.

The menus share `MegaMenuShell` and `MegaMenuItem`. When you copy one into your project, copy those two files plus `menu-icons.ts` and `menu-types.ts` next to it.

## 24 new effects

- **Cards:** `RainGlassCard`, `LiquidGlassCard`, `AuroraBorderCard`, `SpotlightCard`, `HoloCard`, `FlipCard`.
- **Buttons:** `JellyButton`, `FireworksButton`, `HoldToConfirmButton`.
- **Loaders and progress:** `TideLoader`, `HourglassLoader`, `ChompLoader`, `LiquidProgress`, `SegmentedRingProgress`.
- **Text:** `InkText`, `BloomText`, `AuraText`, `ThermalText`.
- **Backgrounds and orbs:** `AuroraBackground`, `GrainGradientBackground`, `DotGridSpotlightBackground`, `BeamsBackground`, `MeshOrbsBackground`, `LiquidOrb`.

Everything uses the design tokens, supports `variant` and `size` where it makes sense, respects `prefers-reduced-motion`, and keeps decorative layers out of the accessibility tree.

## MCP

The MCP server lists the new `menus` category, and returns install notes for components that need helper files.
