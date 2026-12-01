#!/usr/bin/env node
// builder/scripts/generate-schema.mjs
// Reads every registry entry + the real .astro source and emits `src/data/schema.json`:
// a machine-readable description of each component (props, types, enums, defaults, slots)
// that powers the builder's palette and property panel.
//
//   npm run schema   (runs through tsx, because the registry is TypeScript)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const libDir = path.join(root, 'src/components/lib');
const registryDir = path.join(root, 'src/data/registry');
const outFile = path.join(here, '../src/data/schema.json');

/** Index of the last char of the balanced block that starts at `start` (which must be an opener). */
function matchBlock(text, start) {
  const pairs = { '{': '}', '[': ']', '(': ')' };
  const open = text[start];
  const close = pairs[open];
  let depth = 0;
  let quote = null;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { quote = c; continue; }
    if (c === '/' && text[i + 1] === '/') { i = text.indexOf('\n', i); if (i < 0) return -1; continue; }
    if (c === '/' && text[i + 1] === '*') { i = text.indexOf('*/', i) + 1; continue; }
    if (c === open) depth++;
    else if (c === close && --depth === 0) return i;
  }
  return -1;
}

/** Splits a block body into top-level members, separated by `;`, `,` or a newline at depth 0. */
function splitMembers(body) {
  const out = [];
  let cur = '';
  let depth = 0;
  let quote = null;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (quote) {
      cur += c;
      if (c === '\\') { cur += body[++i] ?? ''; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { quote = c; cur += c; continue; }
    if (c === '/' && body[i + 1] === '*') {
      const end = body.indexOf('*/', i) + 2;
      cur += body.slice(i, end);
      i = end - 1;
      continue;
    }
    if (c === '/' && body[i + 1] === '/') {
      const end = body.indexOf('\n', i);
      cur += end < 0 ? body.slice(i) : body.slice(i, end);
      i = end < 0 ? body.length : end - 1;
      continue;
    }
    if ('{[('.includes(c)) depth++;
    if (c === '<' && /[A-Za-z]/.test(body[i + 1] ?? '')) depth++;
    if ('}])'.includes(c)) depth--;
    if (c === '>' && body[i - 1] !== '=' && depth > 0 && /[\w\]'"`>)]/.test(body[i - 1] ?? '')) depth--;
    const sep = depth === 0 && (c === ';' || c === ',' || c === '\n');
    if (sep) {
      if (cur.trim()) out.push(cur);
      cur = '';
    } else {
      cur += c;
    }
  }
  if (cur.trim()) out.push(cur);
  return out;
}

function classify(rawType) {
  const type = rawType.trim().replace(/\s+/g, ' ');
  if (type === 'string') return { kind: 'string' };
  if (type === 'boolean') return { kind: 'boolean' };
  if (type === 'number') return { kind: 'number' };
  const parts = type.split('|').map((p) => p.trim()).filter((p) => p !== 'undefined' && p !== 'null');
  if (parts.length && parts.every((p) => /^'[^']*'$/.test(p))) {
    return { kind: 'enum', options: parts.map((p) => p.slice(1, -1)) };
  }
  if (parts.length && parts.every((p) => /^-?\d+(\.\d+)?$/.test(p))) {
    return { kind: 'enum', options: parts.map(Number) };
  }
  if (parts.length === 1 && parts[0] !== type) return classify(parts[0]);
  return { kind: 'json' };
}

/** Parses `interface Props { ... }` into a list of prop descriptors. */
function parseProps(frontmatter) {
  const m = frontmatter.match(/(?:export\s+)?interface\s+Props\b[^{]*\{/);
  if (!m) return [];
  const start = m.index + m[0].length - 1;
  const end = matchBlock(frontmatter, start);
  if (end < 0) return [];
  const members = splitMembers(frontmatter.slice(start + 1, end));
  const props = [];
  for (const raw of members) {
    let doc = '';
    let text = raw.trim();
    const dm = text.match(/^\/\*\*([\s\S]*?)\*\/\s*/);
    if (dm) {
      doc = dm[1].replace(/^\s*\*\s?/gm, '').trim().replace(/\s+/g, ' ');
      text = text.slice(dm[0].length).trim();
    }
    text = text.replace(/^(?:\/\/[^\n]*\n\s*)+/, '');
    const pm = text.match(/^(?:readonly\s+)?([A-Za-z_$][\w$-]*|'[^']+')\??\s*:\s*([\s\S]+)$/);
    if (!pm) continue;
    const name = pm[1].replace(/'/g, '');
    const optional = new RegExp(`^(?:readonly\\s+)?'?${name}'?\\?`).test(text);
    const rawType = pm[2].replace(/\/\/.*$/gm, '').trim();
    props.push({ name, optional, doc, type: rawType.length > 160 ? rawType.slice(0, 157) + '…' : rawType, ...classify(rawType) });
  }
  return props;
}

function literal(expr) {
  const v = expr.trim();
  if (/^'([^'\\]|\\.)*'$/.test(v) || /^"([^"\\]|\\.)*"$/.test(v)) return v.slice(1, -1);
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  return undefined;
}

/** Top-level `const name = [...]` / `{...}` literals of the frontmatter (used to resolve `slides = defaultSlides`). */
function parseConsts(frontmatter) {
  const consts = {};
  const re = /(?:^|\n)\s*const\s+([A-Za-z_$][\w$]*)\s*(?::[^=\n]+)?=\s*(?=[\[{])/g;
  let m;
  while ((m = re.exec(frontmatter))) {
    const start = m.index + m[0].length;
    const end = matchBlock(frontmatter, start);
    if (end < 0) continue;
    const value = tryEval(frontmatter.slice(start, end + 1), {});
    if (value !== undefined) consts[m[1]] = value;
  }
  return consts;
}

/** Evaluates a trusted (repo-owned) literal expression; only JSON-able arrays/objects are kept. */
function tryEval(expr, scope) {
  try {
    const names = Object.keys(scope);
    const value = new Function(...names, `return (${expr});`)(...names.map((n) => scope[n]));
    const json = JSON.stringify(value);
    if (json && json.length <= 20000 && typeof value === 'object') return JSON.parse(json);
  } catch { /* not a plain literal */ }
  return undefined;
}

/** Reads the defaults from `const { a = 'x', b = 3, c = defaultList } = Astro.props`. */
function parseDefaults(frontmatter) {
  const defaults = {};
  const consts = parseConsts(frontmatter);
  const re = /const\s*\{/g;
  let m;
  while ((m = re.exec(frontmatter))) {
    const start = m.index + m[0].length - 1;
    const end = matchBlock(frontmatter, start);
    if (end < 0) continue;
    if (!/^\s*=\s*Astro\.props/.test(frontmatter.slice(end + 1, end + 30))) continue;
    for (const member of splitMembers(frontmatter.slice(start + 1, end))) {
      const stripped = member.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').trim();
      const dm = stripped.match(/^(?:\.\.\.)?([A-Za-z_$][\w$]*)(?:\s*:\s*[A-Za-z_$][\w$]*)?\s*=\s*([\s\S]+)$/);
      if (!dm) continue;
      const expr = dm[2].trim();
      let value = literal(expr);
      if (value === undefined && /^[A-Za-z_$][\w$]*$/.test(expr) && expr in consts) value = consts[expr];
      if (value === undefined && /^[\[{]/.test(expr)) value = tryEval(expr, consts);
      if (value !== undefined) defaults[dm[1]] = value;
    }
  }
  return defaults;
}

function parseSlots(template) {
  const named = new Set();
  let hasDefault = false;
  for (const m of template.matchAll(/<slot\b([^>]*)>/g)) {
    const nm = m[1].match(/name\s*=\s*["']([^"']+)["']/);
    if (nm) named.add(nm[1]);
    else hasDefault = true;
  }
  return { default: hasDefault, named: [...named] };
}

/** Walks every .astro file of the library: absolute path list. */
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.astro')) out.push(p);
  }
  return out;
}

/** Loads the real registry (needs tsx) and maps each entry back to its source file. */
async function readRegistry() {
  const { components } = await import(path.join(root, 'src/data/registry/index.ts'));
  const byContent = new Map();
  for (const f of walk(libDir)) byContent.set(fs.readFileSync(f, 'utf8'), path.relative(libDir, f).split(path.sep).join('/'));
  const entries = [];
  for (const c of components) {
    const file = byContent.get(c.code);
    if (!file) { console.warn(`! no source file for ${c.slug}`); continue; }
    entries.push({
      slug: c.slug,
      file,
      name: c.name,
      description: c.description,
      category: c.category,
      sectionCategory: c.sectionCategory,
      tags: c.tags ?? [],
    });
  }
  return entries;
}

const entries = await readRegistry();
const components = [];
let withProps = 0;
for (const e of entries) {
  const abs = path.join(libDir, e.file);
  if (!fs.existsSync(abs)) { console.warn(`! missing source for ${e.slug}: ${e.file}`); continue; }
  const text = fs.readFileSync(abs, 'utf8');
  const fm = text.match(/^---\s*\n([\s\S]*?)\n---/m);
  const frontmatter = fm ? fm[1] : '';
  const template = fm ? text.slice(fm.index + fm[0].length) : text;
  const defaults = parseDefaults(frontmatter);
  const props = parseProps(frontmatter).map((p) => (p.name in defaults ? { ...p, default: defaults[p.name] } : p));
  if (props.length) withProps++;
  components.push({
    slug: e.slug,
    name: e.name,
    description: e.description,
    category: e.category,
    ...(e.sectionCategory ? { sectionCategory: e.sectionCategory } : {}),
    tags: e.tags,
    file: e.file,
    props,
    slots: parseSlots(template),
  });
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify({ generatedAt: new Date().toISOString(), count: components.length, components }, null, 1) + '\n');
console.log(`✔ ${components.length} components (${withProps} with typed props) → ${path.relative(root, outFile)}`);
