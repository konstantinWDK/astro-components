/**
 * brand-galaxy — the header logo's galaxy: a small spiral of gold stars, the same
 * family as the hero's Galaxy3D (5 arms, gold palette, nearly edge-on), drawn on a
 * 2D canvas so the header needs no WebGL or three.js.
 *
 * The canvas has no frame: it bleeds out of the menu bar on the left and fades into
 * it with a CSS mask. Hovering the brand spins the galaxy faster and brightens it.
 * It pauses when the tab is hidden and draws one still frame with reduced motion.
 */

const PALETTE = ['#fef3c7', '#fbbf24', '#d4a017', '#ffffff', '#b8860b', '#fde68a'];
const COUNT = 2600;
const ARMS = 5;
const SPIN = 1.5; // radians of twist per unit of radius
const TILT = 0.27; // view angle above the disc plane (rad)
const ROLL = -0.12; // slight clockwise roll of the whole disc

interface Star {
  x: number; // disc-plane position (unit radius ≈ 1)
  z: number;
  y: number; // thickness
  size: number;
  sprite: number;
  phase: number;
  speed: number;
}

function hex(c: string): [number, number, number] {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Soft round sprites, one per colour (outer stars lerp toward the cooler tones). */
function makeSprites(dpr: number): HTMLCanvasElement[] {
  const shades: string[] = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 3; j < 5; j++) {
      for (const t of [0.15, 0.55, 0.9]) {
        const a = hex(PALETTE[i]);
        const b = hex(PALETTE[j]);
        const m = a.map((v, k) => Math.round(v + (b[k] - v) * t));
        shades.push(`${m[0]},${m[1]},${m[2]}`);
      }
    }
  }
  const px = Math.ceil(8 * dpr);
  return shades.map((rgb) => {
    const c = document.createElement('canvas');
    c.width = c.height = px;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(px / 2, px / 2, 0, px / 2, px / 2, px / 2);
    grad.addColorStop(0, `rgba(${rgb},1)`);
    grad.addColorStop(0.35, `rgba(${rgb},0.55)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, px, px);
    return c;
  });
}

function makeStars(): Star[] {
  const stars: Star[] = [];
  const rnd = (p: number) => Math.pow(Math.random(), p) * (Math.random() < 0.5 ? 1 : -1);
  for (let i = 0; i < COUNT; i++) {
    // More stars near the core, like the hero galaxy seen from afar.
    const r = Math.pow(Math.random(), 1.35);
    const angle = ((i % ARMS) / ARMS) * Math.PI * 2 + r * SPIN * 2.2;
    const spread = 0.3 * r;
    const x = Math.cos(angle) * r + rnd(3) * spread;
    const z = Math.sin(angle) * r + rnd(3) * spread;
    const y = rnd(3) * 0.06 * (1 - r * 0.6);
    // Inner stars warm (shade groups 0–1), outer ones lighter / paler (group 2).
    const tone = Math.min(2, Math.floor(r * 2.6 + Math.random() * 0.5));
    const base = Math.floor(Math.random() * 3) * 6 + Math.floor(Math.random() * 2) * 3;
    stars.push({
      x, z, y,
      size: 0.45 + Math.random() * Math.random() * 1.35,
      sprite: base + tone,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.8,
    });
  }
  return stars;
}

export function startBrandGalaxy(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-brand-galaxy]');
  if (!canvas || canvas.dataset.ready) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.dataset.ready = '1';

  const brand = document.querySelector<HTMLElement>('.docs-header__brand');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stars = makeStars();
  let sprites: HTMLCanvasElement[] = [];
  let dpr = 1;
  let w = 0;
  let h = 0;
  let coreX = 80;
  let coreY = 50;
  let radius = 150;

  const resize = () => {
    const box = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = box.width;
    h = box.height;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    sprites = makeSprites(dpr);
    // Core position and size come from CSS custom properties, so the layout owns them.
    const style = getComputedStyle(canvas);
    coreX = parseFloat(style.getPropertyValue('--core-x')) || 80;
    coreY = parseFloat(style.getPropertyValue('--core-y')) || h / 2;
    radius = parseFloat(style.getPropertyValue('--radius')) || 150;
  };

  let rot = 0;
  let boost = 0; // 0 → 1 while the brand is hovered / focused
  let target = 0;
  let last = performance.now();
  let raf = 0;

  const draw = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    boost += (target - boost) * Math.min(1, dt * 4);
    rot += dt * (0.12 + boost * 0.55);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!sprites.length) return;

    const cx = coreX * dpr;
    const cy = coreY * dpr;
    const R = radius * dpr;

    // Core glow (pulses gently, brighter on hover).
    const pulse = 1 + Math.sin(now / 900) * 0.06 + boost * 0.25;
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.42 * pulse);
    glow.addColorStop(0, `rgba(254,243,199,${0.85 + boost * 0.15})`);
    glow.addColorStop(0.12, 'rgba(251,191,36,0.7)');
    glow.addColorStop(0.45, 'rgba(212,160,23,0.22)');
    glow.addColorStop(1, 'rgba(184,134,11,0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ROLL);
    ctx.scale(1, 0.38);
    ctx.translate(-cx, -cy);
    ctx.fillStyle = glow;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();

    ctx.globalCompositeOperation = 'lighter';
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    const ct = Math.cos(TILT);
    const st = Math.sin(TILT);
    const cr = Math.cos(ROLL);
    const sr = Math.sin(ROLL);
    const t = now / 1000;
    const bright = 0.75 + boost * 0.25;
    for (const p of stars) {
      const x = p.x * c - p.z * s;
      const z = p.x * s + p.z * c;
      // Tilt the disc toward the viewer, then roll it a touch.
      const vx = x;
      const vy = z * st + p.y * ct;
      const depth = z * ct - p.y * st; // > 0 = far side
      const sx = cx + (vx * cr - vy * sr) * R;
      const sy = cy + (vx * sr + vy * cr) * R;
      const tw = 0.6 + 0.4 * Math.sin(t * p.speed + p.phase);
      ctx.globalAlpha = Math.max(0, Math.min(1, tw * bright * (1 - depth * 0.35)));
      const size = p.size * (1 - depth * 0.18) * 2.5 * dpr;
      ctx.drawImage(sprites[p.sprite], sx - size / 2, sy - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  };

  const loop = (now: number) => {
    draw(now);
    raf = requestAnimationFrame(loop);
  };
  const play = () => {
    if (reduce || raf || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  resize();
  draw(performance.now());
  window.addEventListener('resize', () => {
    resize();
    if (reduce) draw(performance.now());
  }, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  if (brand) {
    const on = () => (target = 1);
    const off = () => (target = 0);
    brand.addEventListener('pointerenter', on);
    brand.addEventListener('pointerleave', off);
    brand.addEventListener('focus', on);
    brand.addEventListener('blur', off);
  }
  play();
}
