// builder/src/scripts/editor.ts
// The builder UI. State is a plain JSON document (see lib/doc.ts); every change re-renders the
// page on the server (POST /canvas into a hidden double-buffered iframe, so there is no flicker)
// and the same JSON is what /api/export turns into an Astro project.
import type { ComponentSchema, PropSchema } from '../lib/schema';
import type { BuilderDoc, BuilderNode, BuilderPage } from '../lib/doc';

type Schema = { components: ComponentSchema[] };

// ── tiny DOM helpers ─────────────────────────────────────────────────────────────────────────
const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector(sel) as T;
type Attrs = Record<string, string | number | boolean | undefined | ((e: any) => void)>;
function h(tag: string, attrs: Attrs = {}, ...kids: (Node | string | null | undefined | false)[]): HTMLElement {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v as EventListener);
    else if (k === 'class') el.className = String(v);
    else if (k === 'html') el.innerHTML = String(v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, String(v));
  }
  for (const kid of kids) if (kid) el.append(kid);
  return el;
}
const ICON = {
  plus: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  grip: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>',
};
const uid = () => 'n' + Math.random().toString(36).slice(2, 9);
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

// ── state ────────────────────────────────────────────────────────────────────────────────────
const STORAGE_KEY = 'ack-builder:v1';
const CATEGORY_LABELS: Record<string, string> = {
  sections: 'Sections', app: 'App & Dashboard', charts: 'Charts', ecommerce: 'E-commerce', sliders: 'Sliders',
  buttons: 'Buttons', forms: 'Forms', cards: 'Cards', feedback: 'Feedback', navigation: 'Navigation',
  layout: 'Layout', overlays: 'Overlays', data: 'Data', typography: 'Typography',
};
const PAGE_SIZE = 120;
const CATEGORY_GROUPS: { title: string; ids: string[] }[] = [
  { title: 'Page sections', ids: ['sections'] },
  { title: 'UI building blocks', ids: ['buttons', 'forms', 'cards', 'navigation', 'layout', 'overlays', 'feedback', 'typography', 'sliders', 'data'] },
  { title: 'Apps & data', ids: ['app', 'charts', 'ecommerce'] },
];
const GENERIC_SECTIONS = ['hero', 'features', 'pricing', 'testimonials', 'cta', 'faq', 'stats', 'team', 'contact', 'logos', 'content', 'footer'];
const SUB_LABELS: Record<string, string> = {
  cta: 'Call to action', faq: 'FAQ', logos: 'Logo clouds', commerce: 'Editorial shop', agency: 'Digital agency', portfolio: 'Developer portfolio',
  toys: 'Toy store', healthcare: 'Medical', 'real-estate': 'Real estate', fintech: 'Digital bank', law: 'Law firm', winery: 'Winery',
  perfumery: 'Perfumery', fishing: 'Fishing shop', motocross: 'Motocross shop', theater: 'Theater', food: 'Food delivery',
};
const subLabel = (k: string) => SUB_LABELS[k] ?? (k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' '));
const THEME_TOKENS: { key: string; label: string }[] = [
  { key: '--c-primary', label: 'Primary' },
  { key: '--c-primary-light', label: 'Primary (light)' },
  { key: '--c-accent', label: 'Accent' },
  { key: '--c-bg', label: 'Page background' },
  { key: '--c-bg-1', label: 'Surface' },
  { key: '--c-bg-2', label: 'Surface (raised)' },
  { key: '--c-text-1', label: 'Text' },
];

let schema: Schema = { components: [] };
let bySlug = new Map<string, ComponentSchema>();

const emptyDoc = (): BuilderDoc => ({ version: 1, name: 'My Astro site', theme: {}, pages: [{ id: 'p1', name: 'Home', path: '/', nodes: [] }] });
let doc: BuilderDoc = emptyDoc();
let pageId = 'p1';
let selectedId: string | null = null;
let category = 'sections';
let sub = ''; // sectionCategory filter while category === 'sections' ('' = all)
let cap = PAGE_SIZE;
let query = '';

const past: string[] = [];
const future: string[] = [];
let lastKey = '';
let lastTime = 0;

const page = (): BuilderPage => doc.pages.find((p) => p.id === pageId) ?? doc.pages[0];

// ── tree helpers ─────────────────────────────────────────────────────────────────────────────
interface Loc { node: BuilderNode; list: BuilderNode[]; index: number; parent: BuilderNode | null }
function locate(id: string, list: BuilderNode[] = page().nodes, parent: BuilderNode | null = null): Loc | null {
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) return { node: list[i], list, index: i, parent };
    const kids = list[i].children;
    if (kids) { const hit = locate(id, kids, list[i]); if (hit) return hit; }
  }
  return null;
}
const contains = (node: BuilderNode, id: string): boolean => node.id === id || (node.children ?? []).some((c) => contains(c, id));
const cloneFresh = (n: BuilderNode): BuilderNode => ({ ...clone(n), id: uid(), children: n.children?.map(cloneFresh) });
const newNode = (slug: string): BuilderNode => ({ id: uid(), slug, props: {} });
const acceptsChildren = (slug: string) => Boolean(bySlug.get(slug)?.slots.default);

// ── persistence ──────────────────────────────────────────────────────────────────────────────
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ doc, pageId })); } catch { /* private mode: ignore */ }
}
function pruneUnknown(nodes: BuilderNode[]): BuilderNode[] {
  return (Array.isArray(nodes) ? nodes : [])
    .filter((n) => n && bySlug.has(n.slug))
    .map((n) => ({ id: typeof n.id === 'string' ? n.id : uid(), slug: n.slug, props: n.props && typeof n.props === 'object' ? n.props : {}, ...(n.text ? { text: String(n.text) } : {}), ...(n.children?.length ? { children: pruneUnknown(n.children) } : {}) }));
}
function normalizeDoc(raw: any): BuilderDoc | null {
  if (!raw || !Array.isArray(raw.pages) || !raw.pages.length) return null;
  const d = emptyDoc();
  d.name = typeof raw.name === 'string' ? raw.name.slice(0, 60) : d.name;
  d.theme = raw.theme && typeof raw.theme === 'object' ? raw.theme : {};
  d.pages = raw.pages.slice(0, 20).map((p: any, i: number) => ({
    id: typeof p.id === 'string' ? p.id : `p${i + 1}`,
    name: typeof p.name === 'string' ? p.name : `Page ${i + 1}`,
    path: typeof p.path === 'string' ? p.path : i === 0 ? '/' : `/page-${i + 1}`,
    nodes: pruneUnknown(p.nodes),
  }));
  return d;
}

// ── mutations (with undo/redo) ───────────────────────────────────────────────────────────────
/** Applies `fn` to the document, recording history. Same `key` within 800ms is coalesced (typing). */
function mutate(fn: () => void, opts: { key?: string; panels?: boolean; delay?: number } = {}) {
  const before = JSON.stringify({ doc, pageId });
  fn();
  const now = Date.now();
  if (!(opts.key && opts.key === lastKey && now - lastTime < 800)) {
    past.push(before);
    if (past.length > 120) past.shift();
  }
  lastKey = opts.key ?? '';
  lastTime = now;
  future.length = 0;
  changed(opts);
}
function restore(snapshot: string) {
  const s = JSON.parse(snapshot);
  doc = s.doc;
  pageId = s.pageId;
  if (selectedId && !locate(selectedId)) selectedId = null;
  changed({ panels: true, delay: 0 });
}
function undo() { const s = past.pop(); if (!s) return; future.push(JSON.stringify({ doc, pageId })); restore(s); }
function redo() { const s = future.pop(); if (!s) return; past.push(JSON.stringify({ doc, pageId })); restore(s); }

function changed(opts: { panels?: boolean; delay?: number } = {}) {
  save();
  scheduleRender(opts.delay ?? 140);
  $('#undo').toggleAttribute('disabled', past.length === 0);
  $('#redo').toggleAttribute('disabled', future.length === 0);
  if (opts.panels !== false) { renderPages(); renderLayers(); renderProps(); }
  else refreshLayerNames();
}

function insertNode(node: BuilderNode, target: { list: BuilderNode[]; index: number }) {
  target.list.splice(Math.min(Math.max(target.index, 0), target.list.length), 0, node);
}
function addComponent(slug: string, at?: { list: BuilderNode[]; index: number }) {
  const node = newNode(slug);
  let target = at;
  if (!target) {
    const sel = selectedId ? locate(selectedId) : null;
    target = sel ? { list: sel.list, index: sel.index + 1 } : { list: page().nodes, index: page().nodes.length };
  }
  mutate(() => insertNode(node, target!));
  select(node.id, { reveal: true });
}
function removeNode(id: string) {
  const loc = locate(id);
  if (!loc) return;
  const wasSelected = selectedId !== null && contains(loc.node, selectedId);
  const next = loc.list[loc.index + 1] ?? loc.list[loc.index - 1] ?? loc.parent ?? null;
  mutate(() => loc.list.splice(loc.index, 1));
  if (wasSelected) select(next?.id ?? null);
  else postToFrame({ type: 'select', id: selectedId });
}
function removeSelected() { if (selectedId) removeNode(selectedId); }
function duplicateSelected() {
  if (!selectedId) return;
  const loc = locate(selectedId);
  if (!loc) return;
  const copy = cloneFresh(loc.node);
  mutate(() => loc.list.splice(loc.index + 1, 0, copy));
  select(copy.id, { reveal: true });
}
function moveSelected(delta: number) {
  if (!selectedId) return;
  const loc = locate(selectedId);
  if (!loc) return;
  const to = loc.index + delta;
  if (to < 0 || to >= loc.list.length) return;
  mutate(() => { const [n] = loc.list.splice(loc.index, 1); loc.list.splice(to, 0, n); });
}
function moveNode(id: string, targetId: string, zone: 'before' | 'after' | 'inside') {
  const from = locate(id);
  const to = locate(targetId);
  if (!from || !to || contains(from.node, targetId)) return;
  mutate(() => {
    from.list.splice(from.index, 1);
    const dest = locate(targetId)!; // re-locate: indexes may have shifted
    if (zone === 'inside') { (dest.node.children ??= []).push(from.node); }
    else dest.list.splice(dest.index + (zone === 'after' ? 1 : 0), 0, from.node);
  });
}

// ── selection ────────────────────────────────────────────────────────────────────────────────
function select(id: string | null, opts: { reveal?: boolean } = {}) {
  selectedId = id;
  renderLayers();
  renderProps();
  postToFrame({ type: 'select', id, reveal: Boolean(opts.reveal) });
}

// ── rendering the canvas (double-buffered iframes) ───────────────────────────────────────────
const frames = [$<HTMLIFrameElement>('#frame-a'), $<HTMLIFrameElement>('#frame-b')];
frames[0].name = 'ack-frame-a';
frames[1].name = 'ack-frame-b';
let live = 0;
let renderTimer = 0;
let swapTimer = 0;
let frameScroll = 0;
let tops: { id: string; top: number; bottom: number }[] = [];
const form = $<HTMLFormElement>('#render-form');
const formDoc = $<HTMLInputElement>('#render-doc');
const loadingEl = $('#loading');

function scheduleRender(delay: number) {
  clearTimeout(renderTimer);
  renderTimer = window.setTimeout(renderNow, delay);
}
function renderNow() {
  const idle = 1 - live;
  formDoc.value = JSON.stringify({ ...doc, page: pageId });
  form.target = frames[idle].name;
  form.submit();
  loadingEl.hidden = false;
  clearTimeout(swapTimer);
  swapTimer = window.setTimeout(() => swap(idle), 60000); // safety net if "ready" never arrives
}
function swap(idle: number) {
  clearTimeout(swapTimer);
  frames[idle].classList.add('is-live');
  frames[live].classList.remove('is-live');
  frames[live].setAttribute('aria-hidden', 'true');
  frames[idle].removeAttribute('aria-hidden');
  live = idle;
  loadingEl.hidden = true;
  postToFrame({ type: 'scrollTo', y: frameScroll });
  postToFrame({ type: 'select', id: selectedId });
}
function postToFrame(msg: Record<string, unknown>) {
  frames[live].contentWindow?.postMessage({ ack: true, ...msg }, location.origin);
}

addEventListener('message', (e: MessageEvent) => {
  if (e.origin !== location.origin || !e.data?.ack) return;
  const m = e.data;
  const fromLive = e.source === frames[live].contentWindow;
  const fromIdle = e.source === frames[1 - live].contentWindow;
  if (m.type === 'ready' && fromIdle) { swap(1 - live); return; }
  if (!fromLive) return;
  if (m.type === 'select' && m.id) { select(m.id); }
  else if (m.type === 'select') { select(null); }
  else if (m.type === 'hover') { hoverLayer(m.id); }
  else if (m.type === 'scroll') { frameScroll = m.y; }
  else if (m.type === 'layout') { tops = m.tops; frameScroll = m.scrollY; }
  else if (m.type === 'key') { handleKey(m); }
});

// ── palette ──────────────────────────────────────────────────────────────────────────────────
const paletteEl = $('#palette');
let dragging: { kind: 'new'; slug: string } | { kind: 'move'; id: string } | null = null;
const shield = $('#drop-shield');

interface PickerOpt { value: string; label: string; count: number }
interface PickerGroup { title?: string; opts: PickerOpt[] }
function makePicker(host: HTMLElement, label: string, groups: PickerGroup[], value: string, onPick: (v: string) => void) {
  const all = groups.flatMap((g) => g.opts);
  const cur = all.find((o) => o.value === value) ?? all[0];
  const uidp = host.id + '-list';
  const wasOpen = host.classList.contains('is-open');
  const panel = h('div', { class: 'picker__panel', id: uidp, role: 'listbox', 'aria-label': label, hidden: !wasOpen });
  for (const g of groups) {
    if (g.title) panel.append(h('div', { class: 'picker__group', role: 'presentation' }, g.title));
    for (const o of g.opts) {
      panel.append(h('button', { class: 'picker__opt', type: 'button', role: 'option', 'aria-selected': String(o.value === cur.value), 'data-value': o.value, onclick: () => { host.classList.remove('is-open'); onPick(o.value); } },
        h('span', {}, o.label), h('small', {}, String(o.count))));
    }
  }
  const btn = h('button', { class: 'picker__btn', type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': String(wasOpen), 'aria-controls': uidp,
    onclick: () => { const open = !host.classList.contains('is-open'); closePickers(); if (open) { host.classList.add('is-open'); panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); (panel.querySelector('[aria-selected="true"]') as HTMLElement | null)?.scrollIntoView({ block: 'nearest' }); } },
  },
    h('span', { class: 'picker__txt' }, h('span', { class: 'picker__lbl' }, label), h('span', { class: 'picker__val' }, cur.label)),
    h('span', { class: 'picker__count' }, String(cur.count)),
    h('span', { class: 'picker__chev', html: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>', 'aria-hidden': 'true' }),
  );
  panel.addEventListener('keydown', (e) => {
    const opts = [...panel.querySelectorAll<HTMLElement>('.picker__opt')];
    const i = opts.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); opts[Math.min(i + 1, opts.length - 1)]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); opts[Math.max(i - 1, 0)]?.focus(); }
  });
  host.replaceChildren(btn, panel);
}
function closePickers() {
  document.querySelectorAll<HTMLElement>('.picker.is-open').forEach((p) => {
    p.classList.remove('is-open');
    p.querySelector('.picker__panel')?.setAttribute('hidden', '');
    p.querySelector('.picker__btn')?.setAttribute('aria-expanded', 'false');
  });
}
document.addEventListener('click', (e) => { if (!(e.target as HTMLElement).closest('.picker')) closePickers(); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = document.querySelector<HTMLElement>('.picker.is-open');
  if (open) { closePickers(); (open.querySelector('.picker__btn') as HTMLElement).focus(); e.stopPropagation(); }
}, true);

function renderPickers() {
  const countOf = (pred: (c: ComponentSchema) => boolean) => schema.components.filter(pred).length;
  const present = new Set(schema.components.map((c) => c.category));
  makePicker($('#picker-cat'), 'Category',
    CATEGORY_GROUPS.map((g) => ({ title: g.title, opts: g.ids.filter((id) => present.has(id)).map((id) => ({ value: id, label: CATEGORY_LABELS[id] ?? id, count: countOf((c) => c.category === id) })) })).filter((g) => g.opts.length),
    category,
    (v) => { category = v; sub = ''; query = ''; cap = PAGE_SIZE; ($('#search') as HTMLInputElement).value = ''; renderPickers(); renderPalette(); });

  const subHost = $('#picker-sub');
  subHost.hidden = category !== 'sections';
  if (category === 'sections') {
    const keys = [...new Set(schema.components.filter((c) => c.category === 'sections').map((c) => c.sectionCategory ?? ''))].filter(Boolean);
    const opt = (k: string): PickerOpt => ({ value: k, label: subLabel(k), count: countOf((c) => c.category === 'sections' && c.sectionCategory === k) });
    makePicker(subHost, 'Section type',
      [
        { opts: [{ value: '', label: 'All sections', count: countOf((c) => c.category === 'sections') }] },
        { title: 'Page blocks', opts: GENERIC_SECTIONS.filter((k) => keys.includes(k)).map(opt) },
        { title: 'Industry kits', opts: keys.filter((k) => !GENERIC_SECTIONS.includes(k)).sort((a, b) => subLabel(a).localeCompare(subLabel(b))).map(opt) },
      ],
      sub,
      (v) => { sub = v; query = ''; cap = PAGE_SIZE; ($('#search') as HTMLInputElement).value = ''; renderPickers(); renderPalette(); });
  }
  $('#pickers').classList.toggle('is-muted', Boolean(query.trim()));
}
function paletteItem(c: ComponentSchema): HTMLElement {
  return h('div', {
    class: 'item', draggable: 'true', role: 'button', tabindex: '0', title: `Add ${c.name}`,
    ondragstart: (e: DragEvent) => { dragging = { kind: 'new', slug: c.slug }; e.dataTransfer!.setData('text/plain', c.slug); e.dataTransfer!.effectAllowed = 'copy'; setTimeout(() => shield.classList.add('is-on'), 0); },
    ondragend: endDrag,
    onclick: () => addComponent(c.slug),
    onkeydown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); addComponent(c.slug); } },
  },
    h('span', { class: 'item__text' }, h('span', { class: 'item__name' }, c.name), h('span', { class: 'item__desc' }, c.description)),
    h('span', { class: 'item__add', html: ICON.plus, 'aria-hidden': 'true' }),
  );
}
function renderPalette() {
  const q = query.trim().toLowerCase();
  let list = schema.components;
  if (q) {
    const words = q.split(/\s+/);
    list = list.filter((c) => { const hay = `${c.name} ${c.slug} ${c.tags.join(' ')} ${c.description}`.toLowerCase(); return words.every((w) => hay.includes(w)); });
  } else list = list.filter((c) => c.category === category && (!sub || c.sectionCategory === sub));

  const shown = list.slice(0, cap);
  const out: HTMLElement[] = [];
  if (!shown.length) out.push(h('div', { class: 'empty-note' }, 'No components match.'));
  let group = '';
  for (const c of shown) {
    const g = q ? CATEGORY_LABELS[c.category] ?? c.category : c.sectionCategory && !sub ? subLabel(c.sectionCategory) : '';
    if (g !== group) { group = g; if (g) out.push(h('div', { class: 'group-title' }, g)); }
    out.push(paletteItem(c));
  }
  if (list.length > cap) out.push(h('button', { class: 'btn btn--sm more-btn', type: 'button', onclick: () => { cap += PAGE_SIZE; renderPalette(); } }, `Show more (${list.length - cap} left)`));
  paletteEl.replaceChildren(...out);
}
function endDrag() {
  dragging = null;
  shield.classList.remove('is-on');
  postToFrame({ type: 'guide', y: null });
  clearLayerDropMarks();
}
function indexAtY(clientY: number): { index: number; lineY: number } {
  const y = clientY - shield.getBoundingClientRect().top + frameScroll;
  let index = tops.filter((t) => (t.top + t.bottom) / 2 < y).length;
  index = Math.min(index, tops.length);
  const lineY = !tops.length ? 0 : index < tops.length ? tops[index].top : tops[tops.length - 1].bottom;
  return { index, lineY };
}
shield.addEventListener('dragover', (e) => {
  if (!dragging) return;
  e.preventDefault();
  e.dataTransfer!.dropEffect = dragging.kind === 'new' ? 'copy' : 'move';
  postToFrame({ type: 'guide', y: indexAtY(e.clientY).lineY });
});
shield.addEventListener('drop', (e) => {
  e.preventDefault();
  const { index } = indexAtY(e.clientY);
  const d = dragging;
  endDrag();
  if (d?.kind === 'new') addComponent(d.slug, { list: page().nodes, index });
});
shield.addEventListener('dragleave', () => postToFrame({ type: 'guide', y: null }));

// ── layers ───────────────────────────────────────────────────────────────────────────────────
const layersEl = $('#view-layers');
function clearLayerDropMarks() { layersEl.querySelectorAll('.drop-before,.drop-after,.drop-inside').forEach((r) => r.classList.remove('drop-before', 'drop-after', 'drop-inside')); }
function hoverLayer(id: string | null) {
  layersEl.querySelectorAll('.row').forEach((r) => r.classList.toggle('is-hover', id !== null && (r as HTMLElement).dataset.id === id));
}
function refreshLayerNames() { /* names depend only on slug, nothing to refresh on prop edits */ }

function layerRow(node: BuilderNode): HTMLElement {
  const def = bySlug.get(node.slug);
  const row = h('div', {
    class: 'row' + (node.id === selectedId ? ' is-sel' : ''), 'data-id': node.id, draggable: 'true', role: 'treeitem', 'aria-selected': String(node.id === selectedId), tabindex: '0',
    onclick: () => select(node.id, { reveal: true }),
    onmouseenter: () => postToFrame({ type: 'hover', id: node.id }),
    onmouseleave: () => postToFrame({ type: 'hover', id: null }),
    onkeydown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(node.id, { reveal: true }); } },
    ondragstart: (e: DragEvent) => { dragging = { kind: 'move', id: node.id }; e.dataTransfer!.setData('text/plain', node.id); e.dataTransfer!.effectAllowed = 'move'; e.stopPropagation(); },
    ondragend: endDrag,
    ondragover: (e: DragEvent) => {
      if (!dragging) return;
      const zone = dropZone(e, row, node);
      if (dragging.kind === 'move' && (dragging.id === node.id || (locate(dragging.id) && contains(locate(dragging.id)!.node, node.id)))) return;
      e.preventDefault();
      e.stopPropagation();
      clearLayerDropMarks();
      row.classList.add('drop-' + zone);
    },
    ondragleave: () => row.classList.remove('drop-before', 'drop-after', 'drop-inside'),
    ondrop: (e: DragEvent) => {
      if (!dragging) return;
      e.preventDefault();
      e.stopPropagation();
      const zone = dropZone(e, row, node);
      const d = dragging;
      endDrag();
      if (d.kind === 'move') moveNode(d.id, node.id, zone);
      else {
        const loc = locate(node.id)!;
        const fresh = newNode(d.slug);
        mutate(() => { if (zone === 'inside') (loc.node.children ??= []).push(fresh); else insertNode(fresh, { list: loc.list, index: loc.index + (zone === 'after' ? 1 : 0) }); });
        select(fresh.id, { reveal: true });
      }
    },
  },
    h('span', { class: 'grip', html: ICON.grip, 'aria-hidden': 'true' }),
    h('span', { class: 'row__name' }, def?.name ?? node.slug),
    node.children?.length ? h('span', { class: 'row__slug' }, String(node.children.length)) : null,
    h('button', {
      class: 'row__del', type: 'button', title: `Delete ${def?.name ?? node.slug}`, 'aria-label': `Delete ${def?.name ?? node.slug}`, draggable: 'false',
      onclick: (e: Event) => { e.stopPropagation(); removeNode(node.id); },
      onkeydown: (e: Event) => e.stopPropagation(),
      html: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    }),
  );
  return row;
}
function dropZone(e: DragEvent, row: HTMLElement, node: BuilderNode): 'before' | 'after' | 'inside' {
  const r = row.getBoundingClientRect();
  const y = (e.clientY - r.top) / r.height;
  if (acceptsChildren(node.slug) && y > 0.28 && y < 0.72) return 'inside';
  return y < 0.5 ? 'before' : 'after';
}
function layerTree(nodes: BuilderNode[]): HTMLElement {
  const ul = h('ul', { role: 'group' });
  for (const n of nodes) ul.append(h('li', {}, layerRow(n), n.children?.length ? layerTree(n.children) : null));
  return ul;
}
function renderLayers() {
  const nodes = page().nodes;
  $('#tab-layers').textContent = `Layers${nodes.length ? ` (${countNodes(nodes)})` : ''}`;
  if (!nodes.length) { layersEl.replaceChildren(h('div', { class: 'empty-note' }, 'No components yet. Pick one from the left.')); return; }
  const tree = layerTree(nodes);
  tree.classList.add('tree');
  tree.setAttribute('role', 'tree');
  layersEl.replaceChildren(tree);
}
const countNodes = (nodes: BuilderNode[]): number => nodes.reduce((n, c) => n + 1 + countNodes(c.children ?? []), 0);

// ── properties ───────────────────────────────────────────────────────────────────────────────
const propsEl = $('#view-props');
const TEXTAREA_NAME = /text|description|content|body|subtitle|message|quote|copy|summary/i;

function setProp(node: BuilderNode, name: string, value: unknown) {
  mutate(() => {
    if (value === undefined || value === null || value === '') delete node.props[name];
    else node.props[name] = value;
  }, { key: `${node.id}:${name}`, panels: false });
}
function fieldShell(p: PropSchema, node: BuilderNode, control: HTMLElement, opts: { inline?: boolean } = {}): HTMLElement {
  const id = `f-${node.id}-${p.name}`;
  const set = p.name in node.props;
  const label = h('label', { for: id }, p.name);
  const reset = set ? h('button', { class: 'reset', type: 'button', onclick: () => { mutate(() => { delete node.props[p.name]; }, { delay: 0 }); renderProps(); } }, 'Reset') : null;
  const hint = p.doc || (p.default !== undefined ? `Default: ${typeof p.default === 'object' ? 'see JSON' : String(p.default)}` : '');
  return h('div', { class: 'field' + (opts.inline ? ' field--bool' : '') },
    h('div', { class: 'field__row' }, label, opts.inline ? control : reset),
    opts.inline ? null : control,
    hint ? h('small', {}, hint) : null,
  );
}
function propControl(p: PropSchema, node: BuilderNode): { el: HTMLElement; inline?: boolean } {
  const id = `f-${node.id}-${p.name}`;
  const cur = node.props[p.name];
  if (p.kind === 'boolean') {
    const checked = cur === undefined ? Boolean(p.default) : Boolean(cur);
    const input = h('input', { id, type: 'checkbox', ...(checked ? { checked: true } : {}), onchange: (e: any) => setProp(node, p.name, e.target.checked === Boolean(p.default) ? undefined : e.target.checked) });
    return { el: h('span', { class: 'switch' }, input, h('span')), inline: true };
  }
  if (p.kind === 'enum') {
    const sel = h('select', { id, style: 'width:100%', onchange: (e: any) => { const raw = e.target.value; setProp(node, p.name, raw === '' ? undefined : typeof p.options![0] === 'number' ? Number(raw) : raw); } },
      h('option', { value: '' }, p.default !== undefined ? `Default (${p.default})` : '—'),
      ...p.options!.map((o) => h('option', { value: String(o), ...(cur === o ? { selected: true } : {}) }, String(o))),
    ) as HTMLSelectElement;
    return { el: sel };
  }
  if (p.kind === 'number') {
    return { el: h('input', { id, type: 'number', value: cur === undefined ? '' : String(cur), placeholder: p.default !== undefined ? String(p.default) : '', oninput: (e: any) => setProp(node, p.name, e.target.value === '' ? undefined : Number(e.target.value)) }) };
  }
  if (p.kind === 'json') {
    const shown = cur !== undefined ? cur : (p.default as unknown);
    const ta = h('textarea', { id, rows: 6, spellcheck: 'false', placeholder: p.type }) as HTMLTextAreaElement;
    ta.value = shown !== undefined ? JSON.stringify(shown, null, 2) : '';
    const err = h('div', { class: 'json-err', hidden: true });
    ta.addEventListener('input', () => {
      if (ta.value.trim() === '') { err.hidden = true; setProp(node, p.name, undefined); return; }
      try { const v = JSON.parse(ta.value); err.hidden = true; setProp(node, p.name, v); }
      catch (e) { err.hidden = false; err.textContent = 'Invalid JSON: ' + (e as Error).message; }
    });
    return { el: h('div', { style: 'display:grid;gap:4px' }, ta, err) };
  }
  const long = TEXTAREA_NAME.test(p.name) || (typeof p.default === 'string' && p.default.length > 60);
  const common = { id, placeholder: typeof p.default === 'string' ? p.default.slice(0, 80) : '', oninput: (e: any) => setProp(node, p.name, e.target.value || undefined) };
  if (long) {
    const ta = h('textarea', { ...common, rows: 3, style: 'font:inherit' }) as HTMLTextAreaElement;
    ta.value = typeof cur === 'string' ? cur : '';
    return { el: ta };
  }
  return { el: h('input', { ...common, type: 'text', value: typeof cur === 'string' ? cur : '' }) };
}

function renderProps() {
  const loc = selectedId ? locate(selectedId) : null;
  if (!loc) {
    propsEl.replaceChildren(
      h('div', { class: 'empty-note' }, nodesEmpty() ? 'Your page is empty.' : 'Select a component on the canvas or in Layers to edit it.'),
      ...(nodesEmpty() ? [h('a', { class: 'btn btn--primary', href: '/examples', style: 'margin:0 auto;display:flex;width:max-content' }, 'Browse examples')] : []),
    );
    return;
  }
  const node = loc.node;
  const def = bySlug.get(node.slug);
  if (!def) { propsEl.replaceChildren(h('div', { class: 'empty-note' }, `Unknown component ${node.slug}`)); return; }

  const sorted = [...def.props].sort((a, b) => (a.kind === 'json' ? 1 : 0) - (b.kind === 'json' ? 1 : 0));
  const main = sorted.filter((p) => !['class'].includes(p.name));
  const fields = main.map((p) => { const c = propControl(p, node); return fieldShell(p, node, c.el, { inline: c.inline }); });

  const children: (HTMLElement | null)[] = [
    h('div', { class: 'node-head' },
      h('h2', {}, def.name),
      h('p', {}, def.description),
      h('div', { class: 'node-tools' },
        h('button', { class: 'btn btn--sm', type: 'button', onclick: () => moveSelected(-1), ...(loc.index === 0 ? { disabled: true } : {}) }, 'Move up'),
        h('button', { class: 'btn btn--sm', type: 'button', onclick: () => moveSelected(1), ...(loc.index === loc.list.length - 1 ? { disabled: true } : {}) }, 'Move down'),
        h('button', { class: 'btn btn--sm', type: 'button', onclick: duplicateSelected }, 'Duplicate'),
        h('button', { class: 'btn btn--sm btn--danger', type: 'button', onclick: removeSelected }, 'Delete'),
      ),
    ),
  ];
  if (def.slots.default) {
    const ta = h('textarea', { id: `f-${node.id}-__text`, rows: 3, placeholder: 'Text shown inside the component', style: 'font:inherit' }) as HTMLTextAreaElement;
    ta.value = node.text ?? '';
    ta.addEventListener('input', () => mutate(() => { if (ta.value) node.text = ta.value; else delete node.text; }, { key: `${node.id}:__text`, panels: false }));
    children.push(h('div', { class: 'field' }, h('div', { class: 'field__row' }, h('label', { for: ta.id }, 'Content')), ta, h('small', {}, 'Placed in the default slot. Drop other components onto this one in Layers to nest them.')));
  }
  if (!fields.length && !def.slots.default) children.push(h('div', { class: 'empty-note' }, 'This component has no editable props — it ships with built-in demo content you can edit after exporting.'));
  children.push(...fields);
  propsEl.replaceChildren(...children.filter((c): c is HTMLElement => c !== null));
}
const nodesEmpty = () => page().nodes.length === 0;

// ── pages ────────────────────────────────────────────────────────────────────────────────────
const pageSelect = $<HTMLSelectElement>('#page-select');
function renderPages() {
  pageSelect.replaceChildren(...doc.pages.map((p) => h('option', { value: p.id, ...(p.id === pageId ? { selected: true } : {}) }, `${p.name}  ${p.path}`)));
  ($('#doc-name') as HTMLInputElement).value = doc.name;
}
pageSelect.addEventListener('change', () => { pageId = pageSelect.value; selectedId = null; tops = []; frameScroll = 0; save(); renderLayers(); renderProps(); scheduleRender(0); });
$('#doc-name').addEventListener('input', (e) => mutate(() => { doc.name = (e.target as HTMLInputElement).value; }, { key: 'doc-name', panels: false, delay: 600 }));

// ── dialogs / toast ──────────────────────────────────────────────────────────────────────────
const dialog = $<HTMLDialogElement>('#dialog');
function openDialog(title: string, body: HTMLElement[], actions: { label: string; primary?: boolean; danger?: boolean; run: () => boolean | void }[] = []) {
  dialog.replaceChildren(
    h('div', { class: 'dialog__head' }, h('h2', {}, title), h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close', onclick: () => dialog.close() }, '✕')),
    h('div', { class: 'dialog__body' }, ...body),
    h('div', { class: 'dialog__foot' },
      h('button', { class: 'btn', type: 'button', onclick: () => dialog.close() }, actions.length ? 'Cancel' : 'Close'),
      ...actions.map((a) => h('button', { class: 'btn' + (a.primary ? ' btn--primary' : '') + (a.danger ? ' btn--danger' : ''), type: 'button', onclick: () => { if (a.run() !== false) dialog.close(); } }, a.label)),
    ),
  );
  dialog.showModal();
}
let toastTimer = 0;
function toast(msg: string, error = false) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.toggle('is-error', error);
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { el.hidden = true; }, error ? 6000 : 3500);
}

function pageDialog(existing?: BuilderPage) {
  const name = h('input', { type: 'text', id: 'pg-name', value: existing?.name ?? '', placeholder: 'Pricing', maxlength: '60' }) as HTMLInputElement;
  const pth = h('input', { type: 'text', id: 'pg-path', value: existing?.path ?? '', placeholder: '/pricing', maxlength: '60' }) as HTMLInputElement;
  const clean = (v: string) => { const s = v.toLowerCase().replace(/[^a-z0-9/-]/g, '-').replace(/\/+/g, '/').replace(/^\/+|\/+$/g, ''); return s ? '/' + s : '/'; };
  const actions = [{
    label: existing ? 'Save' : 'Add page', primary: true,
    run: () => {
      const n = name.value.trim() || 'Untitled';
      const p = clean(pth.value || n);
      if (doc.pages.some((x) => x.path === p && x.id !== existing?.id)) { toast(`Another page already uses ${p}`, true); return false; }
      if (existing) mutate(() => { existing.name = n; existing.path = p; });
      else { const np: BuilderPage = { id: uid(), name: n, path: p, nodes: [] }; mutate(() => { doc.pages.push(np); pageId = np.id; }); selectedId = null; tops = []; frameScroll = 0; renderLayers(); renderProps(); }
    },
  }, ...(existing && doc.pages.length > 1 ? [{
    label: 'Delete page', danger: true,
    run: () => { mutate(() => { doc.pages = doc.pages.filter((x) => x.id !== existing.id); pageId = doc.pages[0].id; }); selectedId = null; renderLayers(); renderProps(); },
  }] : [])];
  openDialog(existing ? 'Page settings' : 'New page', [
    h('div', { class: 'field' }, h('label', { for: 'pg-name' }, 'Name'), name),
    h('div', { class: 'field' }, h('label', { for: 'pg-path' }, 'URL path'), pth, h('small', {}, existing?.path === '/' ? 'The home page lives at "/" and exports to src/pages/index.astro.' : 'Exports to src/pages/<path>.astro')),
  ], actions);
  name.focus();
}
$('#page-add').addEventListener('click', () => pageDialog());
$('#page-settings').addEventListener('click', () => pageDialog(page()));

function themeDialog() {
  const cs = getComputedStyle(document.documentElement);
  const toHex = (v: string) => (/^#[0-9a-f]{6}$/i.test(v) ? v : /^#[0-9a-f]{3}$/i.test(v) ? '#' + [...v.slice(1)].map((c) => c + c).join('') : '#000000');
  const draft = { ...doc.theme };
  const rows: HTMLElement[] = [];
  for (const t of THEME_TOKENS) {
    const base = cs.getPropertyValue(t.key).trim();
    const input = h('input', { type: 'color', id: `th-${t.key}`, value: toHex(draft[t.key] ?? base), 'aria-label': t.label, oninput: (e: any) => { draft[t.key] = e.target.value; } });
    rows.push(h('label', { for: `th-${t.key}` }, t.label), input);
  }
  openDialog('Theme', [
    h('p', { style: 'margin:0;color:var(--text-2);font-size:13px' }, 'Overrides the design tokens for every component. They are exported as src/styles/theme.css.'),
    h('div', { class: 'theme-grid' }, ...rows),
  ], [
    { label: 'Reset', run: () => { mutate(() => { doc.theme = {}; }, { delay: 0 }); } },
    { label: 'Apply', primary: true, run: () => { mutate(() => { doc.theme = draft; }, { delay: 0 }); } },
  ]);
}
$('#theme-btn').addEventListener('click', themeDialog);

// ── examples (starting points) ───────────────────────────────────────────────────────────────
/** `/?example=<id>` loads a ready-made page from /examples (`blank` starts from an empty project). */
async function loadExampleFromUrl() {
  const id = new URLSearchParams(location.search).get('example');
  if (!id) return;
  history.replaceState(null, '', location.pathname);
  const hasWork = doc.pages.some((p) => p.nodes.length > 0);
  if (hasWork && !confirm('Replace your current project with this example? You can undo this with Ctrl+Z.')) return;
  let next: BuilderDoc | null = emptyDoc();
  if (id !== 'blank') {
    try {
      const list: { id: string; doc: unknown }[] = await (await fetch('/api/examples')).json();
      next = normalizeDoc(list.find((e) => e.id === id)?.doc);
    } catch { next = null; }
    if (!next) { toast('Could not load that example', true); return; }
  }
  const loaded = next;
  mutate(() => { doc = loaded; pageId = doc.pages[0].id; selectedId = null; }, { delay: 0 });
  ($('#doc-name') as HTMLInputElement).value = doc.name;
  toast(id === 'blank' ? 'Started a blank project' : `Loaded “${doc.name}” — edit anything, then Export.`);
}

// ── devices, tabs, search ────────────────────────────────────────────────────────────────────
document.querySelectorAll<HTMLElement>('[data-device]').forEach((b) => b.addEventListener('click', () => {
  $('#frame-wrap').dataset.device = b.dataset.device!;
  document.querySelectorAll<HTMLElement>('[data-device]').forEach((x) => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
  setTimeout(() => postToFrame({ type: 'select', id: selectedId }), 300);
}));
function showTab(which: 'props' | 'layers') {
  for (const t of ['props', 'layers'] as const) {
    const on = t === which;
    $(`#tab-${t}`).classList.toggle('is-active', on);
    $(`#tab-${t}`).setAttribute('aria-selected', String(on));
    ($(`#view-${t}`) as HTMLElement).hidden = !on;
  }
}
$('#tab-props').addEventListener('click', () => showTab('props'));
$('#tab-layers').addEventListener('click', () => showTab('layers'));
let searchTimer = 0;
$('#search').addEventListener('input', (e) => { clearTimeout(searchTimer); const v = (e.target as HTMLInputElement).value; searchTimer = window.setTimeout(() => { query = v; cap = PAGE_SIZE; renderPickers(); renderPalette(); }, 120); });

// ── save / open / export ─────────────────────────────────────────────────────────────────────
function download(blob: Blob, name: string) {
  const a = h('a', { href: URL.createObjectURL(blob), download: name }) as HTMLAnchorElement;
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'astro-site';
$('#save-json').addEventListener('click', () => { download(new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' }), 'ack.json'); toast('Saved ack.json — open it later with "Open".'); });
const fileInput = $<HTMLInputElement>('#file-input');
$('#open-json').addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', async () => {
  const file = fileInput.files?.[0];
  fileInput.value = '';
  if (!file) return;
  try {
    const next = normalizeDoc(JSON.parse(await file.text()));
    if (!next) throw new Error('not a builder project');
    mutate(() => { doc = next; pageId = doc.pages[0].id; selectedId = null; }, { delay: 0 });
    toast(`Opened “${doc.name}”`);
  } catch (e) { toast('Could not open that file: ' + (e as Error).message, true); }
});
$('#export').addEventListener('click', async () => {
  const btn = $('#export');
  btn.setAttribute('disabled', '');
  try {
    const res = await fetch('/api/export', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ doc }) });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
    const stats = JSON.parse(res.headers.get('x-ack-stats') || '{}');
    download(await res.blob(), `${slug(doc.name)}.zip`);
    openDialog('Your project is ready', [
      h('p', { style: 'margin:0' }, `Downloaded ${slug(doc.name)}.zip — ${stats.components ?? '?'} component(s), ${stats.files ?? '?'} files.`),
      h('pre', { style: 'margin:0;padding:12px;background:var(--bg);border:1px solid var(--line);border-radius:8px;overflow:auto;font:12px/1.6 ui-monospace,monospace' }, `unzip ${slug(doc.name)}.zip -d ${slug(doc.name)}\ncd ${slug(doc.name)}\nnpm install\nnpm run dev`),
      h('p', { style: 'margin:0;color:var(--text-2);font-size:13px' }, 'The project is plain Astro: components are copied as source, nothing depends on the kit at runtime. Keep ack.json to reopen it here later.'),
    ]);
  } catch (e) { toast((e as Error).message, true); }
  finally { btn.removeAttribute('disabled'); }
});

// ── keyboard ─────────────────────────────────────────────────────────────────────────────────
function handleKey(k: { key: string; ctrl?: boolean; shift?: boolean }) {
  const key = k.key.toLowerCase();
  if (k.ctrl && key === 'z') { k.shift ? redo() : undo(); return true; }
  if (k.ctrl && key === 'y') { redo(); return true; }
  if (k.ctrl && key === 'd') { duplicateSelected(); return true; }
  if (key === 'delete' || key === 'backspace') { removeSelected(); return true; }
  if (key === 'escape') { select(null); return true; }
  return false;
}
document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (t.matches?.('input,textarea,select,[contenteditable]') || dialog.open) return;
  if (handleKey({ key: e.key, ctrl: e.ctrlKey || e.metaKey, shift: e.shiftKey })) e.preventDefault();
});
$('#undo').addEventListener('click', undo);
$('#redo').addEventListener('click', redo);

// ── boot ─────────────────────────────────────────────────────────────────────────────────────
async function boot() {
  schema = await (await fetch('/api/schema')).json();
  bySlug = new Map(schema.components.map((c) => [c.slug, c]));
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    const restored = stored && normalizeDoc(stored.doc);
    if (restored) { doc = restored; pageId = doc.pages.some((p) => p.id === stored.pageId) ? stored.pageId : doc.pages[0].id; }
  } catch { /* corrupt storage: start fresh */ }
  renderPickers();
  renderPalette();
  renderPages();
  renderLayers();
  renderProps();
  $('#undo').setAttribute('disabled', '');
  $('#redo').setAttribute('disabled', '');
  renderNow();
  await loadExampleFromUrl();
}
boot();
