import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

function ackPreviewBarIntegration() {
  return {
    name: 'ack-preview-bar-integration',
    hooks: {
      'astro:config:setup': ({ injectScript }) => {
        injectScript('page', `import '/src/scripts/preview-bar.ts';`);
      },
    },
  };
}

/**
 * Strips provably unused Astro-scoped CSS (<link rel="stylesheet"> and inline <style>)
 * from built static HTML pages. Dynamic routes using import.meta.glob (docs, sections,
 * templates) otherwise inherit hundreds of unrelated component stylesheets in every page.
 *
 * Safety invariant: a stylesheet or <style> block is ONLY removed when EVERY selector in it
 * is scoped to a `data-astro-cid-*` hash and NONE of those hashes appear in the page's HTML.
 * Any stylesheet containing unscoped/global rules or theme tokens is always preserved.
 */
function pruneUnusedAstroCssIntegration() {
  const CID_RE = /data-astro-cid-[a-z0-9]+/g;
  const GLOBAL_THEME_RE = /(?:^|[},;])\s*(?::root|html|body|\.[a-z0-9_-]+-(?:body|surface|theme))\b(?![^{]*data-astro-cid-)/;
  const RULE_SEL_RE = /(?:^|[};])\s*([^@{};]+?)\s*\{/g;
  const KEYFRAME_STOP_RE = /^(?:from|to|\d+(?:\.\d+)?%)(?:\s*,\s*(?:from|to|\d+(?:\.\d+)?%))*$/;

  function analyzeScopedCss(css) {
    const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');
    const cids = new Set(stripped.match(CID_RE) ?? []);
    if (cids.size === 0) return { purelyScoped: false, cids };
    if (GLOBAL_THEME_RE.test(stripped)) return { purelyScoped: false, cids };

    RULE_SEL_RE.lastIndex = 0;
    let m;
    while ((m = RULE_SEL_RE.exec(stripped)) !== null) {
      const sel = m[1].trim();
      if (!sel || KEYFRAME_STOP_RE.test(sel)) continue;
      if (!sel.includes('data-astro-cid-')) {
        return { purelyScoped: false, cids };
      }
    }
    return { purelyScoped: true, cids };
  }

  async function walkHtml(dir, out = []) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walkHtml(full, out);
      } else if (entry.name.endsWith('.html')) {
        out.push(full);
      }
    }
    return out;
  }

  return {
    name: 'prune-unused-astro-css',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const astroDir = path.join(outDir, '_astro');
        const cssMeta = new Map();

        try {
          const assets = await fs.readdir(astroDir);
          await Promise.all(
            assets
              .filter((f) => f.endsWith('.css'))
              .map(async (f) => {
                const css = await fs.readFile(path.join(astroDir, f), 'utf8');
                cssMeta.set(`/_astro/${f}`, analyzeScopedCss(css));
              })
          );
        } catch {
          return;
        }

        const htmlFiles = await walkHtml(outDir);
        let prunedLinks = 0;
        let prunedStyles = 0;
        let savedBytes = 0;

        const STYLE_TAG_RE = /<style\b[^>]*>([\s\S]*?)<\/style>/g;
        const LINK_TAG_RE = /<link\b[^>]*>/g;
        const HREF_ASTRO_CSS_RE = /\bhref="(\/_astro\/[^"]+\.css)"/;
        const styleCache = new Map();
        const CONCURRENCY = 64;

        const analyzeCachedStyle = (body) => {
          let cached = styleCache.get(body);
          if (!cached) {
            cached = analyzeScopedCss(body);
            styleCache.set(body, cached);
          }
          return cached;
        };

        for (let i = 0; i < htmlFiles.length; i += CONCURRENCY) {
          const batch = htmlFiles.slice(i, i + CONCURRENCY);
          await Promise.all(
            batch.map(async (file) => {
              const html = await fs.readFile(file, 'utf8');
              const hasStyleTag = html.includes('<style');
              const noStyle = hasStyleTag ? html.replace(STYLE_TAG_RE, '') : html;
              const usedCids = new Set(noStyle.match(CID_RE) ?? []);
              if (usedCids.size === 0) return;

              const headEnd = html.indexOf('</head>');
              let next = html;
              if (headEnd !== -1) {
                const head = html.slice(0, headEnd);
                const prunedHead = head.replace(LINK_TAG_RE, (full) => {
                  if (!/\brel="stylesheet"/.test(full)) return full;
                  const hrefMatch = full.match(HREF_ASTRO_CSS_RE);
                  if (!hrefMatch) return full;
                  const info = cssMeta.get(hrefMatch[1]);
                  if (!info || !info.purelyScoped) return full;
                  for (const cid of info.cids) {
                    if (usedCids.has(cid)) return full;
                  }
                  prunedLinks++;
                  return '';
                });
                if (prunedHead.length !== head.length) {
                  next = prunedHead + html.slice(headEnd);
                }
              }

              if (hasStyleTag) {
                next = next.replace(STYLE_TAG_RE, (full, body) => {
                  const info = analyzeCachedStyle(body);
                  if (!info.purelyScoped) return full;
                  for (const cid of info.cids) {
                    if (usedCids.has(cid)) return full;
                  }
                  prunedStyles++;
                  return '';
                });
              }

              if (next.length !== html.length) {
                savedBytes += html.length - next.length;
                await fs.writeFile(file, next, 'utf8');
              }
            })
          );
        }

        logger.info(
          `Pruned ${prunedLinks.toLocaleString()} unused CSS <link> tags and ${prunedStyles.toLocaleString()} inline <style> blocks across ${htmlFiles.length} pages (${(savedBytes / (1024 * 1024)).toFixed(1)} MB saved).`
        );
      },
    },
  };
}

export default defineConfig({
  site: 'https://astrocomponents.dev',
  build: {
    // Emit shared external stylesheets instead of duplicating hundreds of KB of inline <style>
    // into all 4,000+ static HTML pages. Unused <link> tags are pruned in astro:build:done and
    // used stylesheets are cached immutable for 1 year by Nginx.
    inlineStylesheets: 'never',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'ru'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // `/blog/*` are legacy redirects to `/notes/*`; keep them out of the sitemap.
      filter: (page) => !/^\/((es|ru)\/)?blog\/|^\/preview\//.test(new URL(page).pathname),
      // Emit hreflang alternates so search engines link the en/es/ru versions of each page.
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es', ru: 'ru' },
      },
    }),
    ackPreviewBarIntegration(),
    pruneUnusedAstroCssIntegration(),
  ],
  vite: {
    resolve: {
      alias: {
        '@components': path.resolve('./src/components'),
      }
    }
  }
});