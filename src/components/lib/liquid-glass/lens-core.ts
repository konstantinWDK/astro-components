// src/components/lib/liquid-glass/lens-core.ts
// ─────────────────────────────────────────────────────────────
// Liquid glass lens over an image — WebGL, zero dependencies.
//
// Unlike glass-core.ts (which bends the live page through an SVG backdrop-filter
// and only refracts in Chromium), the lens owns its picture: the image is drawn
// in WebGL and refracted through a rounded-rect lens in the shader, so it looks
// the same in Chrome, Firefox and Safari.
//
// The lens behaves like a thick convex block of glass:
//   · the middle magnifies what is under it;
//   · the bevel bends the picture hard towards the rim and, near the edge, pulls in
//     what lies just outside the lens (as real glass does at a steep edge);
//   · red, green and blue bend by different amounts (dispersion);
//   · a light rim, a highlight and a soft shadow give it volume.
// Dragging moves it on springs, so it stretches along the motion and settles
// with a small wobble. Arrow keys move it too.
//
// Markup (LiquidGlassLens.astro renders it):
//   [data-lg-lens]            root, with data-x/y (0–100 %), data-w/h/r (px),
//                             data-refraction/dispersion/highlight (0–100), data-blur (px)
//     img.lg-lens__img        the picture (also the no-WebGL fallback)
//     canvas.lg-lens__gl      where the lens is drawn
//     .lg-lens__glass         the focusable lens handle + its text
// ─────────────────────────────────────────────────────────────

import { Spring, animate, prefersReducedMotion } from './glass-core';

export interface LensOptions {
  x: number; // lens centre, % of the width
  y: number; // lens centre, % of the height
  width: number; // px
  height: number; // px
  radius: number; // px
  refraction: number; // 0–100
  dispersion: number; // 0–100
  highlight: number; // 0–100
  blur: number; // px
}

export interface LensApi {
  /** Change any option; the lens redraws on the next frame. */
  set(options: Partial<LensOptions>): void;
  /** Current options. */
  get(): LensOptions;
  /** Draw a different picture: a URL, an image or a canvas (e.g. a generated pattern). */
  setSource(source: string | HTMLImageElement | HTMLCanvasElement): void;
  /** Redraw now (call after painting into a canvas source). */
  redraw(): void;
}

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;      // canvas size, px
uniform vec4 uCover;    // uv scale.xy, uv offset.xy (object-fit: cover)
uniform vec4 uLens;     // centre.xy, half size.xy (px)
uniform float uRadius;
uniform float uRefr;    // 0–1
uniform float uDisp;    // 0–1
uniform float uHigh;    // 0–1
uniform float uBlur;    // px
uniform float uScale;   // device pixels per CSS px

vec3 scene(vec2 px) {
  vec2 uv = px / uRes * uCover.xy + uCover.zw;
  // Past the picture's edge, mirror it (clamping would smear the last row into streaks).
  uv = 1.0 - abs(1.0 - mod(uv, 2.0));
  return texture2D(uTex, uv).rgb;
}

float sdRound(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec3 blurred(vec2 px, float rad) {
  if (rad < 0.5) return scene(px);
  vec3 acc = scene(px) * 2.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.7853982;
    acc += scene(px + vec2(cos(a), sin(a)) * rad);
  }
  return acc / 10.0;
}

void main() {
  vec2 p = vUv * uRes;
  vec2 c = uLens.xy;
  vec2 hb = uLens.zw;
  float r = min(uRadius, min(hb.x, hb.y));
  vec2 rel = p - c;
  float d = sdRound(rel, hb, r);
  vec3 bg = scene(p);

  // Soft shadow under the lens, a little below it.
  float sd = sdRound(rel - vec2(0.0, 14.0 * uScale), hb, r);
  float shadow = (1.0 - smoothstep(-8.0 * uScale, 34.0 * uScale, sd)) * step(0.0, d);
  bg *= 1.0 - 0.38 * shadow;

  if (d > 1.0) { gl_FragColor = vec4(bg, 1.0); return; }

  // Outward normal of the outline.
  vec2 e = vec2(1.0, 0.0);
  vec2 n = vec2(sdRound(rel + e.xy, hb, r) - sdRound(rel - e.xy, hb, r), sdRound(rel + e.yx, hb, r) - sdRound(rel - e.yx, hb, r));
  n = length(n) > 1e-4 ? normalize(n) : vec2(0.0);

  float bevel = max(6.0 * uScale, min(hb.x, hb.y) * 0.55);
  float t = clamp(-d / bevel, 0.0, 1.0);          // 0 at the rim, 1 where the bevel ends
  float edge = pow(1.0 - t, 1.7);                 // steep at the rim, flat inside

  // Magnify the middle, then bend the bevel outwards (it reaches past the rim).
  float zoom = 1.0 + 0.24 * uRefr;
  vec2 target = c + rel / zoom + n * edge * bevel * 1.9 * uRefr;
  vec2 off = target - p;

  float k = uDisp * 0.14;
  float rb = uBlur * uScale;
  vec3 col;
  col.r = blurred(p + off * (1.0 + k), rb).r;
  col.g = blurred(p + off, rb).g;
  col.b = blurred(p + off * (1.0 - k), rb).b;

  // Volume: a touch brighter, a thin lit rim, a highlight on the top-left slope,
  // a darker bottom-right edge.
  vec2 L = normalize(vec2(-0.6, -0.8));
  float lit = max(0.0, dot(n, L));     // edges facing the light
  float away = max(0.0, dot(n, -L));
  float rim = 1.0 - smoothstep(0.0, 2.2 * uScale, abs(d + 1.2 * uScale));
  col = col * 1.03 + 0.015;
  col += uHigh * (rim * (0.35 + 0.65 * lit) + edge * lit * 0.22);
  col *= 1.0 - edge * away * 0.22;

  float a = clamp(0.5 - d, 0.0, 1.0);
  gl_FragColor = vec4(mix(bg, col, a), 1.0);
}`;

const lenses = new WeakMap<HTMLElement, LensApi>();
const num = (v: string | undefined, d: number) => (v !== undefined && v !== '' && !Number.isNaN(Number(v)) ? Number(v) : d);

function readOptions(root: HTMLElement): LensOptions {
  const d = root.dataset;
  return {
    x: num(d.x, 50),
    y: num(d.y, 50),
    width: num(d.w, 260),
    height: num(d.h, 340),
    radius: num(d.r, 32),
    refraction: num(d.refraction, 70),
    dispersion: num(d.dispersion, 40),
    highlight: num(d.highlight, 80),
    blur: num(d.blur, 0),
  };
}

function setup(root: HTMLElement): LensApi | null {
  const existing = lenses.get(root);
  if (existing) return existing;
  const canvas = root.querySelector<HTMLCanvasElement>('.lg-lens__gl');
  const glass = root.querySelector<HTMLElement>('.lg-lens__glass');
  const img = root.querySelector<HTMLImageElement>('.lg-lens__img');
  if (!canvas || !glass) return null;

  const opts = readOptions(root);
  // Springs: position (%), and the gel stretch that follows the speed.
  const px = new Spring(opts.x, 16, 0.62);
  const py = new Spring(opts.y, 16, 0.62);
  const sx = new Spring(1, 18, 0.45);
  const sy = new Spring(1, 18, 0.45);

  // The lens never outgrows its frame (small screens): at most 86% of each side.
  const lensW = () => Math.min(opts.width, (root.clientWidth || opts.width) * 0.86);
  const lensH = () => Math.min(opts.height, (root.clientHeight || opts.height) * 0.86);

  const placeGlass = () => {
    glass.style.left = `${px.value}%`;
    glass.style.top = `${py.value}%`;
    glass.style.width = `${lensW()}px`;
    glass.style.height = `${lensH()}px`;
    glass.style.borderRadius = `${opts.radius}px`;
    glass.style.scale = `${sx.value.toFixed(4)} ${sy.value.toFixed(4)}`;
  };

  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
  let source: TexImageSource | null = null;
  let ready = false;
  let draw = () => {};

  if (gl) {
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = sh(gl.VERTEX_SHADER, VERT);
    const fs = sh(gl.FRAGMENT_SHADER, FRAG);
    const prog = vs && fs ? gl.createProgram() : null;
    if (prog && vs && fs) {
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
    }
    if (prog && gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const u = (name: string) => gl.getUniformLocation(prog, name);
      const uRes = u('uRes'), uCover = u('uCover'), uLens = u('uLens'), uRadius = u('uRadius');
      const uRefr = u('uRefr'), uDisp = u('uDisp'), uHigh = u('uHigh'), uBlur = u('uBlur'), uScale = u('uScale');
      let srcW = 1;
      let srcH = 1;
      let uploaded: TexImageSource | null = null;

      draw = () => {
        if (!source) return;
        const rect = root.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cw = Math.round(rect.width * dpr);
        const ch = Math.round(rect.height * dpr);
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
        }
        gl.viewport(0, 0, cw, ch);
        if (uploaded !== source || source instanceof HTMLCanvasElement) {
          try {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
          } catch {
            // Cross-origin image without CORS: keep the plain <img> fallback.
            root.classList.remove('is-gl');
            return;
          }
          uploaded = source;
          srcW = (source as HTMLImageElement).naturalWidth || (source as HTMLCanvasElement).width || 1;
          srcH = (source as HTMLImageElement).naturalHeight || (source as HTMLCanvasElement).height || 1;
        }
        // object-fit: cover
        const boxA = cw / ch;
        const imgA = srcW / srcH;
        const scx = imgA > boxA ? boxA / imgA : 1;
        const scy = imgA > boxA ? 1 : imgA / boxA;
        gl.uniform2f(uRes, cw, ch);
        gl.uniform4f(uCover, scx, scy, (1 - scx) / 2, (1 - scy) / 2);
        gl.uniform4f(uLens, (px.value / 100) * cw, (py.value / 100) * ch, (lensW() * sx.value * dpr) / 2, (lensH() * sy.value * dpr) / 2);
        gl.uniform1f(uRadius, opts.radius * dpr);
        gl.uniform1f(uRefr, opts.refraction / 100);
        gl.uniform1f(uDisp, opts.dispersion / 100);
        gl.uniform1f(uHigh, opts.highlight / 100);
        gl.uniform1f(uBlur, opts.blur);
        gl.uniform1f(uScale, dpr);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (!ready) {
          ready = true;
          root.classList.add('is-gl');
        }
      };
    }
  }

  let pending = false;
  const redraw = () => {
    placeGlass();
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      draw();
    });
  };

  const setSource = (s: string | HTMLImageElement | HTMLCanvasElement) => {
    if (typeof s === 'string') {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.decoding = 'async';
      im.onload = () => {
        source = im;
        redraw();
      };
      im.src = s;
      if (img) img.src = s;
    } else if (s instanceof HTMLImageElement && !s.complete) {
      s.addEventListener('load', () => setSource(s), { once: true });
    } else {
      source = s;
      redraw();
    }
  };

  // Springs drive the lens while it moves; one shared rAF loop for all of them.
  const springs = [px, py, sx, sy];
  let moving = false;
  const run = () => {
    if (moving) return;
    if (prefersReducedMotion()) {
      springs.forEach((s) => s.snap());
      redraw();
      return;
    }
    moving = true;
    animate((dt) => {
      springs.forEach((s) => s.step(dt));
      placeGlass();
      draw();
      if (springs.every((s) => s.resting)) {
        springs.forEach((s) => s.snap());
        placeGlass();
        draw();
        moving = false;
        return false;
      }
      return true;
    });
  };

  const clampX = (v: number) => {
    const w = root.clientWidth || 1;
    const m = (lensW() / 2 / w) * 100;
    return Math.min(100 - m, Math.max(m, v));
  };
  const clampY = (v: number) => {
    const h = root.clientHeight || 1;
    const m = (lensH() / 2 / h) * 100;
    return Math.min(100 - m, Math.max(m, v));
  };

  const moveTo = (x: number, y: number) => {
    const nx = clampX(x);
    const ny = clampY(y);
    // Stretch along the motion, thin across it (volume roughly kept).
    const dx = Math.abs(nx - px.target);
    const dy = Math.abs(ny - py.target);
    px.target = nx;
    py.target = ny;
    opts.x = nx;
    opts.y = ny;
    sx.velocity += Math.min(dx, 6) * 0.35 - Math.min(dy, 6) * 0.15;
    sy.velocity += Math.min(dy, 6) * 0.35 - Math.min(dx, 6) * 0.15;
    run();
    root.dispatchEvent(new CustomEvent('lens-move', { detail: { x: nx, y: ny } }));
  };

  // Pointer: grab the lens anywhere on it and drag; a press elsewhere jumps it there.
  let grab: { id: number; ox: number; oy: number } | null = null;
  const toPct = (e: PointerEvent) => {
    const r = root.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };
  root.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || (e.target as Element).closest('a, button, input, textarea, select, [contenteditable]')) return;
    const p = toPct(e);
    const onLens = glass.contains(e.target as Node);
    grab = { id: e.pointerId, ox: onLens ? px.target - p.x : 0, oy: onLens ? py.target - p.y : 0 };
    root.setPointerCapture?.(e.pointerId);
    root.classList.add('is-dragging');
    if (!onLens) moveTo(p.x, p.y);
    e.preventDefault();
  });
  root.addEventListener('pointermove', (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    const p = toPct(e);
    moveTo(p.x + grab.ox, p.y + grab.oy);
  });
  const release = () => {
    grab = null;
    root.classList.remove('is-dragging');
  };
  root.addEventListener('pointerup', release);
  root.addEventListener('pointercancel', release);

  glass.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 8 : 2;
    const k: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const v = k[e.key];
    if (!v) return;
    e.preventDefault();
    moveTo(px.target + v[0], py.target + v[1]);
  });

  new ResizeObserver(() => {
    px.snap(clampX(px.target));
    py.snap(clampY(py.target));
    redraw();
  }).observe(root);

  const api: LensApi = {
    set(next) {
      Object.assign(opts, next);
      if (next.x !== undefined || next.y !== undefined) {
        px.snap(clampX(opts.x));
        py.snap(clampY(opts.y));
      }
      redraw();
    },
    get: () => ({ ...opts, x: px.target, y: py.target }),
    setSource,
    redraw,
  };
  lenses.set(root, api);

  placeGlass();
  if (img) setSource(img);
  return api;
}

/** The lens API for a `[data-lg-lens]` element (sets it up on first use). */
export function getLens(root: HTMLElement): LensApi | null {
  return setup(root);
}

let started = false;
/** Sets up every lens on the page, now and after Astro view transitions. Runs once. */
export function startLiquidLens(): void {
  if (started || typeof document === 'undefined') return;
  started = true;
  const boot = () => document.querySelectorAll<HTMLElement>('[data-lg-lens]').forEach((el) => setup(el));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
  document.addEventListener('astro:page-load', boot);
}
