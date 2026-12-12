---
title: 'Componentes Liquid Glass para Astro: cristal que curva la página que tiene detrás'
description: 'Nueva categoría Liquid Glass en astro-component-kit: refracción real en el borde, halo de color, un brillo que sigue al puntero y muelles como de gel. Nueve componentes accesibles y sin dependencias, con previews en vivo en esta misma nota.'
date: '2026-12-12'
tag: 'Nueva categoría'
heroImage: '/galaxy-bg.svg'
---

El kit estrena categoría: **Liquid Glass**. No son los paneles esmerilados de siempre. El cristal **curva la página que tiene detrás**: las líneas se doblan al llegar al borde, los colores se separan en un halo fino y un brillo sigue al puntero. Pulsa un botón y se abomba; arrástralo y se estira como gel antes de volver a su sitio.

Todos los componentes están en vivo al final de esta nota. También hay una [landing dedicada a Liquid Glass](/es/liquid-glass/) y la [página de la categoría](/es/components/liquid-glass/).

```astro
---
import { LiquidGlass, LiquidGlassButton, LiquidGlassSwitch } from 'astro-component-kit/liquid-glass';
---

<LiquidGlass variant="clear" radius="xl" interactive>
  <LiquidGlassSwitch label="Wi-Fi" checked />
  <LiquidGlassButton variant="tinted">Continuar</LiquidGlassButton>
</LiquidGlass>
```

## Qué incluye la categoría

| Componente | Qué hace |
| --- | --- |
| `LiquidGlass` | La superficie base: cualquier elemento puede ser una lente. Variantes `clear`, `tinted` y `frost`. |
| `LiquidGlassButton` | Se hincha bajo el puntero, se abomba al pulsar y se estira como gel al arrastrarlo. Con `href` se renderiza como enlace. |
| `LiquidGlassCard` | Panel de cristal con título, orbes de demo opcionales y brillo que sigue al puntero. |
| `LiquidGlassBadge` | Píldora de una palabra con una banda de luz que la atraviesa. |
| `LiquidGlassTabs` | Pestañas ARIA cuya selección es una lente de cristal que se desliza con un muelle. |
| `LiquidGlassSwitch` | Switch nativo cuyo botón se convierte en una lente clara al recorrer la pista. |
| `LiquidGlassCheckbox` | Checkbox nativo bajo una tapa de cristal, con estado indeterminado. |
| `LiquidOrb` | Orbe decorativo cuya silueta cambia como una gota de líquido. |
| `LiquidProgress` | Barra de progreso con un frente líquido ondulante. |

## Cómo funciona el cristal

- **Refracción.** Cada elemento tiene su propio mapa de desplazamiento, pintado a la medida exacta de su tamaño y su radio. Cerca del borde la página se empuja hacia fuera como a través de una lente gruesa; rojo, verde y azul se desvían un poco distinto, y de ahí sale el halo de color.
- **Movimiento.** Muelles amortiguados controlan cada reacción, así que el cristal nunca salta: se hincha, se abomba, se estira y se asienta.
- **Nítido en cualquier pantalla.** Cada elemento de cristal tiene su propia capa de composición, así que la refracción cubre el elemento entero también en pantallas Retina y HiDPI.
- **Lentes anidadas.** La lente de las pestañas, el botón del switch y la tapa del checkbox van al lado de su pista y no dentro, así curvan tanto el control como la página de detrás.

## Accesibilidad y alternativas

Debajo del cristal hay botones, enlaces, checkboxes y pestañas ARIA nativos, con teclado completo y anillos de foco visibles. El texto mantiene un contraste de al menos 4.5:1. `prefers-reduced-motion` desactiva los muelles, `prefers-reduced-transparency` cambia el cristal por una superficie sólida y el modo de colores forzados muestra bordes simples.

> La refracción funciona en navegadores basados en Chromium (Chrome, Edge, Arc, Brave, Opera). Safari y Firefox muestran los mismos componentes como cristal esmerilado, con todo el movimiento y la interacción.

## Disponible en el servidor MCP

El servidor MCP lee el mismo registro que la documentación, así que `search_components`, `get_component` y `get_component_code` devuelven los nueve componentes Liquid Glass con su import `astro-component-kit/liquid-glass`. Pide a tu asistente de IA "un panel de ajustes liquid glass" y podrá encontrarlos y usarlos.
