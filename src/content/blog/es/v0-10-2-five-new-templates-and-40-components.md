---
title: 'v0.10.2: cinco plantillas nuevas, 40 componentes interactivos y catálogo ordenado por novedad'
description: 'astro-component-kit 0.10.2 incorpora cinco plantillas multipágina con identidad propia — KLANGWERK, FORMA FOUNDRY, KISSA PRESS, COTA 3000 y TALA ROASTERS —, 40 componentes interactivos sin dependencias, orden más reciente primero en /templates y soporte completo en MCP.'
date: '2026-12-08'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Novedades de la 0.10.2

**astro-component-kit 0.10.2** amplía la librería hasta **35 plantillas multipágina completas** y **869 componentes registrados** con cinco nuevas plantillas de autor: cada una tiene su propio sistema visual, cero dependencia de imágenes de stock y herramientas interactivas reales sin dependencias adicionales en tiempo de ejecución.

```bash
npm install astro-component-kit@0.10.2
```

## Cinco plantillas nuevas (29 páginas, 40 componentes)

- **KLANGWERK (`synth-lab`)**: laboratorio de sintetizadores modulares de estética industrial *Dieter Rams / Braun* (6 páginas). Incluye secuenciador real Web Audio de 16 pasos (`SynthSequencer`), osciloscopio SVG en vivo (`SynthHero`), catálogo Eurorack con calculadora de rack de 84 HP y consumo ±12V (`SynthModuleGrid`), patchbay SVG interactivo de 5 módulos (`SynthPatchbay`), hoja técnica (`SynthSpecSheet`) y registro de firmware STM32 (`SynthFirmwareLog`).
- **FORMA FOUNDRY (`type-foundry`)**: fundición tipográfica independiente en clave editorial suiza brutalista (5 páginas). Incluye titular monumental editable en vivo (`TypeHero`), probador de especímenes (`TypeSpecimenTester`), inspector anatómico de glifos a 220px con guías SVG (`TypeGlyphInspector`), calculadora de licencias perpetuas (`TypeLicenseCalculator`), catálogo expandible (`TypeFamilyCatalog`) y archivo En Uso en CSS/SVG puro (`TypeInUseGallery`).
- **KISSA PRESS (`vinyl-kissa`)**: sello independiente de vinilos, planta de prensado y listening bar japonés (6 páginas). Incluye portadas con faja *obi* bermellón y vinilo de 12" deslizable (`VinylHero`), tocadiscos interactivo cara A/B con cambio 33⅓/45 RPM y audio Web Audio (`VinylTurntablePreview`), explorador de cubetas sincronizado (`VinylCrateBrowser`), presupuestador de tiradas en vinilo (`VinylPressingCalculator`) y reserva de cabina Hi-Fi (`VinylListeningBar`).
- **COTA 3000 (`alpine-atlas`)**: atlas topográfico alpino y guía de refugios de montaña de estética cartográfica suiza (6 páginas). Incluye hero con mapa de curvas de nivel SVG y coordenadas UTM (`TopoHero`), perfil altimétrico SVG interactivo (`TopoElevationProfile`), índice de rutas SAC T2–T5 (`TopoRouteIndex`), tablón de estado de refugios (`TopoRefugeBoard`), calculadora ultraligera de peso de mochila (`TopoPackCalculator`) y tabla de hitos con tiempos SAC/Munter (`TopoWaypointTable`).
- **TALA ROASTERS (`coffee-roastery`)**: tostador de café de especialidad y Brew Lab con estética de packaging nórdico (6 páginas). Incluye hero estilo etiqueta de micro-lote (`RoastHero`), radar sensorial hexagonal SVG de 6 ejes (`RoastFlavorMatrix`), calculadora de ratio y temporizador real paso a paso para V60/AeroPress/Chemex/Espresso (`RoastBrewTimer`), tarjetas de lotes con sello de origen (`RoastLotCards`), libro de transparencia *farm-gate* (`RoastTransparencyLedger`) y configurador de suscripción (`RoastSubscriptionBuilder`).

Todas incluyen tema claro calibrado y modo oscuro dedicado, contraste WCAG AA, navegación por teclado y exports directos desde `astro-component-kit/templates/<slug>`.

## Mejoras en catálogo y MCP

- **Plantillas más nuevas primero**: `/templates` muestra ahora las plantillas recién añadidas al principio en los tres idiomas (`en`, `es`, `ru`).
- **Servidor MCP**: las 5 nuevas plantillas y los 40 componentes quedan indexados y documentados en `list_templates`, `get_template` y `search_components`.
