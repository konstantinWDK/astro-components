---
title: 'Astro Components Builder: Compose Pages Visually and Export a Real Astro Project'
description: 'A visual page builder for astro-component-kit. Pick from more than 870 real components, edit text, props and colours on the page, and export a ready-to-run Astro project with only the components you used.'
date: '2026-12-13'
tag: 'New Tool'
heroImage: '/galaxy-bg.svg'
---

The kit now has a visual builder: **[builder.astrocomponents.dev](https://builder.astrocomponents.dev)**. You compose a page from the library's real components, change their text, props and colours right on the page, and export a **ready-to-run Astro project** as a ZIP.

![The builder with the SaaS landing page example open: component palette on the left, the live page in the middle, properties on the right](/images/notes/builder-editor.webp)

## What you see is what you export

The preview is not a mock-up. Every page is rendered on the server by Astro itself, with the same components and the same scoped CSS that end up in your project. When the page looks right in the builder, it looks the same after `npm run build`.

## Building a page

- **Palette.** More than 870 components in three tabs: Sections (heroes, pricing, testimonials, CTAs…), Elements (buttons, forms, cards…) and Apps & data (dashboards, charts, tables…). Search by name, or hover any item to see it really rendered in a small preview window.
- **Examples.** Start from a finished page, such as a SaaS landing, a product launch, a waitlist, an agency site or a developer portfolio. Change anything, then export.
- **Several pages.** Each page has its own path and is exported to `src/pages/<path>.astro`.
- **Moving things.** Drag a component by its tab: it snaps between its neighbours and the page reflows live. The Layers panel handles nesting. Right-click to duplicate, copy, paste, move or delete. Ctrl+C, Ctrl+V, Ctrl+D, Del and undo / redo work too.
- **Device previews.** Switch the canvas between desktop, tablet and mobile widths.

## Editing content

- **On the page.** Double-click any text, link or image in the preview and type. If the value comes from a prop, the builder updates that prop. Otherwise it records a content edit and writes it into an edited copy of the component when you export.
- **Properties panel.** Every prop is typed from the component's source, with enums, defaults and slots. Lists and objects (slides, plans, FAQs…) get a structured editor where you add, remove and reorder items. "Edit as JSON" is there for power users.
- **Colours.** The Colours popover retunes the whole site with presets and fine controls, and is exported as `src/styles/theme.css`. Any single component can override them too.

## The export

The ZIP is a plain Astro 5 project:

- Only the components you used, copied as source in the shadcn style, so there is **no runtime dependency** on the kit.
- The design tokens and base styles, your `theme.css`, default images, `package.json` and a README.
- An `ack.json` file, so you can reopen the project in the builder later.

You choose how to take it:

| Mode | What you get |
| --- | --- |
| Complete project | A new Astro project. Run `npm run build` and upload `dist/` anywhere. |
| Add to my project | Only the `src/` files, to drop into an Astro 5+ project you already have. Nothing of yours is overwritten. |

The export can also add what a host needs: `netlify.toml` for Netlify, a Dockerfile with nginx for Coolify, Fly or a VPS, or settings for GitHub Pages. The dialog lists the minimum requirements for each option.

## Safe by design

Every document is checked on the server before it is rendered or exported. Unknown components and props are dropped, values are coerced to the schema, and size and depth are capped. The exporter only reads files from the library.

## In your language

The builder's interface is in English, Spanish and Russian. Component descriptions and category names follow the language you pick, using the same translations as this site.

Open it at **[builder.astrocomponents.dev](https://builder.astrocomponents.dev)**, pick an example, and have a page exported in a few minutes.
