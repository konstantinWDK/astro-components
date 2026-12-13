// src/components/docs/stage-lens.ts
// Refraction for Firefox and Safari on the liquid-glass demo stages (docs, notes, landing).
//
// The library bends the backdrop with an SVG filter inside `backdrop-filter`, which only
// Chromium renders; elsewhere the glass falls back to frosted blur. On our demo stages we
// know exactly what is behind the glass: the animated canvas from liquid-stage.ts. So in
// those browsers we redraw the rim of every glass element over that canvas in WebGL —
// a rounded-rect lens with the same refraction, bevel and dispersion the SVG engine uses —
// on a canvas layered right above the stage, and lighten the glass's own blur so the bend
// shows through. One shared WebGL context serves every stage (browsers cap live contexts).

import { supportsRefraction } from '../lib/liquid-glass/glass-core';

const MAX = 16;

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
uniform vec2 uRes;
uniform int uN;
uniform vec4 uRect[${MAX}];   // x, y, w, h (canvas px, y down)
uniform vec4 uShape[${MAX}];  // radius, bevel, max offset, dispersion

float sdRound(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 px = vUv * uRes;
  vec2 off = vec2(0.0);
  float a = 0.0;
  float disp = 0.0;
  for (int i = 0; i < ${MAX}; i++) {
    if (i >= uN) break;
    vec4 R = uRect[i];
    vec4 S = uShape[i];
    vec2 hb = R.zw * 0.5;
    vec2 p = px - (R.xy + hb);
    float r = min(S.x, min(hb.x, hb.y));
    float d = sdRound(p, hb, r);
    if (d > 0.5) continue;
    vec2 n = vec2(
      sdRound(p + vec2(1.0, 0.0), hb, r) - sdRound(p - vec2(1.0, 0.0), hb, r),
      sdRound(p + vec2(0.0, 1.0), hb, r) - sdRound(p - vec2(0.0, 1.0), hb, r)
    );
    n = length(n) > 0.0001 ? normalize(n) : vec2(0.0);
    // Strongest at the rim, gone after the bevel: a thick lens edge.
    float t = clamp(1.0 + d / S.y, 0.0, 1.0);
    off = -n * t * t * S.z;
    disp = S.w;
    a = clamp(0.5 - d, 0.0, 1.0) * smoothstep(0.0, 0.12, t);
  }
  if (a <= 0.001) { gl_FragColor = vec4(0.0); return; }
  vec2 k = 1.0 / uRes;
  vec3 c;
  c.r = texture2D(uTex, (px + off * (1.0 - disp * 0.5)) * k).r;
  c.g = texture2D(uTex, (px + off) * k).g;
  c.b = texture2D(uTex, (px + off * (1.0 + disp * 0.5)) * k).b;
  gl_FragColor = vec4(c * a, a);
}`;

interface Ctx {
  gl: WebGLRenderingContext;
  canvas: HTMLCanvasElement;
  uRes: WebGLUniformLocation | null;
  uN: WebGLUniformLocation | null;
  uRect: WebGLUniformLocation | null;
  uShape: WebGLUniformLocation | null;
}

let shared: Ctx | null | undefined;
const overlays = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();
const rects = new Float32Array(MAX * 4);
const shapes = new Float32Array(MAX * 4);

/** Refraction is redrawn here only where the browser cannot do it natively. */
export const lensEnabled = typeof window !== 'undefined' && !supportsRefraction();

function context(): Ctx | null {
  if (shared !== undefined) return shared;
  shared = null;
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT);
  const fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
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
  gl.uniform1i(gl.getUniformLocation(prog, 'uTex'), 0);

  // Glass drawn over by a lens keeps only its light blur, so the bend stays visible.
  const style = document.createElement('style');
  style.textContent = `.lg-glass[data-lg-canvas-lens]{-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-saturate)) brightness(1.04);backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-saturate)) brightness(1.04)}`;
  document.head.appendChild(style);

  shared = {
    gl,
    canvas,
    uRes: gl.getUniformLocation(prog, 'uRes'),
    uN: gl.getUniformLocation(prog, 'uN'),
    uRect: gl.getUniformLocation(prog, 'uRect'),
    uShape: gl.getUniformLocation(prog, 'uShape'),
  };
  return shared;
}

function overlayFor(stage: HTMLCanvasElement): HTMLCanvasElement {
  let o = overlays.get(stage);
  if (!o || !o.isConnected) {
    o = document.createElement('canvas');
    // Same class and scoped-style attribute → same box, opacity and mask as the stage.
    o.className = stage.className;
    for (const a of stage.getAttributeNames()) if (a.startsWith('data-astro-cid')) o.setAttribute(a, '');
    o.setAttribute('aria-hidden', 'true');
    o.dataset.lgLensLayer = '';
    stage.after(o);
    overlays.set(stage, o);
  }
  return o;
}

/** Redraws the glass rims over `stage`. Call after every stage frame. */
export function paintLens(stage: HTMLCanvasElement): void {
  if (!lensEnabled || !stage.width) return;
  const c = context();
  const host = stage.parentElement;
  if (!c || !host) return;
  const overlay = overlayFor(stage);
  const sr = stage.getBoundingClientRect();
  if (!sr.width || !sr.height) return;
  if (overlay.width !== stage.width || overlay.height !== stage.height) {
    overlay.width = stage.width;
    overlay.height = stage.height;
  }
  const k = stage.width / sr.width;

  let n = 0;
  for (const el of host.querySelectorAll<HTMLElement>('[data-lg]')) {
    if (n >= MAX) break;
    const r = el.getBoundingClientRect();
    if (!r.width || r.right < sr.left || r.left > sr.right || r.bottom < sr.top || r.top > sr.bottom) continue;
    el.dataset.lgCanvasLens = '';
    const scale = el.offsetWidth ? r.width / el.offsetWidth : 1;
    const radius = (parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0) * scale;
    const w = r.width;
    const h = r.height;
    const bevel = Number(el.dataset.lgBevel) || Math.max(8, Math.min(28, Math.min(w, h) * 0.3));
    const refraction = el.dataset.lgRefraction !== undefined ? Number(el.dataset.lgRefraction) : 48;
    const dispersion = el.dataset.lgDispersion !== undefined ? Number(el.dataset.lgDispersion) : 0.25;
    rects.set([(r.left - sr.left) * k, (r.top - sr.top) * k, w * k, h * k], n * 4);
    shapes.set([radius * k, bevel * k, refraction * 0.5 * k, dispersion], n * 4);
    n++;
  }

  const ctx2d = overlay.getContext('2d');
  if (!ctx2d) return;
  ctx2d.clearRect(0, 0, overlay.width, overlay.height);
  if (!n) return;

  const { gl, canvas } = c;
  if (canvas.width !== stage.width || canvas.height !== stage.height) {
    canvas.width = stage.width;
    canvas.height = stage.height;
  }
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, stage);
  gl.uniform2f(c.uRes, canvas.width, canvas.height);
  gl.uniform1i(c.uN, n);
  gl.uniform4fv(c.uRect, rects);
  gl.uniform4fv(c.uShape, shapes);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  ctx2d.drawImage(canvas, 0, 0);
}
