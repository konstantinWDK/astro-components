// builder/src/lib/doc.ts
// The builder document model + strict sanitizing. Everything that reaches the renderer or the
// exporter (both are server-side) goes through here first: unknown components and props are
// dropped, values are coerced to the schema's types, and size/depth are capped.
import { bySlug } from './schema';

export interface BuilderNode {
  id: string;
  slug: string;
  props: Record<string, unknown>;
  /** Plain text placed in the component's default slot. */
  text?: string;
  /** Child components placed in the default slot (only for components that have one). */
  children?: BuilderNode[];
}

export interface BuilderPage {
  id: string;
  name: string;
  /** URL path of the page in the exported project, e.g. "/" or "/pricing". */
  path: string;
  nodes: BuilderNode[];
}

export interface BuilderDoc {
  version: 1;
  name: string;
  /** CSS custom property overrides, e.g. { "--c-primary": "#6d28d9" }. */
  theme: Record<string, string>;
  pages: BuilderPage[];
}

export const LIMITS = { nodes: 500, depth: 6, text: 2000, jsonProp: 60_000, pages: 20 };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

function cleanProps(slug: string, raw: unknown): Record<string, unknown> {
  const def = bySlug.get(slug);
  const out: Record<string, unknown> = {};
  if (!def || !isObj(raw)) return out;
  for (const p of def.props) {
    if (!(p.name in raw)) continue;
    const v = raw[p.name];
    if (v === undefined || v === null || v === '') continue;
    if (p.kind === 'string' && typeof v === 'string') out[p.name] = v.slice(0, LIMITS.text);
    else if (p.kind === 'boolean' && typeof v === 'boolean') out[p.name] = v;
    else if (p.kind === 'number' && typeof v === 'number' && Number.isFinite(v)) out[p.name] = v;
    else if (p.kind === 'enum' && p.options?.includes(v as string | number)) out[p.name] = v;
    else if (p.kind === 'json') {
      try {
        if (JSON.stringify(v).length <= LIMITS.jsonProp) out[p.name] = v;
      } catch { /* not serializable: drop */ }
    }
  }
  return out;
}

function cleanNodes(raw: unknown, depth: number, budget: { left: number }): BuilderNode[] {
  if (!Array.isArray(raw) || depth > LIMITS.depth) return [];
  const out: BuilderNode[] = [];
  for (const n of raw) {
    if (budget.left <= 0) break;
    if (!isObj(n) || typeof n.slug !== 'string') continue;
    const def = bySlug.get(n.slug);
    if (!def) continue;
    budget.left--;
    const node: BuilderNode = {
      id: typeof n.id === 'string' && /^[\w-]{1,40}$/.test(n.id) ? n.id : `n${Math.random().toString(36).slice(2, 9)}`,
      slug: n.slug,
      props: cleanProps(n.slug, n.props),
    };
    if (def.slots.default) {
      if (typeof n.text === 'string' && n.text) node.text = n.text.slice(0, LIMITS.text);
      const children = cleanNodes(n.children, depth + 1, budget);
      if (children.length) node.children = children;
    }
    out.push(node);
  }
  return out;
}

export function cleanPath(p: unknown): string {
  const s = typeof p === 'string' ? p.toLowerCase().replace(/[^a-z0-9/-]/g, '-').replace(/\/+/g, '/') : '/';
  const trimmed = s.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '/';
}

export function cleanTheme(raw: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!isObj(raw)) return out;
  for (const [k, v] of Object.entries(raw)) {
    if (/^--[a-z0-9-]{1,40}$/.test(k) && typeof v === 'string' && /^[#\w\s.,%()/-]{1,80}$/.test(v)) out[k] = v;
  }
  return out;
}

export function sanitizeDoc(raw: unknown): BuilderDoc {
  const doc = isObj(raw) ? raw : {};
  const budget = { left: LIMITS.nodes };
  const pages = (Array.isArray(doc.pages) ? doc.pages : []).slice(0, LIMITS.pages).filter(isObj).map((p, i): BuilderPage => ({
    id: typeof p.id === 'string' && /^[\w-]{1,40}$/.test(p.id) ? p.id : `p${i + 1}`,
    name: typeof p.name === 'string' ? p.name.slice(0, 60) : `Page ${i + 1}`,
    path: cleanPath(p.path),
    nodes: cleanNodes(p.nodes, 0, budget),
  }));
  if (!pages.length) pages.push({ id: 'p1', name: 'Home', path: '/', nodes: [] });
  return {
    version: 1,
    name: typeof doc.name === 'string' && doc.name.trim() ? doc.name.trim().slice(0, 60) : 'My Astro site',
    theme: cleanTheme(doc.theme),
    pages,
  };
}

export { cleanNodes };
