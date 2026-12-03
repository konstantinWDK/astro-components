// src/components/lib/menus/menu-types.ts
// Shared data shapes for the mega menu components.

export interface MenuLink {
  label: string;
  href: string;
  description?: string;
  /** Icon name from `menu-icons.ts` (e.g. 'chart', 'zap'). */
  icon?: string;
  /** Small pill next to the label, e.g. 'New' or 'Beta'. */
  badge?: string;
}

export interface MenuColumn {
  title: string;
  links: MenuLink[];
}

export interface MenuFeatured {
  title: string;
  text: string;
  cta: string;
  href: string;
}

export interface MenuTile {
  label: string;
  caption?: string;
  href: string;
  tone?: 'primary' | 'accent' | 'success';
}

export interface MenuTab {
  label: string;
  description?: string;
  icon?: string;
  links: MenuLink[];
}

export interface MenuSection {
  title: string;
  links: MenuLink[];
}
