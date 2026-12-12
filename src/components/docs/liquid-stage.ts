// src/components/docs/liquid-stage.ts
// Animated canvas backdrop for the liquid-glass preview stages (docs only).
//
// Glass needs detail behind it to show the bend, but a photo makes the text on
// top hard to read. This canvas keeps both: soft colour blobs drift slowly under
// a fine line pattern (the lines are what visibly bend at the rim), all held to a
// low brightness so white text keeps ≥ 4.5:1 contrast anywhere on the stage.
// Colours come from the theme tokens, so the light theme gets a light stage.
//
// Scenes: 'aurora' (blobs + square grid) and 'lines' (blobs + diagonal stripes).
// Only visible stages animate; prefers-reduced-motion draws one still frame.

import { paintLens } from './stage-lens';

type Scene = 'aurora' | 'lines';

interface Stage {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  scene: Scene;
  seed: number;
  visible: boolean;
  w: number;
  h: number;
}

const stages = new Map<HTMLCanvasElement, Stage>();
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;
let last = 0;
let palette: { base: string; ink: string; blobs: string[]; dark: boolean } | null = null;

function readPalette() {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
  const ink = v('--ink-rgb', '255 255 255');
  // Dark theme ⇔ the foreground ink is light.
  const dark = ink.split(/\s+/).map(Number).reduce((a, b) => a + b, 0) > 380;
  palette = {
    base: v('--c-bg-1', '#0a0a0a'),
    ink,
    dark,
    blobs: [v('--chart-1', '#3987e5'), v('--chart-7', '#9085e9'), v('--chart-3', '#199e70'), v('--chart-5', '#d55181')],
  };
}

function resize(stage: Stage) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const { width, height } = stage.canvas.getBoundingClientRect();
  stage.w = width;
  stage.h = height;
  stage.canvas.width = Math.max(1, Math.round(width * dpr));
  stage.canvas.height = Math.max(1, Math.round(height * dpr));
  stage.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function draw(stage: Stage, t: number) {
  if (!palette) readPalette();
  const p = palette!;
  const { ctx, w, h, seed } = stage;
  if (!w || !h) return;

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = p.base;
  ctx.fillRect(0, 0, w, h);

  // Blobs: large, soft, slow. Alpha is capped so the stage never gets bright.
  const blobAlpha = p.dark ? 0.42 : 0.3;
  const r = Math.max(w, h) * 0.38;
  p.blobs.forEach((color, i) => {
    const phase = seed + i * 1.7;
    const x = w * (0.5 + 0.38 * Math.sin(t * 0.00011 * (i + 2) + phase));
    const y = h * (0.5 + 0.34 * Math.cos(t * 0.00009 * (i + 3) + phase * 1.3));
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    ctx.globalAlpha = blobAlpha;
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

  // Line pattern: the detail the glass visibly bends.
  ctx.globalAlpha = 1;
  ctx.strokeStyle = `rgb(${p.ink} / 0.2)`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  const drift = reduce.matches ? 0 : (t * 0.006) % 24;
  if (stage.scene === 'lines') {
    for (let x = -h + drift; x < w + h; x += 18) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
    }
  } else {
    for (let x = 0.5 + (drift % 28); x < w; x += 28) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0.5; y < h; y += 28) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
  }
  ctx.stroke();

  // Firefox/Safari: redraw the glass rims over this frame (no-op in Chromium).
  paintLens(stage.canvas);
}

function loop(now: number) {
  // ~30 fps is plenty for a slow drift and halves the backdrop-filter work.
  if (now - last >= 33) {
    last = now;
    for (const s of stages.values()) if (s.visible) draw(s, now);
  }
  frame = [...stages.values()].some((s) => s.visible) && !reduce.matches ? requestAnimationFrame(loop) : 0;
}

function kick() {
  if (!frame && !reduce.matches) frame = requestAnimationFrame(loop);
}

const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const s = stages.get(e.target as HTMLCanvasElement);
    if (s) s.visible = e.isIntersecting;
  }
  kick();
});

const ro = new ResizeObserver((entries) => {
  for (const e of entries) {
    const s = stages.get(e.target as HTMLCanvasElement);
    if (!s) continue;
    resize(s);
    draw(s, performance.now());
  }
});

function boot() {
  for (const [canvas] of stages) {
    if (!canvas.isConnected) {
      io.unobserve(canvas);
      ro.unobserve(canvas);
      stages.delete(canvas);
    }
  }
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-liquid-stage]').forEach((canvas, i) => {
    if (stages.has(canvas)) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const stage: Stage = {
      canvas,
      ctx,
      scene: canvas.dataset.liquidStage === 'lines' ? 'lines' : 'aurora',
      seed: i * 2.3,
      visible: false,
      w: 0,
      h: 0,
    };
    stages.set(canvas, stage);
    resize(stage);
    draw(stage, 0);
    io.observe(canvas);
    ro.observe(canvas);
  });
}

let started = false;

/**
 * Starts every `canvas[data-liquid-stage]` on the page and keeps them in sync with
 * theme switches, reduced motion and view transitions. Runs once.
 *
 * Callers import and call this instead of `import './liquid-stage'`: the package
 * declares `"sideEffects": false`, so production builds drop side-effect-only imports.
 */
export function startLiquidStages(): void {
  if (started) return;
  started = true;

  // Theme switch: re-read the tokens and repaint.
  new MutationObserver(() => {
    readPalette();
    for (const s of stages.values()) draw(s, performance.now());
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  reduce.addEventListener('change', () => {
    for (const s of stages.values()) draw(s, performance.now());
    kick();
  });

  boot();
  document.addEventListener('astro:page-load', boot);
}
