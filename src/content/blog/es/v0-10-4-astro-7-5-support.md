---
title: 'v0.10.4: compatibilidad verificada con Astro 7.5 (manteniendo soporte para Astro 5 y 6)'
description: 'astro-component-kit 0.10.4 actualiza y audita los 869 componentes y 35 plantillas bajo Astro 7.5 (compilador Rust, Vite 8 / Rolldown y Sätteri), garantizando cero roturas para proyectos en Astro 5 y Astro 6.'
date: '2026-12-10'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Novedades de la 0.10.4

**astro-component-kit 0.10.4** ya está auditada y verificada al 100% con **Astro 7.5.0** — incluyendo el compilador `.astro` estricto en Rust, **Vite 8 + Rolldown** y el motor Markdown **Sätteri** — manteniendo **cero cambios que rompan proyectos** en **Astro 5** o **Astro 6**.

```bash
npm install astro-component-kit@0.10.4
```

## Auditoría con Astro 7.5 en los 869 componentes y 35 plantillas

Astro 7 trae cambios profundos en su núcleo, entre ellos un compilador `.astro` en Rust más estricto (que ya no tolera etiquetas mal cerradas o anidadas), el empaquetador Vite 8 / Rolldown y `compressHTML: 'jsx'`.

Hemos actualizado el entorno a `astro@7.5.0`, `@astrojs/sitemap@3.7.7` y `@astrojs/check@0.9.12` y ejecutado la validación completa (`registry:check`, `astro check` sobre 1.704 archivos y `astro build --timings` de las 4.081 páginas):

- **0 errores y 0 warnings** en todos los componentes, secciones y plantillas bajo el compilador Rust de Astro 7.5.
- **Bundling mucho más rápido**: el bundle de prerender bajó de ~39s a **22,2s** y el bundle cliente de ~4,5s a **1,22s** gracias a Vite 8 / Rolldown.
- **Content Collections al día**: migrada la importación de `z` en `src/content.config.ts` desde el export deprecado de `astro:content` a `astro/zod`.
- **Poda de CSS memorizada**: caché en `astro.config.mjs` para evitar re-analizar bloques `<style>` repetidos durante el build estático.

## Sin roturas para usuarios en Astro 5 y Astro 6

Actualizar `astro-component-kit` a la `0.10.4` **no rompe nada** si tu proyecto sigue en Astro 5 o Astro 6:

- `peerDependencies.astro` se mantiene en `>=5.0.0` (compatible con Astro 5, 6 y 7).
- `engines.node` se mantiene en `>=22.12.0` para no generar avisos en entornos Astro 5/6 con Node 22.12+ *(ten en cuenta que Astro 7.4+ exige Node `>=22.23.4` por su lado)*.
- Todos los componentes dentro de `src/components/lib/` solo usan APIs universales de Astro (`astro/types` y `astro:components`), sin ninguna dependencia exclusiva de Astro 7.
