// builder/src/lib/export.ts
// Turns a builder document into a ready-to-run Astro project (as a ZIP):
//   - one .astro page per builder page, importing only the components that were used
//   - those component files + every local file they import (same logic as `npx astro-component-kit add`)
//   - design tokens, base styles, the theme overrides and the default photos they reference
//   - package.json / astro.config / README, plus ack.json so the project can be re-opened in the builder
import fs from 'node:fs';
import path from 'node:path';
import { strToU8, zipSync, type Zippable } from 'fflate';
import { LIB_DIR, ROOT, STYLES_DIR, IMAGES_DIR } from './paths';
import { bySlug } from './schema';
import type { BuilderDoc, BuilderNode } from './doc';

const IMPORT_RE = /(?:import|export)\s[^'"`]*?from\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|import\s+['"]([^'"]+)['"]/g;
const IMAGE_RE = /\/images\/([\w./-]+\.(?:webp|avif|jpe?g|png))/g;
const PEERS: Record<string, string> = { three: '^0.184.0', apexcharts: '^3.45.1' };

/** Collects a component file plus every relative file it (transitively) imports. */
function collect(file: string, files: Set<string>, peers: Set<string>) {
  if (files.has(file)) return;
  files.add(file);
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(IMPORT_RE)) {
    const spec = m[1] || m[2] || m[3];
    if (!spec) continue;
    if (spec.startsWith('.')) {
      let target = path.resolve(path.dirname(file), spec.split('?')[0]);
      if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
        const ext = ['.ts', '.js', '.mjs', '.astro', '/index.ts'].find((x) => fs.existsSync(target + x));
        if (!ext) continue;
        target += ext;
      }
      if (target.startsWith(LIB_DIR) && fs.statSync(target).isFile()) collect(target, files, peers);
    } else {
      const pkg = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0];
      if (pkg in PEERS) peers.add(pkg);
    }
  }
}

const walkNodes = (nodes: BuilderNode[], fn: (n: BuilderNode) => void) => {
  for (const n of nodes) { fn(n); if (n.children) walkNodes(n.children, fn); }
};

const pascal = (s: string) => s.replace(/[^A-Za-z0-9]/g, '') || 'Component';
const camel = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** True when the string can sit inside a quoted Astro attribute / text node untouched. */
const plain = (s: string) => !/["'{}<>&\n\\]/.test(s);

function serializeNode(
  node: BuilderNode,
  depth: number,
  ids: Map<string, string>,
  consts: string[],
  counters: Map<string, number>,
): string {
  const def = bySlug.get(node.slug)!;
  const id = ids.get(def.file)!;
  const pad = '  '.repeat(depth);
  const n = (counters.get(id) ?? 0) + 1;
  counters.set(id, n);

  const attrs: string[] = [];
  for (const [name, value] of Object.entries(node.props)) {
    if (typeof value === 'string') {
      attrs.push(plain(value) ? `${name}="${value}"` : `${name}={${JSON.stringify(value)}}`);
    } else if (typeof value === 'boolean') {
      attrs.push(value ? name : `${name}={false}`);
    } else if (typeof value === 'number') {
      attrs.push(`${name}={${value}}`);
    } else {
      const constName = `${camel(id)}${n}${pascal(name).replace(/^./, (c) => c.toUpperCase())}`;
      consts.push(`const ${constName} = ${JSON.stringify(value, null, 2)};`);
      attrs.push(`${name}={${constName}}`);
    }
  }
  const open = `<${id}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  const hasText = Boolean(node.text);
  const hasKids = Boolean(node.children?.length);
  if (!hasText && !hasKids) return `${pad}${open} />`;
  const lines: string[] = [`${pad}${open}>`];
  if (hasText) lines.push(`${pad}  ${plain(node.text!) ? node.text : `{${JSON.stringify(node.text)}}`}`);
  if (hasKids) for (const c of node.children!) lines.push(serializeNode(c, depth + 1, ids, consts, counters));
  lines.push(`${pad}</${id}>`);
  return lines.join('\n');
}

export function pageFile(pagePath: string): string {
  return pagePath === '/' ? 'src/pages/index.astro' : `src/pages${pagePath}.astro`;
}

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'astro-site';

export interface ExportResult { zip: Uint8Array; fileName: string; stats: { components: number; files: number; images: number } }

export function buildProject(doc: BuilderDoc): ExportResult {
  const out: Zippable = {};
  const add = (p: string, content: string | Uint8Array) => { out[p] = typeof content === 'string' ? strToU8(content) : content; };

  // 1. Components used by any page → source files
  const files = new Set<string>();
  const peers = new Set<string>();
  const usedFiles: string[] = [];
  const imageRefs = new Set<string>();
  for (const page of doc.pages) {
    walkNodes(page.nodes, (n) => {
      const def = bySlug.get(n.slug);
      if (!def) return;
      if (!usedFiles.includes(def.file)) usedFiles.push(def.file);
      collect(path.join(LIB_DIR, def.file), files, peers);
      for (const m of JSON.stringify(n.props).matchAll(IMAGE_RE)) imageRefs.add(m[1]);
    });
  }
  for (const f of files) {
    const text = fs.readFileSync(f, 'utf8');
    add(`src/components/ack/${path.relative(LIB_DIR, f).split(path.sep).join('/')}`, text);
    for (const m of text.matchAll(IMAGE_RE)) imageRefs.add(m[1]);
  }

  // 2. Default photos referenced by the components / props
  let images = 0;
  for (const img of imageRefs) {
    const src = path.join(IMAGES_DIR, img);
    if (!src.startsWith(IMAGES_DIR) || !fs.existsSync(src)) continue;
    add(`public/images/${img}`, fs.readFileSync(src));
    images++;
  }

  // 3. Styles: tokens + base + fonts + the user's theme overrides
  for (const name of ['tokens.css', 'base.css', 'fonts.css']) {
    const p = path.join(STYLES_DIR, name);
    if (fs.existsSync(p)) add(`src/styles/${name}`, fs.readFileSync(p));
  }
  const themeEntries = Object.entries(doc.theme);
  add(
    'src/styles/theme.css',
    `/* Your design-token overrides (edit freely). Loaded after tokens.css. */\n:root {\n${themeEntries.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}\n`,
  );

  // 4. Layout + pages
  add(
    'src/layouts/Layout.astro',
    `---
import '../styles/fonts.css';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/theme.css';

interface Props {
  title: string;
  description?: string;
}
const { title, description = '' } = Astro.props;
---
<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content={description} />
    <title>{title}</title>
  </head>
  <body>
    <slot />
  </body>
</html>
`,
  );

  const ids = new Map<string, string>();
  const taken = new Set<string>();
  for (const file of usedFiles) {
    let id = pascal(path.basename(file, '.astro'));
    while (taken.has(id)) id += '2';
    taken.add(id);
    ids.set(file, id);
  }

  for (const page of doc.pages) {
    const used: string[] = [];
    walkNodes(page.nodes, (n) => { const f = bySlug.get(n.slug)?.file; if (f && !used.includes(f)) used.push(f); });
    const consts: string[] = [];
    const counters = new Map<string, number>();
    const body = page.nodes.map((n) => serializeNode(n, 1, ids, consts, counters)).join('\n');
    const dest = pageFile(page.path);
    const up = '../'.repeat(dest.split('/').length - 2);
    const imports = used.map((f) => `import ${ids.get(f)} from '${up}components/ack/${f}';`);
    add(
      dest,
      `---
import Layout from '${up}layouts/Layout.astro';
${imports.join('\n')}
${consts.length ? '\n' + consts.join('\n') + '\n' : ''}---
<Layout title=${JSON.stringify(`${page.name} — ${doc.name}`)}>
${body || '  <!-- Empty page -->'}
</Layout>
`,
    );
  }

  // 5. Project scaffolding
  const name = slugify(doc.name);
  add(
    'package.json',
    JSON.stringify(
      {
        name,
        type: 'module',
        version: '0.0.1',
        private: true,
        scripts: { dev: 'astro dev', build: 'astro build', preview: 'astro preview' },
        dependencies: { astro: '^5.0.0', ...Object.fromEntries([...peers].map((p) => [p, PEERS[p]])) },
        engines: { node: '>=18.20.8' },
      },
      null,
      2,
    ) + '\n',
  );
  add('astro.config.mjs', `import { defineConfig } from 'astro/config';\n\nexport default defineConfig({});\n`);
  add('tsconfig.json', JSON.stringify({ extends: 'astro/tsconfigs/strict', include: ['.astro/types.d.ts', '**/*'], exclude: ['dist'] }, null, 2) + '\n');
  add('.gitignore', 'node_modules\ndist\n.astro\n.env\n');
  add('ack.json', JSON.stringify(doc, null, 2) + '\n');

  const pageList = doc.pages.map((p) => `- \`${pageFile(p.path)}\` → ${p.path}`).join('\n');
  add(
    'README.md',
    `# ${doc.name}

Generated with the **Astro Components Kit builder** (https://astrocomponents.dev).

## Run it

\`\`\`bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in ./dist
\`\`\`

## What's inside

${pageList}
- \`src/components/ack/\` — the ${usedFiles.length} component(s) you used, copied as plain source: edit them freely (no runtime dependency on the kit).
- \`src/styles/theme.css\` — your design-token overrides. Every component reads \`var(--c-*)\`, \`var(--r-*)\`, \`var(--sp-*)\`.
- \`public/images/\` — the default photos the components reference. Replace them with your own.
- \`ack.json\` — the builder document. Import it back into the builder to keep editing visually.

## Need more components?

\`\`\`bash
npx astro-component-kit list
npx astro-component-kit add <component> --dir src/components/ack
\`\`\`
`,
  );

  void ROOT;
  return {
    zip: zipSync(out, { level: 6 }),
    fileName: `${name}.zip`,
    stats: { components: usedFiles.length, files: Object.keys(out).length, images },
  };
}
