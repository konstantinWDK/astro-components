// builder/src/scripts/canvas-bridge.ts
// Runs inside the preview iframe. Turns clicks into selections, draws the selection / hover
// outlines and the drop guide, and keeps the editor informed about layout and scroll.
// Messages are same-origin only.

const overlay = document.getElementById('__ack_overlay') as HTMLElement;
let selected: string | null = null;
let hovered: string | null = null;
let guideY: number | null = null;

const nodeEl = (id: string) => document.querySelector<HTMLElement>(`ack-node[data-ack-node="${CSS.escape(id)}"]`);
const post = (msg: Record<string, unknown>) => parent.postMessage({ ack: true, ...msg }, location.origin);

/** Union of the rects of an <ack-node>'s element children (the node itself is display: contents). */
function rectOf(el: HTMLElement): DOMRect | null {
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  const visit = (parentEl: Element) => {
    for (const child of Array.from(parentEl.children)) {
      if (child.tagName === 'ACK-NODE') continue; // nested nodes are laid out inside their parent anyway
      const r = child.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      left = Math.min(left, r.left); top = Math.min(top, r.top);
      right = Math.max(right, r.right); bottom = Math.max(bottom, r.bottom);
    }
  };
  visit(el);
  if (!isFinite(left)) { // children are only nested nodes: fall back to the full contents range
    const range = document.createRange();
    range.selectNodeContents(el);
    const r = range.getBoundingClientRect();
    return r.width || r.height ? r : null;
  }
  return new DOMRect(left, top, right - left, bottom - top);
}

function box(cls: string, el: HTMLElement, label?: string) {
  const r = rectOf(el);
  if (!r) return;
  const div = document.createElement('div');
  div.className = `box ${cls}`;
  div.style.cssText = `left:${r.left + scrollX}px;top:${r.top + scrollY}px;width:${r.width}px;height:${r.height}px`;
  if (label) {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = label;
    div.append(tag);
  }
  overlay.append(div);
}

function draw() {
  overlay.replaceChildren();
  if (hovered && hovered !== selected) { const el = nodeEl(hovered); if (el) box('hover', el); }
  if (selected) { const el = nodeEl(selected); if (el) box('sel', el, el.dataset.ackSlug); }
  if (guideY !== null) {
    const g = document.createElement('div');
    g.className = 'drop';
    g.style.cssText = `left:0;width:${document.documentElement.clientWidth}px;top:${guideY - 1}px`;
    overlay.append(g);
  }
}

function reportLayout() {
  const tops = Array.from(document.querySelectorAll<HTMLElement>('body > ack-node')).map((el) => {
    const r = rectOf(el);
    return { id: el.dataset.ackNode!, top: r ? r.top + scrollY : 0, bottom: r ? r.bottom + scrollY : 0 };
  });
  post({ type: 'layout', tops, height: document.documentElement.scrollHeight, scrollY });
  draw();
}

const nodeFrom = (target: EventTarget | null) => (target as Element | null)?.closest?.('ack-node') as HTMLElement | null;

// Clicks select instead of navigating / submitting.
document.addEventListener('click', (e) => {
  const el = nodeFrom(e.target);
  e.preventDefault();
  e.stopPropagation();
  if (el) post({ type: 'select', id: el.dataset.ackNode });
}, true);
// Forward editor shortcuts (delete, undo…) typed while the preview has focus.
document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (t.matches?.('input,textarea,select,[contenteditable]')) return;
  if (['Delete', 'Backspace', 'Escape'].includes(e.key) || ((e.ctrlKey || e.metaKey) && ['z', 'y', 'd'].includes(e.key.toLowerCase()))) {
    e.preventDefault();
    post({ type: 'key', key: e.key, ctrl: e.ctrlKey || e.metaKey, shift: e.shiftKey });
  }
}, true);
document.addEventListener('submit', (e) => e.preventDefault(), true);

document.addEventListener('mouseover', (e) => {
  const id = nodeFrom(e.target)?.dataset.ackNode ?? null;
  if (id !== hovered) { hovered = id; post({ type: 'hover', id }); draw(); }
});
document.addEventListener('mouseleave', () => { hovered = null; post({ type: 'hover', id: null }); draw(); });

let scrollTimer = 0;
addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(() => post({ type: 'scroll', y: scrollY }), 80);
}, { passive: true });
addEventListener('resize', reportLayout);
new ResizeObserver(reportLayout).observe(document.body);

addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data?.ack) return;
  const m = e.data;
  if (m.type === 'select') {
    selected = m.id;
    draw();
    // Bring the selection into view when it was picked from the layers panel.
    if (m.reveal && m.id) {
      const el = nodeEl(m.id);
      const r = el && rectOf(el);
      if (r && (r.bottom < 0 || r.top > innerHeight)) scrollTo({ top: r.top + scrollY - 80, behavior: 'smooth' });
    }
  } else if (m.type === 'hover') { hovered = m.id; draw(); }
  else if (m.type === 'scrollTo') scrollTo(0, m.y);
  else if (m.type === 'guide') { guideY = m.y; draw(); }
});

addEventListener('load', () => { reportLayout(); post({ type: 'ready' }); });
