---
title: 'Astro Components Builder: compón páginas visualmente y exporta un proyecto Astro real'
description: 'Un constructor visual de páginas para astro-component-kit. Elige entre más de 870 componentes reales, edita textos, props y colores sobre la propia página y exporta un proyecto Astro listo para usar, solo con los componentes que hayas usado.'
date: '2026-12-13'
tag: 'Nueva herramienta'
heroImage: '/galaxy-bg.svg'
---

El kit ya tiene un constructor visual: **[builder.astrocomponents.dev](https://builder.astrocomponents.dev)**. Compones una página con los componentes reales de la librería, cambias sus textos, props y colores directamente sobre la página y exportas un **proyecto Astro listo para usar** en un ZIP.

![El builder con el ejemplo de landing SaaS abierto: paleta de componentes a la izquierda, la página en vivo en el centro y las propiedades a la derecha](/images/notes/builder-editor.webp)

## Lo que ves es lo que exportas

La vista previa no es una maqueta. Cada página la renderiza en el servidor el propio Astro, con los mismos componentes y el mismo CSS con ámbito que acaban en tu proyecto. Si la página se ve bien en el builder, se verá igual después de `npm run build`.

## Construir una página

- **Paleta.** Más de 870 componentes en tres pestañas: Secciones (heroes, precios, testimonios, CTAs…), Elementos (botones, formularios, tarjetas…) y Apps y datos (dashboards, gráficos, tablas…). Busca por nombre o pasa el ratón por encima de cualquiera para verlo renderizado de verdad en una pequeña ventana.
- **Ejemplos.** Empieza desde una página terminada, como una landing SaaS, un lanzamiento de producto, una lista de espera, la web de una agencia o un portfolio de desarrollador. Cambia lo que quieras y exporta.
- **Varias páginas.** Cada página tiene su propia ruta y se exporta a `src/pages/<ruta>.astro`.
- **Mover cosas.** Arrastra un componente por su pestaña: encaja entre sus vecinos y la página se recoloca en directo. El panel de Capas sirve para anidar. Con clic derecho puedes duplicar, copiar, pegar, mover o borrar. También funcionan Ctrl+C, Ctrl+V, Ctrl+D, Supr y deshacer / rehacer.
- **Vista por dispositivo.** Cambia el lienzo entre escritorio, tablet y móvil.

## Editar el contenido

- **Sobre la página.** Haz doble clic en cualquier texto, enlace o imagen de la vista previa y escribe. Si el valor viene de una prop, el builder actualiza esa prop. Si no, guarda una edición de contenido y la escribe en una copia editada del componente al exportar.
- **Panel de propiedades.** Cada prop se tipa a partir del código del componente, con enums, valores por defecto y slots. Las listas y objetos (slides, planes, FAQs…) tienen un editor estructurado para añadir, quitar y reordenar elementos. "Editar como JSON" sigue ahí para usuarios avanzados.
- **Colores.** El panel Colores reajusta toda la web con presets y controles finos, y se exporta como `src/styles/theme.css`. Cada componente puede sobrescribirlos por su cuenta.

## La exportación

El ZIP es un proyecto Astro 5 normal:

- Solo los componentes que has usado, copiados como código fuente al estilo shadcn, así que **no depende del kit en tiempo de ejecución**.
- Los tokens de diseño y estilos base, tu `theme.css`, imágenes por defecto, `package.json` y un README.
- Un archivo `ack.json` para poder volver a abrir el proyecto en el builder más adelante.

Tú eliges cómo llevártelo:

| Modo | Qué obtienes |
| --- | --- |
| Proyecto completo | Un proyecto Astro nuevo. Ejecuta `npm run build` y sube `dist/` donde quieras. |
| Añadir a mi proyecto | Solo los archivos de `src/`, para meterlos en un proyecto Astro 5+ que ya tengas. No se sobrescribe nada tuyo. |

La exportación también puede añadir lo que necesita cada hosting: `netlify.toml` para Netlify, un Dockerfile con nginx para Coolify, Fly o un VPS, o la configuración para GitHub Pages. El diálogo muestra los requisitos mínimos de cada opción.

## Seguro por diseño

Cada documento se revisa en el servidor antes de renderizarlo o exportarlo. Los componentes y props desconocidos se descartan, los valores se ajustan al esquema y el tamaño y la profundidad tienen límite. El exportador solo lee archivos de la librería.

## En tu idioma

La interfaz del builder está en inglés, español y ruso. Las descripciones de los componentes y los nombres de las categorías siguen el idioma que elijas, con las mismas traducciones que esta web.

Ábrelo en **[builder.astrocomponents.dev](https://builder.astrocomponents.dev)**, elige un ejemplo y en unos minutos tendrás una página exportada.
