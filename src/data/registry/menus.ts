// src/data/registry/menus.ts
import type { ComponentDoc } from './types';
import { source } from './sources';

export const menus: ComponentDoc[] = [
  {
    slug: 'mega-menu-columns',
    name: 'Mega Menu Columns',
    description: 'Classic SaaS mega menu: wide panels with columns of icon links and an optional featured card.',
    category: 'menus',
    tags: ["menu","mega-menu","navigation","columns"],
    featured: true,
    code: source('menus/MegaMenuColumns.astro'),
    usage: `---
import { MegaMenuColumns } from 'astro-component-kit/menus';
---

<MegaMenuColumns />

<!-- Pass your own items: <MegaMenuColumns menus={[{ label: 'Products', ... }]} /> -->`,
    installation: {
      manual: 'Copy MegaMenuColumns.astro together with MegaMenuShell.astro, menu-icons.ts and menu-types.ts into the same folder (for example src/components/menus/).',
    },
  },
  {
    slug: 'mega-menu-tabs',
    name: 'Mega Menu Tabs',
    description: 'Mega menu with a vertical category list; hovering a category swaps the links on the right.',
    category: 'menus',
    tags: ["menu","mega-menu","tabs","navigation"],
    featured: true,
    code: source('menus/MegaMenuTabs.astro'),
    usage: `---
import { MegaMenuTabs } from 'astro-component-kit/menus';
---

<MegaMenuTabs />

<!-- Pass your own items: <MegaMenuTabs menus={[{ label: 'Products', ... }]} /> -->`,
    installation: {
      manual: 'Copy MegaMenuTabs.astro together with MegaMenuShell.astro, menu-icons.ts and menu-types.ts into the same folder (for example src/components/menus/).',
    },
  },
  {
    slug: 'mega-menu-showcase',
    name: 'Mega Menu Showcase',
    description: 'Shop-style mega menu with link columns and large gradient tiles for collections and sales.',
    category: 'menus',
    tags: ["menu","mega-menu","ecommerce","tiles"],
    featured: true,
    code: source('menus/MegaMenuShowcase.astro'),
    usage: `---
import { MegaMenuShowcase } from 'astro-component-kit/menus';
---

<MegaMenuShowcase />

<!-- Pass your own items: <MegaMenuShowcase menus={[{ label: 'Products', ... }]} /> -->`,
    installation: {
      manual: 'Copy MegaMenuShowcase.astro together with MegaMenuShell.astro, menu-icons.ts and menu-types.ts into the same folder (for example src/components/menus/).',
    },
  },
  {
    slug: 'mega-menu-docs',
    name: 'Mega Menu Docs',
    description: 'Documentation mega menu with a live filter field, link sections with badges and a quick-links footer.',
    category: 'menus',
    tags: ["menu","mega-menu","docs","search"],
    featured: true,
    code: source('menus/MegaMenuDocs.astro'),
    usage: `---
import { MegaMenuDocs } from 'astro-component-kit/menus';
---

<MegaMenuDocs />

<!-- Pass your own items: <MegaMenuDocs menus={[{ label: 'Products', ... }]} /> -->`,
    installation: {
      manual: 'Copy MegaMenuDocs.astro together with MegaMenuShell.astro, menu-icons.ts and menu-types.ts into the same folder (for example src/components/menus/).',
    },
  },
];
