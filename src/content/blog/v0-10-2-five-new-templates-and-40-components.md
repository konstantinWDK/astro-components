---
title: 'v0.10.2: Five Original Templates, 40 Interactive Components and Newest-First Catalog'
description: 'astro-component-kit 0.10.2 ships five distinct multi-page templates — KLANGWERK, FORMA FOUNDRY, KISSA PRESS, COTA 3000 and TALA ROASTERS — with 40 zero-dependency interactive components, newest-first template ordering and updated MCP metadata.'
date: '2026-12-08'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## What's new in 0.10.2

**astro-component-kit 0.10.2** expands the library to **35 complete multi-page templates** and **869 registered components** with five brand-new, high-craft templates — each built with its own visual system, zero stock-photo placeholders and real client-side interactive tools with no extra runtime dependencies.

```bash
npm install astro-component-kit@0.10.2
```

## Five new templates (29 pages, 40 new components)

- **KLANGWERK (`synth-lab`)**: Dieter Rams / Braun industrial modular synthesizer & audio hardware lab (6 pages). Includes a working zero-dependency Web Audio API 16-step sequencer (`SynthSequencer`), live SVG oscilloscope hero (`SynthHero`), Eurorack catalog with 84 HP / ±12V power calculator (`SynthModuleGrid`), interactive 5-module SVG patchbay (`SynthPatchbay`), engineering spec sheet (`SynthSpecSheet`) and STM32 firmware changelog (`SynthFirmwareLog`).
- **FORMA FOUNDRY (`type-foundry`)**: Swiss brutalist independent type foundry (5 pages). Features a live `contenteditable` monumental display hero (`TypeHero`), variable specimen workbench (`TypeSpecimenTester`), 220px glyph anatomy inspector with SVG metric lines (`TypeGlyphInspector`), perpetual font licensing calculator (`TypeLicenseCalculator`), expandable Swiss family index (`TypeFamilyCatalog`) and pure-CSS/SVG In-Use poster archive (`TypeInUseGallery`).
- **KISSA PRESS (`vinyl-kissa`)**: Japanese Jazz Kissa record label, pressing plant & listening bar (6 pages). Ships vertical vermilion *obi*-strip sleeves with slide-out 12" vinyl (`VinylHero`), an interactive Side A/B turntable preview with 33⅓/45 RPM speed switch and Web Audio ambient preview (`VinylTurntablePreview`), synced crate browser (`VinylCrateBrowser`), vinyl pressing run estimator (`VinylPressingCalculator`) and Hi-Fi listening booth reservation (`VinylListeningBar`).
- **COTA 3000 (`alpine-atlas`)**: Swiss alpine topographic trail atlas & mountain refuge guide (6 pages). Includes a contour-map hero with multi-massif UTM telemetry (`TopoHero`), interactive SVG elevation profile scrubber (`TopoElevationProfile`), SAC T2–T5 route directory (`TopoRouteIndex`), live mountain refuge status board (`TopoRefugeBoard`), ultralight gram/kg/oz pack weight calculator (`TopoPackCalculator`) and SAC/Munter pacing itinerary table (`TopoWaypointTable`).
- **TALA ROASTERS (`coffee-roastery`)**: Nordic specialty coffee roastery & brew lab (6 pages). Includes a micro-lot bag hero (`RoastHero`), interactive 6-axis hexagonal SVG sensory radar (`RoastFlavorMatrix`), working pour-over ratio calculator & live stage timer for V60/AeroPress/Chemex/Espresso (`RoastBrewTimer`), origin-stamped bag cards (`RoastLotCards`), farm-gate EUR/kg price transparency ledger (`RoastTransparencyLedger`) and subscription builder (`RoastSubscriptionBuilder`).

Every template ships both a calibrated light theme and a dedicated dark mode, full WCAG AA contrast, keyboard navigation and subpath exports (`astro-component-kit/templates/<slug>`).

## Catalog & MCP improvements

- **Newest-first templates catalog**: `/templates` now displays the newest templates at the top across all locales (`en`, `es`, `ru`).
- **MCP server**: All 5 new templates and 40 new components are indexed and documented in `list_templates`, `get_template` and `search_components`.
