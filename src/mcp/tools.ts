// src/mcp/tools.ts
// MCP Tools definition for Astro Components Kit.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import {
  searchComponents,
  getComponent,
  getComponentCode,
  listCategories,
  listTemplates,
  getTemplate,
  getDesignTokens,
  getLibraryStats,
} from './registry-adapter.js';

/**
 * Creates and registers all tools on a new McpServer instance.
 */
export function createMcpServer(): McpServer {
  const stats = getLibraryStats();
  const server = new McpServer({
    name: 'astro-components-kit-mcp',
    version: stats.version,
  });

  // 1. search_components
  server.tool(
    'search_components',
    'Search for Astro UI components by keyword, category, or tag (e.g. "button", "pricing", "kpi chart", "cart", "modal", "carousel", "range slider"). Returns matching components with description and import paths.',
    {
      query: z.string().optional().describe('Keyword to search in name, description, slug, or tags'),
      category: z
        .string()
        .optional()
        .describe(
          'Filter by category: buttons, cards, forms, feedback, navigation, menus, layout, overlays, data, typography, charts, ecommerce, app, sliders, liquid-glass, sections'
        ),
      tag: z.string().optional().describe('Filter by specific tag, e.g. "glass", "chart", "hero", "table"'),
      limit: z.number().int().min(1).max(50).optional().describe('Max results to return (default: 20)'),
    },
    async (args) => {
      const { total, results } = searchComponents(args);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                totalFound: total,
                returned: results.length,
                components: results,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  // 2. get_component
  server.tool(
    'get_component',
    'Get full details, props interface, usage example, and import statement for a specific Astro component by its slug (e.g. "product-buy-box", "glass-button", "feature-bento-grid").',
    {
      slug: z.string().describe('The kebab-case slug of the component (e.g. "kpi-stat-tile", "cart-drawer", "data-table")'),
    },
    async ({ slug }) => {
      const detail = getComponent(slug);
      if (!detail) {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: `Component with slug "${slug}" not found in astro-component-kit. Use the "search_components" tool to find valid slugs.`,
            },
          ],
        };
      }
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(detail, null, 2),
          },
        ],
      };
    }
  );

  // 3. get_component_code
  server.tool(
    'get_component_code',
    'Get the complete, raw .astro source code of a component ready to be copy-pasted directly into a project without npm.',
    {
      slug: z.string().describe('The kebab-case slug of the component (e.g. "line-chart", "glass-button")'),
    },
    async ({ slug }) => {
      const result = getComponentCode(slug);
      if (!result || !result.code) {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: `Could not retrieve source code for component "${slug}". Check the slug using "search_components".`,
            },
          ],
        };
      }
      return {
        content: [
          {
            type: 'text',
            text: result.code,
          },
        ],
      };
    }
  );

  // 4. list_categories
  server.tool(
    'list_categories',
    'List all available component and section categories in Astro Components Kit with their descriptions and component counts.',
    {},
    async () => {
      const categories = listCategories();
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ categories }, null, 2),
          },
        ],
      };
    }
  );

  // 5. list_templates
  server.tool(
    'list_templates',
    'List all multi-page production templates (e.g. E-Commerce Store, Editorial Shop, SaaS Hotel PMS, Marketing Agency, Developer Portfolio, Toy Store, Clinic SaaS, Cyberpunk, Dental Practice, Moving & Logistics, Food Delivery & Kitchen OS, Construction & Real Estate Site OS, Real Estate Agency & CRM, Gym & Member Area, Online Academy & Instructor Studio, Music Festival & Ticketing, Neobank & Account Area, Law Firm & Client Portal) with page lists and features.',
    {},
    async () => {
      const templates = listTemplates();
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ templates }, null, 2),
          },
        ],
      };
    }
  );

  // 6. get_template
  server.tool(
    'get_template',
    'Get the complete multi-page template specification, architecture, pages, code, and routing instructions (e.g. "ecommerce", "ecommerce-editorial", "saas-hotel", "agency", "portfolio", "toy-store", "saas-clinic", "cyberpunk", "dental", "moving", "food-delivery", "construction", "real-estate", "gym", "academy", "festival", "fintech", "law-firm", "winery", "perfumery", "restaurant", "architecture", "theater", "fishing", "motocross", "ai-agents", "bike-workshop", "tech-event", "university", "component-library", "synth-lab", "type-foundry", "vinyl-kissa", "alpine-atlas", "coffee-roastery").',
    {
      slug: z
        .string()
        .describe('Template slug: "ecommerce" (Nova Store), "ecommerce-editorial" (Forma Studio), "saas-hotel" (The Lobby), "agency" (Volta marketing agency), "portfolio" (Keycap developer portfolio), "toy-store" (Kapow action-figure store), "saas-clinic" (Pulso medical consultations SaaS), "cyberpunk" (NULL/SECTOR futuristic-brutalist site), "dental" (Dentis dental clinic & practice OS), "moving" (Muvr moving, logistics & van fleet), "food-delivery" (BiteFlow food delivery & kitchen OS), "construction" (Strukto construction, developments & site OS), "real-estate" (Nido real estate agency, listings & agent CRM), "gym" (Forja gym, class booking & member area), "academy" (Lumen online academy, course player & instructor studio), "festival" (Sonora music festival, line-up, timetable & tickets), "fintech" (Cobre neobank, accounts, cards & transfers), "law-firm" (Fuero law firm, practice areas & client portal), "winery" (Solera winery, wines, visits & wine-club members area), "perfumery" (Umbra niche perfumery, scent evolution on skin, discovery set & customer area), "restaurant" (Lumbre fire-cooking restaurant, tasting menu, floor-plan booking & customer area), "architecture" (Cota architecture studio, self-drawing elevations, solar study, estimate calculator & client works area), "theater" (Telón theatre-ticket shop, scroll curtains, seat-map booking, cart with hold & ticket wallet), "fishing" (Corcho fishing-tackle shop, scroll-driven casting scene, species kit builder, cart & orders), "motocross" (Barro motocross shop, scroll-driven jump scene, bike comparison, financing simulator & garage maintenance), "ai-agents" (Nexo AI-agents workspace UI: general chat with tool calls, agent, user and API-key management, usage and limits; UI only), "bike-workshop" (Biela custom bicycle workshop: live bike configurator drawn in SVG with price and delivery, builds gallery, size and fit calculator, build queue and visit booking), "tech-event" (Pulse Tech Summit: technology conference with live countdown, 4 tracks, interactive agenda with bookmarking, speakers directory, tiered tickets with real-time checkout and interactive SVG venue map), "university" (Veritas University: higher education & campus portal with degree finder, program catalog, admissions guide, merit scholarship calculator, research institutes and open day registration), "component-library" (Tessera UI: website for a UI component library with a live component hero, searchable catalogue, component docs page with props table, pricing and changelog), "synth-lab" (KLANGWERK: Dieter Rams industrial modular synthesizer & audio hardware lab with real Web Audio 16-step sequencer, SVG patchbay, 84 HP skiff rack calculator and firmware log), "type-foundry" (FORMA FOUNDRY: Swiss brutalist independent type foundry with live editable hero, interactive specimen workbench, glyph anatomy inspector and license calculator), "vinyl-kissa" (KISSA PRESS: Japanese Jazz Kissa vinyl label & pressing plant with obi-strip sleeves, interactive A/B turntable preview, pressing estimator and Hi-Fi listening bar booking), "alpine-atlas" (COTA 3000: Swiss alpine topographic trail atlas with SVG elevation profile scrubber, SAC route index, refuge telemetry board and ultralight pack weight calculator), or "coffee-roastery" (TALA ROASTERS: Nordic specialty coffee roastery with SVG flavor radar, working pour-over brew ratio & stage timer, farm-gate price transparency ledger and subscription builder)'),
    },
    async ({ slug }) => {
      const template = getTemplate(slug);
      if (!template) {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: `Template "${slug}" not found. Valid slugs are: "ecommerce", "ecommerce-editorial", "saas-hotel", "agency", "portfolio", "toy-store", "saas-clinic", "cyberpunk", "dental", "moving", "food-delivery", "construction", "real-estate", "gym", "academy", "festival", "fintech", "law-firm", "winery", "perfumery", "restaurant", "architecture", "theater", "fishing", "motocross", "ai-agents", "bike-workshop", "tech-event", "university", "component-library", "synth-lab", "type-foundry", "vinyl-kissa", "alpine-atlas", "coffee-roastery". Use "list_templates" to inspect them.`,
            },
          ],
        };
      }
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(template, null, 2),
          },
        ],
      };
    }
  );

  // 7. get_design_tokens
  server.tool(
    'get_design_tokens',
    'Get CSS design tokens, color palette, spacing scale, radii, and dark/light theme switching guide for Astro Components Kit.',
    {},
    async () => {
      const tokens = getDesignTokens();
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(tokens, null, 2),
          },
        ],
      };
    }
  );

  // 8. get_library_info
  server.tool(
    'get_library_info',
    'Get general library overview: active version, total component count, npm install commands, and quickstart guide for Astro developers.',
    {},
    async () => {
      const stats = getLibraryStats();
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                ...stats,
                quickStart: {
                  install: 'npm install astro-component-kit',
                  cssImport: "import 'astro-component-kit/global.css'; // or only tokens: 'astro-component-kit/tokens.css'",
                  copyIntoProject: 'npx astro-component-kit add <component...> [--dir src/components/ui]',
                  componentApi: [
                    'Buttons, forms, cards and dialogs accept `class` (not className) plus native HTML attributes (aria-*, data-*, target, autocomplete…), forwarded to the root element or native control.',
                    'Buttons render <a> when `href` is set; a disabled link drops href and gets aria-disabled.',
                    'OverlayModal, SideDrawerRight and BottomSheetMobile are native <dialog>s: give them an `id`, open with any element carrying data-dialog-open="<id>", close with data-dialog-close, Escape or the backdrop.',
                    'Sliders & carousels (astro-component-kit/sliders) take a `slides`/`items`/`posts` array prop with demo defaults, support Left/Right arrow keys, touch swipe and prefers-reduced-motion; any autoplay has a visible pause button. Range sliders wrap native <input type="range"> and forward `name` so they submit with forms.',
                    'Primitives added in 0.9.2: ButtonGroup, ToggleButton (toggle-button:change), ThemeToggle (sets <html data-theme>, theme-toggle:change), InputGroup, FormField, SwatchGroup, AlertDialog (alert-dialog:confirm / alert-dialog:cancel), HoverCard, DropdownMenu (dropdown-menu:select), AnnouncementBanner, AttachmentList (attachment:remove), Avatar, ListItem, PriceTag, Collapsible, VideoPlayer, TableOfContents (`source` selector auto-collects h2/h3), AspectRatio, Separator, ResizablePanels (slots first/second), Marquee and CodeSnippet (Shiki via astro:components). Active/selected states use a tinted background or a full border, never a one-sided accent bar.',
                    'Menus added in 0.10.0 (astro-component-kit/menus): MegaMenuColumns, MegaMenuTabs, MegaMenuShowcase and MegaMenuDocs take a `menus` array prop with demo defaults. They are built on MegaMenuShell + MegaMenuItem, so when copying one into a project also copy MegaMenuShell.astro, MegaMenuItem.astro, menu-icons.ts and menu-types.ts (the component\'s installationGuide says so). Keyboard: Enter/Space toggles, Escape closes, Left/Right moves between items; below 861px they become an accordion. New effects need no dependencies: HoldToConfirmButton dispatches a bubbling `confirm` CustomEvent; FlipCard, SpotlightCard and HoloCard render <a> when `href` is set.',
                  ],
                  recommendedCategoryImports: [
                    "import { StoreProductCard, CartDrawer } from 'astro-component-kit/ecommerce';",
                    "import { DataTable, AppSidebar } from 'astro-component-kit/app';",
                    "import { LineChart, KpiStatTile } from 'astro-component-kit/charts';",
                    "import { GlassButton, ButtonGroup, ThemeToggle } from 'astro-component-kit/buttons';",
                    "import { DropdownMenu, AlertDialog, HoverCard } from 'astro-component-kit/overlays';",
                    "import { HeroSlider, PostCarousel, RangeSlider } from 'astro-component-kit/sliders';",
                    "import { FeatureBentoGrid } from 'astro-component-kit/sections';",
                    "import { MegaMenuColumns, MegaMenuDocs } from 'astro-component-kit/menus';",
                  ],
                },
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  return server;
}

