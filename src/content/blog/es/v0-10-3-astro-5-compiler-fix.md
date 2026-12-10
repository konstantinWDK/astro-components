---
title: 'v0.10.3: corrección de error de compilación en Astro 5 (PulseSpeakers)'
description: 'astro-component-kit 0.10.3 corrige un CompilerError en Astro 5 causado por un comentario HTML dentro de una expresión condicional JSX en PulseSpeakers.astro. Gracias a @mikionakajima por reportar la incidencia #1.'
date: '2026-12-10'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Qué se corrige en la 0.10.3

**astro-component-kit 0.10.3** es una versión parche que soluciona un error de compilación en proyectos con **Astro 5** al importar componentes desde el punto de entrada raíz `astro-component-kit`.

```bash
npm install astro-component-kit@0.10.3
```

### Corregido: `CompilerError: Unexpected token` en `app/PulseSpeakers.astro:48:7`

`PulseSpeakers.astro` contenía un comentario HTML (`<!-- Track Filter Tabs -->`) directamente dentro de la expresión condicional `{!featuredOnly && (...)}`. Aunque versiones más recientes del compilador lo toleran, el compilador de Astro 5 rechaza comentarios HTML dentro de expresiones JavaScript y lanzaba un `CompilerError` incluso al importar otros componentes desde el barrel raíz.

- Movido el comentario HTML fuera del bloque `{!featuredOnly && (...)}` en `src/components/lib/app/PulseSpeakers.astro`.
- Auditados todos los archivos `.astro` de `src/components/lib/` para confirmar que no quedaba ningún otro comentario HTML mal ubicado dentro de expresiones.

## Agradecimientos

Muchas gracias a **[@mikionakajima](https://github.com/mikionakajima)** por reportar la incidencia en el [issue #1](https://github.com/konstantinWDK/astro-components/issues/1) y señalar la línea exacta del problema.
