---
/**
 * LightboxCarousel — Photo grid that opens a full-screen carousel in a native
 * <dialog> when you click a photo. Arrows, keys and swipe inside the lightbox.
 *
 * @param {Photo[]} photos - Photos: { image, alt, caption? }.
 * @param {string} variant - Grid layout (grid|mosaic|row).
 * @param {string} size - Thumbnail size (sm|md|lg).
 * @param {string} label - Accessible name of the gallery.
 * @param {string} class - Extra CSS class.
 *
 * Accessibility: native modal dialog (focus trap, Escape closes, focus
 * returns to the thumbnail), labelled buttons, live caption with position.
 */
import type { HTMLAttributes } from 'astro/types';

interface Photo { image: string; alt: string; caption?: string }
interface Props extends HTMLAttributes<'section'> {
  photos?: Photo[];
  variant?: 'grid' | 'mosaic' | 'row';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const {
  photos = [
    { image: '/images/festival/hero.webp', alt: 'Crowd at the main stage', caption: 'Main stage, Friday' },
    { image: '/images/festival/stage-sol.webp', alt: 'Sunset stage', caption: 'Sol stage at sunset' },
    { image: '/images/festival/stage-luna.webp', alt: 'Night stage with lasers', caption: 'Luna stage' },
    { image: '/images/festival/stage-bosque.webp', alt: 'Forest stage', caption: 'Bosque stage' },
    { image: '/images/tech-event/hero.webp', alt: 'Conference hall', caption: 'Keynote hall' },
    { image: '/images/theater/hero.webp', alt: 'Theatre curtain', caption: 'Opening night' },
  ],
  variant = 'grid',
  size = 'md',
  label = 'Gallery',
  class: className,
  ...rest
} = Astro.props;
const id = `lbc-${Math.random().toString(36).slice(2, 8)}`;
---

<section class:list={['lb-carousel', `lb-carousel--${variant}`, `lb-carousel--${size}`, className]} aria-label={label} data-lb-carousel {...rest}>
  <ul class="lb-carousel__grid">
    {photos.map((p, i) => (
      <li>
        <button type="button" class="lb-carousel__thumb" data-open={i} aria-label={`Open photo ${i + 1}: ${p.alt}`} aria-haspopup="dialog" aria-controls={id}>
          <img src={p.image} alt="" loading="lazy" decoding="async" width="600" height="400" />
        </button>
      </li>
    ))}
  </ul>
  <dialog id={id} class="lb-carousel__dialog" aria-label={`${label} viewer`}>
    <div class="lb-carousel__viewer">
      {photos.map((p, i) => (
        <figure class="lb-carousel__slide" data-slide={i} hidden>
          <img src={p.image} alt={p.alt} loading="lazy" decoding="async" width="1600" height="1067" />
        </figure>
      ))}
      <p class="lb-carousel__caption" aria-live="polite" data-caption></p>
      <button type="button" class="lb-carousel__btn lb-carousel__close" aria-label="Close" data-close>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
      </button>
      <button type="button" class="lb-carousel__btn lb-carousel__prev" aria-label="Previous photo" data-dir="-1">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button type="button" class="lb-carousel__btn lb-carousel__next" aria-label="Next photo" data-dir="1">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
      </button>
    </div>
  </dialog>
  <script type="application/json" is:inline data-captions set:html={JSON.stringify(photos.map((p) => p.caption ?? p.alt))} />
</section>

<script>
  document.querySelectorAll<HTMLElement>('[data-lb-carousel]').forEach((root) => {
    const dialog = root.querySelector<HTMLDialogElement>('dialog');
    const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
    const caption = root.querySelector<HTMLElement>('[data-caption]');
    const captions: string[] = JSON.parse(root.querySelector('[data-captions]')?.textContent ?? '[]');
    let index = 0;
    let opener: HTMLElement | null = null;
    const show = (n: number) => {
      index = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { s.hidden = i !== index; });
      if (caption) caption.textContent = `${captions[index] ?? ''} (${index + 1} of ${slides.length})`;
    };
    root.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((b) => b.addEventListener('click', () => {
      opener = b;
      show(Number(b.dataset.open));
      dialog?.showModal();
    }));
    root.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((b) => b.addEventListener('click', () => show(index + Number(b.dataset.dir))));
    root.querySelector('[data-close]')?.addEventListener('click', () => dialog?.close());
    dialog?.addEventListener('close', () => opener?.focus());
    dialog?.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') show(index + 1);
      if (e.key === 'ArrowLeft') show(index - 1);
    });
    let x0 = 0;
    dialog?.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    dialog?.addEventListener('pointerup', (e) => { const dx = e.clientX - x0; if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1)); });
  });
</script>

<style>
  /* Component display rules must not override the hidden attribute. */
  .lb-carousel [hidden] { display: none !important; }
  .lb-carousel { --lb-min: 200px; width: 100%; }
  .lb-carousel--sm { --lb-min: 140px; }
  .lb-carousel--lg { --lb-min: 280px; }
  .lb-carousel__grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--lb-min), 1fr)); gap: 0.75rem; }
  .lb-carousel--mosaic .lb-carousel__grid { grid-auto-rows: calc(var(--lb-min) * 0.7); grid-auto-flow: dense; }
  .lb-carousel--mosaic .lb-carousel__grid li:nth-child(5n + 1) { grid-column: span 2; grid-row: span 2; }
  .lb-carousel--row .lb-carousel__grid { display: flex; overflow-x: auto; scrollbar-width: thin; }
  .lb-carousel--row .lb-carousel__grid li { flex: 0 0 var(--lb-min); }
  .lb-carousel__thumb { display: block; width: 100%; height: 100%; aspect-ratio: 3 / 2; padding: 0; border: 0; border-radius: var(--r-md, 14px); overflow: hidden; cursor: zoom-in; background: var(--c-bg-2, #111); }
  .lb-carousel--mosaic .lb-carousel__thumb { aspect-ratio: auto; }
  .lb-carousel__thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s ease, filter 0.4s ease; }
  .lb-carousel__thumb:hover img { transform: scale(1.05); filter: brightness(1.08); }
  .lb-carousel__thumb:focus-visible { outline: 2px solid var(--c-primary-light, #d4a017); outline-offset: 3px; }
  .lb-carousel__dialog { width: 100vw; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: transparent; color: var(--c-text-1, #fff); }
  .lb-carousel__dialog::backdrop { background: color-mix(in srgb, var(--c-bg, #050505) 94%, transparent); backdrop-filter: blur(6px); }
  .lb-carousel__viewer { position: relative; width: 100%; height: 100%; display: grid; place-items: center; padding: 4rem 4.5rem 5rem; box-sizing: border-box; }
  .lb-carousel__slide { margin: 0; grid-area: 1 / 1; max-width: 100%; max-height: 100%; }
  .lb-carousel__slide img { display: block; max-width: 100%; max-height: calc(100dvh - 9rem); border-radius: var(--r-md, 14px); object-fit: contain; animation: lb-carousel-in 0.3s ease; }
  @keyframes lb-carousel-in { from { opacity: 0; transform: scale(0.98); } }
  .lb-carousel__caption { position: absolute; left: 0; right: 0; bottom: 1.5rem; margin: 0; text-align: center; color: var(--c-text-2, #a3a3a3); font-size: 0.9375rem; }
  .lb-carousel__btn {
    position: absolute; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; cursor: pointer;
    border: 1px solid rgb(var(--ink-rgb, 255 255 255) / 0.2); background: rgb(var(--ink-rgb, 255 255 255) / 0.06); color: var(--c-text-1, #fff); transition: background 0.2s ease;
  }
  .lb-carousel__btn:hover { background: rgb(var(--ink-rgb, 255 255 255) / 0.15); }
  .lb-carousel__btn:focus-visible { outline: 2px solid var(--c-primary-light, #d4a017); outline-offset: 2px; }
  .lb-carousel__close { top: 1rem; right: 1rem; }
  .lb-carousel__prev { left: 1rem; top: 50%; transform: translateY(-50%); }
  .lb-carousel__next { right: 1rem; top: 50%; transform: translateY(-50%); }
  @media (max-width: 640px) {
    .lb-carousel__viewer { padding: 4rem 0.5rem 7rem; }
    .lb-carousel__prev, .lb-carousel__next { top: auto; bottom: 3.5rem; transform: none; }
    .lb-carousel--mosaic .lb-carousel__grid li:nth-child(5n + 1) { grid-column: auto; grid-row: auto; }
  }
  @media (prefers-reduced-motion: reduce) { .lb-carousel__slide img, .lb-carousel__thumb img { animation: none; transition: none; } }
</style>
