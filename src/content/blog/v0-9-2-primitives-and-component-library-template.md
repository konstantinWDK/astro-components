---
title: 'v0.9.2: 22 New Primitives, 4 Sections and a Component Library Template'
description: 'astro-component-kit 0.9.2 adds 22 everyday primitives (dropdown menu, alert dialog, hover card, theme toggle, code snippet, table of contents and more), four sections, and Tessera UI, a template for publishing your own component library.'
date: '2026-12-03'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## What's new in 0.9.2

**astro-component-kit 0.9.2** fills the gaps between the bigger components: the small, everyday primitives you reach for in every project. It also adds a template for publishing your own component library. Upgrading needs no code changes.

```bash
npm install astro-component-kit@0.9.2
```

## 22 new primitives

Every one follows the same conventions as the rest of the kit:

- `class` plus native attributes;
- design tokens;
- 44px targets;
- visible focus rings;
- keyboard support.

Each docs page shows several live examples.

- **Buttons:**
  - `ButtonGroup`: segmented actions, including icon-only and vertical.
  - `ToggleButton`: a two-state button with `aria-pressed`.
  - `ThemeToggle`: dark / light / system as an icon, a switch or segments; it sets `data-theme` and remembers the choice.
- **Forms:**
  - `InputGroup`: prefix, suffix, icon and an inline Copy or Search action.
  - `FormField`: label, Optional/Required badge, description, live counter and an accessible error.
  - `SwatchGroup`: colour and pattern swatches for product variants and filters.
- **Overlays:**
  - `AlertDialog`: destructive confirmations with Cancel focused first and an optional type-to-confirm phrase.
  - `HoverCard`: rich previews that open on hover and on keyboard focus.
  - `DropdownMenu`: shortcuts, groups, checkable items and type-ahead.
- **Feedback:**
  - `AnnouncementBanner`: dismissal is remembered for each campaign.
  - `AttachmentList`: image tiles and document rows with upload progress and error states.
- **Data:**
  - `Avatar`: initials fallback and presence.
  - `ListItem`
  - `PriceTag`: formatted with Intl, with a compare-at price that screen readers read correctly.
  - `Collapsible`
  - `VideoPlayer`: custom controls and keyboard shortcuts.
- **Navigation:** `TableOfContents`, which builds its list from the headings of your article and highlights the section you are reading.
- **Layout:** `AspectRatio`, `Separator`, `ResizablePanels` (the handle also works with the arrow keys) and `Marquee` (it has a pause button).
- **Typography:** `CodeSnippet`, highlighted with Astro's built-in Shiki, with file tabs, highlighted lines and a copy button.

## Four new sections

- `LinkInBioSection`
- `DocsArticleSection`: a three-column docs page.
- `ContentSplitSection`
- `ServicesCardsSection`

## New template: Tessera UI

`astro-component-kit/templates/component-library` is a complete website for a UI library or design system. It has five pages:

- **Home:** the hero is made of real kit components, and they change colour when you pick an accent.
- **Catalogue:** ⌘K search, category chips and small drawn previews.
- **Component docs:** Preview/Code tabs, installation, a props table, accessibility notes and an "On this page" index.
- **Pricing:** a monthly/yearly switch.
- **Changelog:** filterable by type of change.

It needs no images and ships a dark theme and a tuned light theme. [Open the live preview](/preview/component-library/).

## No more side accent bars

Active and selected states used to be marked with a coloured bar on one side, and that look is gone from the library. Navigation, the TOCs, vertical tabs, quotes, toasts and schedule cards now use a tinted background or a full thin border.

## MCP

The MCP server lists the new primitives, their events (`dropdown-menu:select`, `alert-dialog:confirm`, `theme-toggle:change`…), the `component-library` template and new import examples.
