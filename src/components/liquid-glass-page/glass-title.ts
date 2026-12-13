// src/components/liquid-glass-page/glass-title.ts
// Landing hero only: the giant "Liquid Glass" letters, each one a piece of glass.
//
// The DOM keeps the real text (layout, fonts, accessibility). This module reads
// where every letter sits and redraws it in WebGL as glass: the animated backdrop
// behind the hero is refracted through the shape of the glyph, with a colour
// fringe, a light rim and a highlight. Letters fall in one by one with gravity,
// bounce and squash like gel when they land, and each landing sends a ripple
// through the backdrop. Hover wobbles a letter; a click throws it up again.
//
// How the glass is built:
//   · each glyph is pre-rendered once into a small sprite: green = sharp coverage,
//     red = blurred coverage (a smooth "height" dome over the letter);
//   · every frame the sprites are composited (with their fall/squash transform)
//     into one height texture, plus soft rings for the ripples (blue channel);
//   · the shader bends the backdrop along the height gradient, per colour channel.
//
// No WebGL → the letters fall with a CSS animation instead. Reduced motion → the
// glass letters are drawn already in place, without falling or ripples.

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
uniform sampler2D uScene;
uniform sampler2D uHeight;
uniform vec2 uPx;
uniform float uBend;

vec2 slope(int ch, vec2 d) {
  vec4 l = texture2D(uHeight, vUv - vec2(d.x, 0.0));
  vec4 r = texture2D(uHeight, vUv + vec2(d.x, 0.0));
  vec4 u = texture2D(uHeight, vUv - vec2(0.0, d.y));
  vec4 b = texture2D(uHeight, vUv + vec2(0.0, d.y));
  return ch == 0 ? vec2(r.r - l.r, b.r - u.r) : vec2(r.b - l.b, b.b - u.b);
}

void main() {
  vec4 h = texture2D(uHeight, vUv);
  float m = h.g;                       // sharp glyph coverage
  vec2 d = uPx * 2.0;
  vec2 n = slope(0, d);                // letter dome (red)
  vec2 w = slope(2, d);                // ripples on the backdrop (blue)
  float sl = length(n);
  float wl = length(w);
  // Soft shadow the letters drop onto the backdrop, down and to the right.
  float shadow = texture2D(uHeight, vUv - uPx * vec2(8.0, 18.0)).r * (1.0 - m) * 0.38;

  float alpha = max(m, max(smoothstep(0.002, 0.02, wl), min(1.0, shadow * 3.0)));
  if (alpha < 0.002) { gl_FragColor = vec4(0.0); return; }

  // Refraction: bend the backdrop along the slope, each channel a bit further.
  vec2 off = -(n * m * uBend + w * uBend * 0.8) * uPx;
  vec3 col;
  col.r = texture2D(uScene, vUv + off * 0.84).r;
  col.g = texture2D(uScene, vUv + off).g;
  col.b = texture2D(uScene, vUv + off * 1.2).b;

  vec2 nn = sl > 0.0001 ? n / sl : vec2(0.0);
  vec2 toLight = normalize(vec2(-0.6, -0.8));
  float edge = smoothstep(0.02, 0.16, sl) * m;
  float lit = max(0.0, dot(-nn, -toLight));   // edges facing the light
  float away = max(0.0, dot(nn, -toLight));   // edges facing away
  vec3 N = normalize(vec3(-n * 8.0, 1.0));
  vec3 L = normalize(vec3(-0.5, -0.75, 0.85));
  float spec = pow(max(dot(reflect(-L, N), vec3(0.0, 0.0, 1.0)), 0.0), 36.0);

  vec3 c = mix(col, col * 1.14 + vec3(0.07, 0.075, 0.09), m);
  c += m * spec * 1.1;
  c += edge * lit * 0.7;
  c *= 1.0 - edge * away * 0.45;
  c *= 1.0 - shadow;
  gl_FragColor = vec4(c * alpha, alpha);
}`;

interface Letter {
  el: HTMLElement;
  sprite: HTMLCanvasElement;
  ax: number; // sprite anchor (pivot) inside the sprite
  ay: number;
  px: number; // pivot in canvas px: centre of the glyph on the baseline
  py: number;
  w: number;
  y: number; // offset above the resting place (negative = in the air)
  vy: number;
  rot: number;
  vrot: number;
  s: number; // vertical squash/stretch (1 = rest)
  vs: number;
  delay: number;
  state: 'wait' | 'air' | 'rest';
  hover: boolean;
}

interface Ripple { x: number; y: number; t0: number; amp: number; size: number }

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const G = 5400; // gravity, px/s²

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
  return s;
}

function texture(gl: WebGLRenderingContext) {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

/**
 * Does `ctx.filter = 'blur()'` actually blur? Older Safari ignores it, so test the
 * result (a blurred dot must spread) instead of trusting the property. Cached.
 */
let blurSupport: boolean | undefined;
function canvasBlur(): boolean {
  if (blurSupport !== undefined) return blurSupport;
  const c = document.createElement('canvas');
  c.width = c.height = 9;
  const x = c.getContext('2d', { willReadFrequently: true });
  if (!x) return (blurSupport = false);
  x.filter = 'blur(2px)';
  x.fillStyle = '#fff';
  x.fillRect(4, 4, 1, 1);
  blurSupport = x.getImageData(1, 4, 1, 1).data[3] > 0;
  return blurSupport;
}

/**
 * Fallback for canvasBlur() === false. The glyph is drawn white; this turns it into the
 * same sprite the filter path makes (red = blurred coverage, green = sharp coverage),
 * blurring with three box passes per axis, which approximate a Gaussian of `sigma`.
 * Runs once per letter on layout, never per frame. Pixels are opaque so the sprite
 * still adds cleanly with 'lighter' (black adds nothing).
 */
function blurSprite(x: CanvasRenderingContext2D, w: number, h: number, sigma: number) {
  const img = x.getImageData(0, 0, w, h);
  const d = img.data;
  const sharp = new Uint8ClampedArray(w * h);
  for (let i = 0; i < w * h; i++) sharp[i] = d[i * 4 + 3];
  const a = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) a[i] = sharp[i];
  const b = new Float32Array(w * h);
  const r = Math.max(1, Math.round(sigma));
  const pass = (src: Float32Array, dst: Float32Array, horizontal: boolean) => {
    const lines = horizontal ? h : w;
    const len = horizontal ? w : h;
    const step = horizontal ? 1 : w;
    const norm = 1 / (2 * r + 1);
    for (let line = 0; line < lines; line++) {
      const base = horizontal ? line * w : line;
      let acc = 0;
      for (let k = -r; k <= r; k++) acc += src[base + Math.min(len - 1, Math.max(0, k)) * step];
      for (let i = 0; i < len; i++) {
        dst[base + i * step] = acc * norm;
        const add = Math.min(len - 1, i + r + 1);
        const sub = Math.max(0, i - r);
        acc += src[base + add * step] - src[base + sub * step];
      }
    }
  };
  for (let n = 0; n < 3; n++) {
    pass(a, b, true);
    pass(b, a, false);
  }
  for (let i = 0; i < w * h; i++) {
    d[i * 4] = a[i];
    d[i * 4 + 1] = sharp[i];
    d[i * 4 + 2] = 0;
    d[i * 4 + 3] = 255;
  }
  x.putImageData(img, 0, 0);
}

function setup(hero: HTMLElement) {
  if (hero.dataset.glassTitleReady) return;
  hero.dataset.glassTitleReady = '';
  const canvas = hero.querySelector<HTMLCanvasElement>('[data-glass-title-gl]');
  const title = hero.querySelector<HTMLElement>('[data-glass-title]');
  const stage = hero.querySelector<HTMLCanvasElement>('[data-liquid-stage]');
  const els = [...hero.querySelectorAll<HTMLElement>('[data-glass-letter]')];
  if (!canvas || !title || !stage || !els.length) return;

  const fallback = () => {
    hero.classList.remove('is-pending');
    hero.classList.add('is-css-fall');
    setTimeout(() => hero.classList.add('is-landed'), reduce.matches ? 0 : 1500);
  };

  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return fallback();

  let prog: WebGLProgram;
  try {
    prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  } catch {
    return fallback();
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const uPx = gl.getUniformLocation(prog, 'uPx');
  const uBend = gl.getUniformLocation(prog, 'uBend');
  gl.uniform1i(gl.getUniformLocation(prog, 'uScene'), 0);
  gl.uniform1i(gl.getUniformLocation(prog, 'uHeight'), 1);
  gl.activeTexture(gl.TEXTURE0);
  const sceneTex = texture(gl);
  gl.activeTexture(gl.TEXTURE1);
  const heightTex = texture(gl);

  // 2D work canvases: the cropped backdrop and the height field.
  const scene = document.createElement('canvas');
  const sctx = scene.getContext('2d')!;
  const height = document.createElement('canvas');
  const hctx = height.getContext('2d')!;

  let scale = 1; // texture px per CSS px
  let cw = 0;
  let ch = 0;
  let letters: Letter[] = [];
  const ripples: Ripple[] = [];
  let started = false;
  let visible = true;
  let raf = 0;
  let last = 0;
  let landedAll = false;

  function layout() {
    const heroRect = hero.getBoundingClientRect();
    const titleRect = title!.getBoundingClientRect();
    cw = heroRect.width;
    ch = Math.ceil(titleRect.bottom - heroRect.top + titleRect.height * 0.45);
    scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas!.style.height = `${ch}px`;
    for (const c of [canvas!, scene, height]) {
      c.width = Math.max(1, Math.round(cw * scale));
      c.height = Math.max(1, Math.round(ch * scale));
    }
    gl!.viewport(0, 0, canvas!.width, canvas!.height);
    gl!.uniform2f(uPx, 1 / height.width, 1 / height.height);
    gl!.uniform1f(uBend, 95 * scale);

    const cs = getComputedStyle(els[0]);
    const size = parseFloat(cs.fontSize) * scale;
    const font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
    const probe = document.createElement('canvas').getContext('2d')!;
    probe.font = font;
    const m = probe.measureText('Hg');
    const asc = m.fontBoundingBoxAscent;
    const desc = m.fontBoundingBoxDescent;
    // Inline-block with line-height: 1 → the baseline sits half-leading + ascent down.
    const baseline = (size - (asc + desc)) / 2 + asc;
    const blur = Math.max(4, size * 0.075);
    const pad = Math.ceil(blur * 3);

    const prev = new Map(letters.map((l) => [l.el, l]));
    letters = els.map((el) => {
      const r = el.getBoundingClientRect();
      const w = r.width * scale;
      const sprite = document.createElement('canvas');
      sprite.width = Math.ceil(w + pad * 2 + size * 0.2);
      sprite.height = Math.ceil(size + pad * 2);
      const x = sprite.getContext('2d')!;
      x.font = font;
      x.textBaseline = 'alphabetic';
      const ch0 = el.textContent || '';
      // Red: blurred coverage → height dome. Green: sharp coverage → the glyph.
      if (canvasBlur()) {
        x.filter = `blur(${blur}px)`;
        x.fillStyle = '#f00';
        x.fillText(ch0, pad, pad + baseline);
        x.filter = 'none';
        x.globalCompositeOperation = 'lighter';
        x.fillStyle = '#0f0';
        x.fillText(ch0, pad, pad + baseline);
      } else {
        x.fillStyle = '#fff';
        x.fillText(ch0, pad, pad + baseline);
        blurSprite(x, sprite.width, sprite.height, blur);
      }
      const old = prev.get(el);
      return {
        el,
        sprite,
        ax: pad + w / 2,
        ay: pad + baseline,
        px: (r.left - heroRect.left) * scale + w / 2,
        py: (r.top - heroRect.top) * scale + baseline,
        w,
        y: old ? old.y : 0,
        vy: old ? old.vy : 0,
        rot: old ? old.rot : 0,
        vrot: old ? old.vrot : 0,
        s: old ? old.s : 1,
        vs: old ? old.vs : 0,
        delay: old ? old.delay : 0,
        state: old ? old.state : 'rest',
        hover: false,
      } as Letter;
    });
  }

  function drop(order: number[]) {
    const now = performance.now();
    order.forEach((idx, k) => {
      const l = letters[idx];
      l.state = 'wait';
      l.delay = now + 250 + k * 95 + Math.random() * 70;
      l.y = -(l.py + l.sprite.height + 40 * scale + Math.random() * 260 * scale);
      l.vy = 0;
      l.rot = (Math.random() - 0.5) * 0.9;
      l.vrot = (Math.random() - 0.5) * 3;
      l.s = 1.12;
      l.vs = 0;
    });
  }

  function step(dt: number, now: number) {
    let busy = false;
    for (const l of letters) {
      if (l.state === 'wait') {
        busy = true;
        if (now >= l.delay) l.state = 'air';
        continue;
      }
      if (l.state === 'air') {
        busy = true;
        l.vy += G * scale * dt;
        l.y += l.vy * dt;
        l.rot += l.vrot * dt;
        if (l.y >= 0) {
          const impact = l.vy / scale;
          l.y = 0;
          // Squash on impact, bounce a little, settle the tilt.
          l.vs -= Math.min(5.5, impact * 0.0032);
          if (impact > 260) {
            l.vy = -l.vy * 0.24;
            ripples.push({ x: l.px, y: l.py, t0: now, amp: Math.min(1, impact / 2200), size: l.w * 1.9 });
          } else {
            l.vy = 0;
            l.state = 'rest';
          }
          l.vrot *= 0.3;
        }
      }
      // Springs: squash/stretch and tilt (underdamped → gel wobble).
      const ks = 230, cs = 9;
      l.vs += (-(l.s - 1) * ks - l.vs * cs) * dt;
      l.s += l.vs * dt;
      if (l.state !== 'air' || l.y > -4 * scale) {
        const kr = 120, cr = 11;
        l.vrot += (-l.rot * kr - l.vrot * cr) * dt;
      }
      l.rot += l.vrot * dt * (l.state === 'air' ? 0 : 1);
      if (Math.abs(l.s - 1) > 0.002 || Math.abs(l.vs) > 0.01 || Math.abs(l.rot) > 0.002) busy = true;
    }
    for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t0 > 1400) ripples.splice(i, 1);
    if (ripples.length) busy = true;
    if (!landedAll && letters.every((l) => l.state === 'rest')) {
      landedAll = true;
      hero.classList.add('is-landed');
    }
    return busy;
  }

  function paint(now: number) {
    // Backdrop: the same pixels the page shows behind the canvas.
    const sr = stage!.getBoundingClientRect();
    const cr = canvas!.getBoundingClientRect();
    const k = stage!.width / Math.max(1, sr.width);
    sctx.drawImage(stage!, (cr.left - sr.left) * k, (cr.top - sr.top) * k, cr.width * k, cr.height * k, 0, 0, scene.width, scene.height);

    hctx.globalCompositeOperation = 'source-over';
    hctx.fillStyle = '#000';
    hctx.fillRect(0, 0, height.width, height.height);
    hctx.globalCompositeOperation = 'lighter';
    for (const l of letters) {
      if (l.state === 'wait') continue;
      const sy = Math.max(0.55, l.s);
      const sx = 1 + (1 - sy) * 0.85;
      hctx.save();
      hctx.translate(l.px, l.py + l.y);
      hctx.rotate(l.rot);
      hctx.scale(sx, sy);
      hctx.drawImage(l.sprite, -l.ax, -l.ay);
      hctx.restore();
    }
    for (const r of ripples) {
      const u = (now - r.t0) / 1400;
      const rad = 12 + r.size * 1.6 * Math.pow(u, 0.65);
      const wid = 10 * scale + rad * 0.12;
      const a = r.amp * Math.pow(1 - u, 1.7) * 0.85;
      hctx.save();
      hctx.translate(r.x, r.y + 6 * scale);
      hctx.scale(1, 0.3);
      const g = hctx.createRadialGradient(0, 0, Math.max(0, rad - wid), 0, 0, rad + wid);
      g.addColorStop(0, 'rgba(0,0,255,0)');
      g.addColorStop(0.5, `rgba(0,0,255,${a})`);
      g.addColorStop(1, 'rgba(0,0,255,0)');
      hctx.fillStyle = g;
      hctx.fillRect(-rad - wid, -rad - wid, (rad + wid) * 2, (rad + wid) * 2);
      hctx.restore();
    }

    gl!.activeTexture(gl!.TEXTURE0);
    gl!.bindTexture(gl!.TEXTURE_2D, sceneTex);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, scene);
    gl!.activeTexture(gl!.TEXTURE1);
    gl!.bindTexture(gl!.TEXTURE_2D, heightTex);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, height);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
  }

  function frame(now: number) {
    raf = 0;
    if (!visible) return;
    const dt = Math.min(0.033, (now - (last || now)) / 1000);
    const busy = step(dt, now);
    // Settled letters only need to follow the slow backdrop drift (~30 fps).
    if (busy || now - last >= 33 || !last) {
      paint(now);
      last = now;
    }
    if (!reduce.matches || busy) raf = requestAnimationFrame(frame);
  }
  const kick = () => {
    if (!raf && visible) raf = requestAnimationFrame(frame);
  };

  const start = () => {
    layout();
    hero.classList.add('is-gl');
    hero.classList.remove('is-pending');
    if (reduce.matches) {
      landedAll = true;
      hero.classList.add('is-landed');
    } else {
      // Left to right with a little shuffle, so it reads as rain, not a queue.
      const order = letters.map((_, i) => i).sort((a, b) => a + (Math.random() - 0.5) * 2.4 - b);
      drop(order);
    }
    started = true;
    kick();
  };

  document.fonts.ready.then(start);

  new ResizeObserver(() => {
    if (!started) return;
    layout();
    kick();
  }).observe(title);

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) {
      last = 0;
      kick();
    }
  }).observe(hero);

  // Hover wobbles a letter, a click throws it up again.
  const hit = (e: PointerEvent) => {
    const r = canvas!.getBoundingClientRect();
    const x = (e.clientX - r.left) * scale;
    const y = (e.clientY - r.top) * scale;
    return letters.find((l) => l.state === 'rest' && Math.abs(x - l.px) < l.w / 2 && y < l.py + l.sprite.height * 0.08 && y > l.py - l.ay * 0.95);
  };
  hero.addEventListener('pointermove', (e) => {
    if (!started || reduce.matches) return;
    const l = hit(e);
    for (const o of letters) {
      if (o === l && !o.hover) {
        o.vs += 1.6;
        o.vrot += (Math.random() - 0.5) * 2.2;
        kick();
      }
      o.hover = o === l;
    }
  });
  hero.addEventListener('pointerleave', () => letters.forEach((l) => (l.hover = false)));
  hero.addEventListener('click', (e) => {
    if (!started || reduce.matches || (e.target as Element).closest('a, button, input, label, [data-lg]')) return;
    const l = hit(e as PointerEvent);
    if (!l) return;
    l.state = 'air';
    l.vy = -(1500 + Math.random() * 400) * scale;
    l.vrot = (Math.random() - 0.5) * 7;
    l.vs += 1.2;
    kick();
  });

  reduce.addEventListener('change', kick);
}

export function startGlassTitle(): void {
  const boot = () => document.querySelectorAll<HTMLElement>('[data-glass-title-hero]').forEach(setup);
  boot();
  document.addEventListener('astro:page-load', boot);
}
