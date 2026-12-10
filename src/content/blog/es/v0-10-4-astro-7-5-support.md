---
title: 'Astro 7.5 ya está aquí: qué trae el salto a Rust y Vite 8, y cómo se adapta astro-component-kit 0.10.4 sin romper Astro 5 ni 6'
description: 'Astro 7.5 llega con compilador .astro en Rust, Vite 8 + Rolldown, builds portables y motor de imágenes en Rust. Te contamos qué cambia de verdad para tus proyectos, cómo hemos auditado los 869 componentes y 35 plantillas, y previews en vivo para probarlos aquí mismo.'
date: '2026-12-10'
tag: 'Noticias y Release'
heroImage: '/galaxy-bg.svg'
---

**Astro 7.5** ya es oficial y consolida el mayor salto de arquitectura de Astro desde la v2. La transición a **Rust** en el compilador `.astro`, el empaquetador (**Vite 8 + Rolldown**), el motor Markdown (**Sätteri**) y el servicio de imágenes cambia tanto la velocidad de compilación como el rigor con el que se validan tus plantillas.

Con **`astro-component-kit@0.10.4`** no nos hemos limitado a subir un número de versión: hemos pasado los **869 componentes**, las **35 plantillas multipágina** y las **4.081 páginas de documentación** por el compilador estricto en Rust de Astro 7.5, asegurando al mismo tiempo **cero roturas** para quienes siguen trabajando en **Astro 5** o **Astro 6**.

```bash
npm install astro-component-kit@0.10.4
```

---

## Qué trae de verdad Astro 7.5 (y el salto de la serie 7.x)

Si vienes de Astro 5 o 6, estas son las novedades que más notarás en el día a día:

- **Compilador `.astro` estricto en Rust (7.0+):** sustituye al antiguo compilador en Go. Además de ser más rápido, ya no perdona silenciosamente etiquetas sin cerrar ni anidamientos rotos: cualquier error de HTML sale a la luz al compilar en lugar de provocar fallos raros en producción.
- **Vite 8 + Rolldown y Sätteri para Markdown (7.0+):** tanto el bundler como el procesado de Markdown/MDX pasan a Rust. En nuestra propia web de 4.081 páginas, el **bundle de prerender bajó de ~39s a 22,2s (~2× más rápido)** y el **bundle de cliente de ~4,5s a 1,22s (3,7× más rápido)**.
- **Portable Build Output (nuevo en 7.5):** puedes compilar una sola vez en CI y desplegar `dist/` en otra carpeta o servidor distinto sin recompilar, porque las rutas internas ya son relativas al punto de entrada.
- **Servicio de imágenes en Rust `@astrojs/image-napi` (nuevo en 7.5):** optimización nativa en Rust, además de poder separar el servicio de imágenes de build y el de runtime (7.4).
- **Content Collections a gran escala (nuevo en 7.5):** *Storage Drivers* experimentales para no cargar colecciones gigantes en RAM y *Collection Metadata* para inspeccionar colecciones mediante descriptores.
- **Prefijo propio para Server Islands (7.5) y `astro build --timings` (7.4):** ahora puedes ver desde la terminal en qué fase, plugin o página exacta se va el tiempo de tu build.
- **Detalles a tener en cuenta al migrar:** los espacios entre elementos inline siguen reglas JSX (`compressHTML: 'jsx'`), `src/fetch.ts` queda reservado para *Advanced Routing* y Astro 7.4+ sube el requisito mínimo de Node.js a **`>=22.23.4`**.

---

## Cómo hemos adaptado `astro-component-kit` (sin romper nada en versiones anteriores)

Cuando un framework introduce un compilador más estricto, las librerías de UI suelen ser las primeras en fallar. Por eso hemos auditado toda la librería en tres frentes:

1. **Cero errores en 869 componentes y 35 plantillas:** cada archivo `.astro` de `src/components/lib/` ha pasado el compilador Rust de Astro 7.5 y `astro check` (`1.704` archivos analizados, **0 errores y 0 warnings**).
2. **Compatibilidad total con Astro 5 y 6:** sumado al fix de `PulseSpeakers.astro` de la `v0.10.3` para Astro 5, todos los componentes publicados en npm usan **únicamente** APIs universales (`astro/types` y `astro:components`). Ninguna API exclusiva de Astro 7 se filtra a tu proyecto.
3. **Documentación y builds más rápidos:** migramos `src/content.config.ts` del export deprecado `z` en `astro:content` a `astro/zod`, actualizamos el entorno a `astro@7.5.0` y memorizamos nuestro podador de CSS scoped en `astro.config.mjs` (que elimina **~2 GB** de CSS innecesario en las 4.081 páginas estáticas).

| Tu versión de Astro | `astro-component-kit@0.10.4` | Requisito de Node | ¿Cambios que rompan? |
|---|---|---|---|
| **Astro 5.x** | Compatible (`>=5.0.0`) | `>=22.12.0` | Ninguno — funciona tal cual |
| **Astro 6.x** | Compatible (`>=5.0.0`) | `>=22.12.0` | Ninguno — actualización directa |
| **Astro 7.0 – 7.5** | Auditado en Rust + Vite 8 | `>=22.23.4` *(Astro 7.4+)* | Ninguno — 0 errores en los 869 componentes |

---

## Guía rápida para tu proyecto

### ¿Sigues en Astro 5 o 6?
Solo actualiza el paquete; no tienes que cambiar configuración ni imports:

```bash
npm install astro-component-kit@0.10.4
```

### ¿Quieres dar el salto a Astro 7.5?
1. Comprueba que tienes Node **`22.23.4` o superior** (`node -v`).
2. Ejecuta el actualizador oficial de Astro:
   ```bash
   npx @astrojs/upgrade
   ```
3. Si usas Content Collections, cambia `import { z } from 'astro:content'` por `import { z } from 'astro/zod'`.
4. Lanza `npx astro build --timings` para verificar si el nuevo compilador Rust detecta alguna etiqueta HTML mal cerrada en tu proyecto y medir el rendimiento real de tu build.

> **Consejo:** usar imports por subpath como `import { RainGlassCard } from 'astro-component-kit/cards'` o `import { SynthHomePage } from 'astro-component-kit/templates/synth-lab'` hace que `astro dev` arranque aún más rápido con Vite 8.
