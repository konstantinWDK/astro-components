---
title: 'v0.9.2: 22 primitivas nuevas, 4 secciones y una plantilla de librería de componentes'
description: 'astro-component-kit 0.9.2 añade 22 primitivas de uso diario (menú desplegable, diálogo de confirmación, hover card, cambio de tema, bloque de código, índice y más), cuatro secciones y Tessera UI, una plantilla para publicar tu propia librería de componentes.'
date: '2026-12-03'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Novedades de la 0.9.2

**astro-component-kit 0.9.2** añade las primitivas pequeñas de uso diario que se necesitan en cualquier proyecto y que todavía no tenía la librería. También incluye una plantilla para publicar tu propia librería de componentes. Actualizar no requiere cambios en tu código.

```bash
npm install astro-component-kit@0.9.2
```

## 22 primitivas nuevas

Todas siguen las mismas convenciones que el resto del kit:

- `class` y atributos nativos;
- tokens de diseño;
- áreas táctiles de 44 px;
- anillo de foco visible;
- soporte de teclado.

Cada página de documentación muestra varios ejemplos en vivo.

- **Botones:**
  - `ButtonGroup`: acciones segmentadas, también solo con icono y en vertical.
  - `ToggleButton`: botón de dos estados con `aria-pressed`.
  - `ThemeToggle`: oscuro / claro / sistema como icono, interruptor o segmentos; pone `data-theme` y recuerda la elección.
- **Formularios:**
  - `InputGroup`: prefijo, sufijo, icono y acción integrada, como Copiar o Buscar.
  - `FormField`: etiqueta, insignia Opcional/Obligatorio, descripción, contador en vivo y error accesible.
  - `SwatchGroup`: muestras de color y estampado para variantes y filtros.
- **Overlays:**
  - `AlertDialog`: confirmaciones de acciones destructivas, con Cancelar enfocado primero y una frase opcional que hay que escribir para confirmar.
  - `HoverCard`: vistas previas que se abren al pasar el ratón y al enfocar con el teclado.
  - `DropdownMenu`: atajos, grupos, elementos marcables y búsqueda por letra.
- **Feedback:**
  - `AnnouncementBanner`: recuerda el cierre en cada campaña.
  - `AttachmentList`: miniaturas de imagen y filas de documento, con progreso de subida y estado de error.
- **Datos:**
  - `Avatar`: iniciales de respaldo y estado de presencia.
  - `ListItem`
  - `PriceTag`: formatea con Intl e incluye el precio anterior de forma que los lectores de pantalla lo lean bien.
  - `Collapsible`
  - `VideoPlayer`: controles propios y atajos de teclado.
- **Navegación:** `TableOfContents`, que crea la lista a partir de los encabezados del artículo y resalta la sección que estás leyendo.
- **Layout:** `AspectRatio`, `Separator`, `ResizablePanels` (el tirador también se mueve con las flechas) y `Marquee` (tiene botón de pausa).
- **Tipografía:** `CodeSnippet`, resaltado con el Shiki integrado de Astro, con pestañas de archivo, líneas destacadas y botón de copiar.

## Cuatro secciones nuevas

- `LinkInBioSection`
- `DocsArticleSection`: página de documentación a tres columnas.
- `ContentSplitSection`
- `ServicesCardsSection`

## Nueva plantilla: Tessera UI

`astro-component-kit/templates/component-library` es una web completa para una librería de UI o un sistema de diseño. Tiene cinco páginas:

- **Inicio:** el hero está hecho con componentes reales del kit, que cambian de color al elegir un acento.
- **Catálogo:** búsqueda ⌘K, chips de categoría y pequeñas vistas previas dibujadas.
- **Documentación de un componente:** pestañas Vista/Código, instalación, tabla de props, notas de accesibilidad e índice "En esta página".
- **Precios:** cambio de facturación mensual/anual.
- **Changelog:** se puede filtrar por tipo de cambio.

No necesita imágenes e incluye tema oscuro y un tema claro ajustado. [Abre la vista previa](/preview/component-library/).

## Adiós a las barras laterales de acento

Los estados activo y seleccionado se marcaban con una barra de color a un lado, y ese estilo ya no está en la librería. La navegación, los índices, las pestañas verticales, las citas, los toasts y las tarjetas de horarios usan ahora un fondo tintado o un borde fino completo.

## MCP

El servidor MCP lista las nuevas primitivas, sus eventos (`dropdown-menu:select`, `alert-dialog:confirm`, `theme-toggle:change`…), la plantilla `component-library` y nuevos ejemplos de import.
