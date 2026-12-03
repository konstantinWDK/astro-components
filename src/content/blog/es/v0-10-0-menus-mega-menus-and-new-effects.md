---
title: 'v0.10.0: nueva categoría Menús, cuatro mega menús y 24 efectos nuevos'
description: 'astro-component-kit 0.10.0 añade la categoría Menús con cuatro mega menús accesibles por teclado, además de tarjetas de cristal y holográficas, botones y loaders nuevos, indicadores de progreso, efectos de texto, fondos y un orbe líquido. Sin dependencias nuevas.'
date: '2026-12-03'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Novedades de la 0.10.0

**astro-component-kit 0.10.0** añade la nueva categoría **Menús** y un lote de componentes visuales, todos sin dependencias adicionales. Actualizar no requiere cambios en tu código.

```bash
npm install astro-component-kit@0.10.0
```

## Menús: cuatro mega menús

Impórtalos desde `astro-component-kit/menus` y pasa tus propios datos con la prop `menus`.

- `MegaMenuColumns`: columnas de enlaces con icono y una tarjeta destacada opcional.
- `MegaMenuTabs`: lista vertical de categorías; al pasar sobre una cambian los enlaces de la derecha.
- `MegaMenuShowcase`: menú de tienda con columnas de enlaces y teselas grandes con degradado (sin imágenes).
- `MegaMenuDocs`: menú de documentación con filtro en vivo, badges y un pie de enlaces rápidos.

Siguen el patrón de divulgación: clic, Enter o Espacio abren un panel, el hover lo abre en dispositivos que lo soportan, Escape lo cierra y devuelve el foco, y las flechas mueven entre elementos. Los paneles cerrados son `inert`. Por debajo de 861px se convierten en un acordeón.

Los menús comparten `MegaMenuShell` y `MegaMenuItem`. Al copiar uno a tu proyecto, copia esos dos archivos y también `menu-icons.ts` y `menu-types.ts` a su lado.

## 24 efectos nuevos

- **Tarjetas:** `RainGlassCard`, `LiquidGlassCard`, `AuroraBorderCard`, `SpotlightCard`, `HoloCard`, `FlipCard`.
- **Botones:** `JellyButton`, `FireworksButton`, `HoldToConfirmButton`.
- **Loaders y progreso:** `TideLoader`, `HourglassLoader`, `ChompLoader`, `LiquidProgress`, `SegmentedRingProgress`.
- **Texto:** `InkText`, `BloomText`, `AuraText`, `ThermalText`.
- **Fondos y orbes:** `AuroraBackground`, `GrainGradientBackground`, `DotGridSpotlightBackground`, `BeamsBackground`, `MeshOrbsBackground`, `LiquidOrb`.

Todo usa los tokens de diseño, admite `variant` y `size` donde tiene sentido, respeta `prefers-reduced-motion` y deja las capas decorativas fuera del árbol de accesibilidad.

## MCP

El servidor MCP lista la nueva categoría `menus` y devuelve notas de instalación para los componentes que necesitan archivos auxiliares.
