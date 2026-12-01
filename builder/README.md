# Astro Components Kit — Visual Builder

Compose pages from the kit's ~765 real components, edit their props, and **export a ready-to-run
Astro project** (ZIP). Runs as its own small Node server because previews are rendered by Astro
itself — what you see is exactly what the exported project renders.

```bash
cd builder && npm install
npm run dev          # http://localhost:4400
```

## How it works

```
editor (index.astro + scripts/editor.ts)
  │  JSON document { pages: [{ path, nodes: [{ slug, props, text, children }] }], theme }
  ├─ POST /canvas       → server-rendered page (real components, real scoped CSS) → preview iframe
  ├─ GET  /api/schema   → component catalog + typed props (palette & property panel)
  └─ POST /api/export   → ZIP: pages, only the components used (+ their local imports),
                          tokens/base styles, theme.css, default images, package.json, README, ack.json
```

* **Schema** — `npm run schema` regenerates `src/data/schema.json` from the registry and the real
  `.astro` sources (props, enums, defaults, slots). Re-run it after adding/changing components.
* **Safety** — every document is sanitized server-side (`lib/doc.ts`): unknown components/props are
  dropped, values coerced to the schema, size/depth capped. The exporter only reads files under the library.
* **Exported project** — plain Astro 5: components are copied as source (shadcn-style), no runtime
  dependency on the kit. `ack.json` is included so the project can be reopened in the builder.

## Deploy

`Dockerfile.builder` (repo root) builds and runs it. Env: `PORT` (default 4400), `ACK_ROOT` (library root).

## Known limits (MVP)

* Previews load the kit's CSS for all components (~3.5 MB, cached) — Astro includes the styles of every
  lazily-imported component in the page.
* Props typed as arbitrary TypeScript (callbacks, generics) are edited as JSON or not at all.
* Drag & drop: palette → canvas and layer reordering. Nesting works for components with a default slot.
