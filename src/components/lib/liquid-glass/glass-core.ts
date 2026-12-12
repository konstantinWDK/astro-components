// src/components/lib/liquid-glass/glass-core.ts
// ─────────────────────────────────────────────────────────────
// Liquid glass engine — zero dependencies, ~6 kB.
//
// Every element with `data-lg` becomes a lens:
//
//   1. Refraction — a displacement map is drawn for the element's own size and
//      corner radius (a rounded-rect bevel: flat in the middle, steep at the rim).
//      It feeds an SVG filter used as `backdrop-filter`, so whatever sits behind
//      the element bends at the edges. Red, green and blue are displaced by
//      slightly different amounts for a thin chromatic fringe.
//      Only Chromium applies SVG filters to the backdrop; elsewhere the CSS in
//      liquid-glass.css keeps a frosted blur, so the glass always stays readable.
//   2. Motion — `data-lg-motion="swell press pull light"` adds damped springs:
//      the glass swells under the pointer, bulges on press, stretches like gel
//      when dragged and snaps back with a wobble. `light` moves a soft highlight
//      with the pointer. `prefers-reduced-motion` turns the springs off.
//
// Options (data attributes on the host):
//   data-lg-refraction  displacement strength in px (default 48)
//   data-lg-bevel       rim width in px (default: 30% of the short side, 8–28)
//   data-lg-dispersion  0–1 colour split at the rim (default 0.25)
//   data-lg-motion      space-separated: swell press pull light
// ─────────────────────────────────────────────────────────────

const SVG_NS = 'http://www.w3.org/2000/svg';

/** Chromium is the only engine that renders `backdrop-filter: url(#svg-filter)`. */
export const supportsRefraction = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands;
  return !!brands?.some((b) => /Chromium/i.test(b.brand));
};

export const prefersReducedMotion = (): boolean =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── Springs ──────────────────────────────────────────────────

/** Damped harmonic spring. `omega` = stiffness (rad/s), `zeta` = damping ratio (<1 wobbles). */
export class Spring {
  value: number;
  target: number;
  velocity = 0;
  constructor(value: number, public omega = 14, public zeta = 0.6) {
    this.value = value;
    this.target = value;
  }
  step(dt: number): void {
    const accel = -this.omega * this.omega * (this.value - this.target) - 2 * this.zeta * this.omega * this.velocity;
    this.velocity += accel * dt;
    this.value += this.velocity * dt;
  }
  get resting(): boolean {
    return Math.abs(this.value - this.target) < 1e-4 && Math.abs(this.velocity) < 1e-3;
  }
  snap(v = this.target): void {
    this.value = this.target = v;
    this.velocity = 0;
  }
}

type Tick = (dt: number) => boolean; // return true while still moving
const ticks = new Set<Tick>();
let frame = 0;
let last = 0;

function loop(now: number): void {
  const dt = Math.min((now - last) / 1000, 1 / 30);
  last = now;
  for (const tick of ticks) if (!tick(dt)) ticks.delete(tick);
  frame = ticks.size ? requestAnimationFrame(loop) : 0;
}

/** Run `tick` every frame until it returns false. Shared by every glass element. */
export function animate(tick: Tick): void {
  ticks.add(tick);
  if (!frame) {
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }
}

/** Integrate a group of springs until all rest, calling `apply` each frame. */
export function runSprings(springs: Spring[], apply: () => void): void {
  if (prefersReducedMotion()) {
    springs.forEach((s) => s.snap());
    apply();
    return;
  }
  animate((dt) => {
    springs.forEach((s) => s.step(dt));
    apply();
    if (springs.every((s) => s.resting)) {
      springs.forEach((s) => s.snap());
      apply();
      return false;
    }
    return true;
  });
}

// ── Displacement map ─────────────────────────────────────────

/**
 * Paints a displacement map for a rounded rectangle.
 * R/G encode the x/y offset (128 = none). Inside the rim every pixel samples the
 * backdrop a little closer to the centre, more strongly the nearer it is to the edge,
 * which reads as a thick convex lens.
 */
function paintMap(w: number, h: number, radius: number, bevel: number): string {
  // Draw at 1:1 up to 720 px on the long side (a coarser map shows as blocky steps
  // at the rim); the filter stretches it back up beyond that.
  const k = Math.min(1, 720 / Math.max(w, h));
  const cw = Math.max(2, Math.round(w * k));
  const ch = Math.max(2, Math.round(h * k));
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const img = ctx.createImageData(cw, ch);
  const data = img.data;
  const hw = w / 2;
  const hh = h / 2;
  const r = Math.min(radius, hw, hh);

  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      // Pixel centre in element space, relative to the centre.
      const px = (x + 0.5) / k - hw;
      const py = (y + 0.5) / k - hh;
      const qx = Math.abs(px) - (hw - r);
      const qy = Math.abs(py) - (hh - r);
      let nx = 0;
      let ny = 0;
      let edge: number; // distance to the outline, positive inside
      if (qx > 0 && qy > 0) {
        const len = Math.hypot(qx, qy) || 1;
        edge = r - len;
        nx = (qx / len) * Math.sign(px);
        ny = (qy / len) * Math.sign(py);
      } else if (qx > qy) {
        edge = r - qx;
        nx = Math.sign(px);
      } else {
        edge = r - qy;
        ny = Math.sign(py);
      }
      const i = (y * cw + x) * 4;
      let dx = 0;
      let dy = 0;
      if (edge > 0) {
        const t = Math.min(edge / bevel, 1);
        // Steep at the rim, flat by the time the bevel ends.
        const mag = Math.pow(1 - t, 1.8);
        dx = -nx * mag;
        dy = -ny * mag;
      }
      data[i] = 128 + dx * 127;
      data[i + 1] = 128 + dy * 127;
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

// ── Filters ──────────────────────────────────────────────────

let defs: SVGSVGElement | null = null;
let uid = 0;

function getDefs(): SVGSVGElement {
  if (defs && defs.isConnected) return defs;
  defs = document.createElementNS(SVG_NS, 'svg');
  defs.setAttribute('aria-hidden', 'true');
  defs.setAttribute('focusable', 'false');
  defs.setAttribute('width', '0');
  defs.setAttribute('height', '0');
  defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  defs.dataset.lgDefs = '';
  document.body.appendChild(defs);
  return defs;
}

function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, val] of Object.entries(attrs)) el.setAttribute(key, String(val));
  return el;
}

/**
 * Builds (or rebuilds) the SVG filter for one host, in CSS pixels.
 * Chromium evaluates a backdrop-filter's SVG filter in CSS pixels only when the
 * element has its own compositing layer (otherwise in device pixels, which breaks
 * on HiDPI screens), so liquid-glass.css gives every ready host `will-change: transform`.
 */
function buildFilter(id: string, w: number, h: number, map: string, scale: number, dispersion: number): void {
  const old = document.getElementById(id);
  const filter = svg('filter', {
    id,
    x: 0,
    y: 0,
    width: w,
    height: h,
    filterUnits: 'userSpaceOnUse',
    'color-interpolation-filters': 'sRGB',
  });
  filter.appendChild(svg('feImage', { href: map, x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'map' }));

  if (dispersion <= 0) {
    filter.appendChild(svg('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale, xChannelSelector: 'R', yChannelSelector: 'G' }));
  } else {
    // One displacement per channel, then add them back together.
    const split = dispersion * 0.3;
    const channels: [string, number, string][] = [
      ['r', scale * (1 + split), '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0'],
      ['g', scale, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0'],
      ['b', scale * (1 - split), '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0'],
    ];
    for (const [name, s, matrix] of channels) {
      filter.appendChild(svg('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale: s, xChannelSelector: 'R', yChannelSelector: 'G', result: `d${name}` }));
      filter.appendChild(svg('feColorMatrix', { in: `d${name}`, type: 'matrix', values: matrix, result: name }));
    }
    filter.appendChild(svg('feBlend', { in: 'r', in2: 'g', mode: 'screen', result: 'rg' }));
    filter.appendChild(svg('feBlend', { in: 'rg', in2: 'b', mode: 'screen' }));
  }

  if (old) old.replaceWith(filter);
  else getDefs().appendChild(filter);
}

// ── Hosts ────────────────────────────────────────────────────

interface Host {
  el: HTMLElement;
  id: string;
  key: string;
  queued: boolean;
}

const hosts = new Map<HTMLElement, Host>();
const refract = supportsRefraction();

const resizer =
  typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver((entries) => entries.forEach((e) => queue(e.target as HTMLElement)))
    : null;

function readRadius(el: HTMLElement, w: number, h: number): number {
  const raw = getComputedStyle(el).borderTopLeftRadius;
  const v = parseFloat(raw) || 0;
  return Math.min(raw.endsWith('%') ? (v / 100) * Math.min(w, h) : v, w / 2, h / 2);
}

function update(host: Host): void {
  host.queued = false;
  const { el } = host;
  if (!el.isConnected) return forget(el);
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  if (!w || !h) return;
  const radius = readRadius(el, w, h);
  const bevel = Number(el.dataset.lgBevel) || Math.max(8, Math.min(28, Math.min(w, h) * 0.3));
  const scale = el.dataset.lgRefraction !== undefined ? Number(el.dataset.lgRefraction) : 48;
  const dispersion = el.dataset.lgDispersion !== undefined ? Number(el.dataset.lgDispersion) : 0.25;
  const key = `${w}x${h}r${radius}b${bevel}s${scale}d${dispersion}`;
  if (key === host.key) return;
  host.key = key;
  buildFilter(host.id, w, h, paintMap(w, h, radius, bevel), scale, dispersion);
  el.style.setProperty('--lg-filter', `url(#${host.id})`);
  el.dataset.lgReady = '';
}

function queue(el: HTMLElement): void {
  const host = hosts.get(el);
  if (!host || host.queued) return;
  host.queued = true;
  requestAnimationFrame(() => update(host));
}

function forget(el: HTMLElement): void {
  const host = hosts.get(el);
  if (!host) return;
  resizer?.unobserve(el);
  document.getElementById(host.id)?.remove();
  hosts.delete(el);
}

/** Force a rebuild after changing data-lg-* options at runtime. */
export function refreshGlass(el: HTMLElement): void {
  const host = hosts.get(el);
  if (host) {
    host.key = '';
    queue(el);
  }
}

// ── Motion ───────────────────────────────────────────────────

const HOVER = 1.035;
const PRESS = 1.07;
const PULL_REACH = 14; // px the glass may travel before the rubber band stops it
const DRAG_START = 4; // px of movement before a press becomes a pull

function bindMotion(el: HTMLElement): void {
  const flags = new Set((el.dataset.lgMotion ?? '').split(/\s+/).filter(Boolean));
  if (!flags.size) return;
  // X and Y swell with different springs so the glass wobbles like a drop.
  const sx = new Spring(1, 17, 0.45);
  const sy = new Spring(1, 12, 0.36);
  const tx = new Spring(0, 16, 0.42);
  const ty = new Spring(0, 16, 0.42);
  const light = new Spring(0, 10, 1);
  const springs = [sx, sy, tx, ty, light];
  let hovering = false;
  let pressing = false;
  let start: { x: number; y: number; id: number } | null = null;
  let pulling = false;

  const disabled = () => el.matches(':disabled, [aria-disabled="true"]');
  const apply = () => {
    el.style.scale = `${sx.value.toFixed(4)} ${sy.value.toFixed(4)}`;
    el.style.translate = `${tx.value.toFixed(2)}px ${ty.value.toFixed(2)}px`;
    el.style.setProperty('--lg-light', light.value.toFixed(3));
  };
  const settle = () => {
    const base = pressing && flags.has('press') ? PRESS : hovering && flags.has('swell') ? HOVER : 1;
    if (!pulling) {
      sx.target = sy.target = base;
      tx.target = ty.target = 0;
    }
    light.target = flags.has('light') && (hovering || pressing) ? 1 : 0;
    runSprings(springs, apply);
  };
  const rubber = (d: number) => Math.sign(d) * PULL_REACH * (1 - Math.exp(-Math.abs(d) / (PULL_REACH * 2.2)));

  el.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || disabled()) return;
    hovering = true;
    settle();
  });
  el.addEventListener('pointerleave', () => {
    hovering = false;
    if (!start) pressing = false;
    settle();
  });
  el.addEventListener('pointermove', (e) => {
    if (flags.has('light')) {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--lg-mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      el.style.setProperty('--lg-my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    }
    if (!start || e.pointerId !== start.id || !flags.has('pull') || prefersReducedMotion()) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!pulling && Math.hypot(dx, dy) < DRAG_START) return;
    pulling = true;
    const w = el.offsetWidth || 1;
    const h = el.offsetHeight || 1;
    const base = flags.has('press') ? PRESS : 1;
    // Stretch along the drag, thin out across it — volume is (roughly) kept.
    const stretchX = Math.min(Math.abs(dx) / w, 1) * 0.12;
    const stretchY = Math.min(Math.abs(dy) / h, 1) * 0.12;
    sx.target = base + stretchX - stretchY * 0.5;
    sy.target = base + stretchY - stretchX * 0.5;
    tx.target = rubber(dx);
    ty.target = rubber(dy);
    runSprings(springs, apply);
  });
  el.addEventListener('pointerdown', (e) => {
    if (disabled() || e.button !== 0) return;
    pressing = true;
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    if (flags.has('pull')) el.setPointerCapture?.(e.pointerId);
    settle();
  });
  // A pull is a gesture, not a click: swallow the click that follows it.
  let swallowClick = false;
  el.addEventListener(
    'click',
    (e) => {
      if (!swallowClick) return;
      swallowClick = false;
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );
  const release = () => {
    if (!start) return;
    swallowClick = pulling;
    if (swallowClick) setTimeout(() => (swallowClick = false), 0);
    start = null;
    pressing = false;
    pulling = false;
    // A looser spring on release gives the gel swing-back.
    tx.zeta = ty.zeta = 0.32;
    settle();
    setTimeout(() => (tx.zeta = ty.zeta = 0.42), 600);
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
  el.addEventListener('lostpointercapture', release);
}

// ── Init ─────────────────────────────────────────────────────

/** Turns every `[data-lg]` inside `root` into a lens. Safe to call repeatedly. */
export function initLiquidGlass(root: ParentNode = document): void {
  for (const el of hosts.keys()) if (!el.isConnected) forget(el);
  root.querySelectorAll<HTMLElement>('[data-lg]').forEach((el) => {
    if (hosts.has(el)) return;
    const host: Host = { el, id: `lg-${++uid}`, key: '', queued: false };
    hosts.set(el, host);
    if (refract) {
      resizer?.observe(el);
      queue(el);
    }
    bindMotion(el);
  });
}

let started = false;

/**
 * Boots the engine for the whole page: now (or on DOMContentLoaded) and after every
 * Astro view transition. Safe to call from every component script; it runs once.
 *
 * Components call this explicitly instead of relying on `import './glass-core'`:
 * the package declares `"sideEffects": false`, so production bundlers drop
 * side-effect-only imports and the glass would silently fall back to plain blur.
 */
export function startLiquidGlass(): void {
  if (started || typeof document === 'undefined') return;
  started = true;
  const boot = () => initLiquidGlass();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
  // Astro view transitions swap the page without a reload.
  document.addEventListener('astro:page-load', boot);
}
