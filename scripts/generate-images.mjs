#!/usr/bin/env node
// Generates template images with the Gemini API and writes optimised WebP files
// to public/images/<template>/. Skips files that already exist (use --force to redo).
//
// Usage: node scripts/generate-images.mjs <template> [--force] [--only=file1,file2]
// Needs GEMINI_API_KEY in .env (server-side only). Prompts live in scripts/image-manifests/<template>.json.
import { readFileSync, existsSync, mkdirSync, writeFileSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MODEL = process.env.GEMINI_IMAGE_MODEL || 'gemini-3.1-flash-image';

if (!process.env.GEMINI_API_KEY && existsSync(join(root, '.env'))) {
  for (const line of readFileSync(join(root, '.env'), 'utf8').split('\n')) {
    const m = line.match(/^GEMINI_API_KEY=(.*)$/);
    if (m) process.env.GEMINI_API_KEY = m[1].trim();
  }
}
const key = process.env.GEMINI_API_KEY;
const [template, ...flags] = process.argv.slice(2);
if (!key || !template) {
  console.error('Usage: GEMINI_API_KEY in .env, then: node scripts/generate-images.mjs <template> [--force] [--only=a.webp,b.webp]');
  process.exit(1);
}
const force = flags.includes('--force');
const only = flags.find((f) => f.startsWith('--only='))?.slice(7).split(',');

const manifest = JSON.parse(readFileSync(join(root, 'scripts/image-manifests', `${template}.json`), 'utf8'));
const outDir = join(root, 'public/images', template);
mkdirSync(outDir, { recursive: true });

for (const img of manifest.images) {
  if (only && !only.includes(img.file)) continue;
  const out = join(outDir, img.file);
  if (existsSync(out) && !force) { console.log(`skip  ${img.file}`); continue; }
  let json;
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'x-goog-api-key': key, 'content-type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${img.prompt} ${manifest.style}` }] }],
        generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: img.aspect } },
      }),
    });
    json = await res.json();
    if (json.error?.code !== 429) break;
    console.log(`wait  ${img.file} (rate limit, retry ${attempt + 1}/3 in 30s)`);
    await new Promise((r) => setTimeout(r, 30000));
  }
  const part = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData || p.inline_data);
  const data = (part?.inlineData ?? part?.inline_data)?.data;
  if (!data) { console.error(`FAIL  ${img.file}`, JSON.stringify(json.error ?? json).slice(0, 300)); continue; }
  const tmp = out.replace(/\.webp$/, '.src');
  writeFileSync(tmp, Buffer.from(data, 'base64'));
  execFileSync('convert', [tmp, '-resize', `${img.width}x>`, '-quality', '80', out]);
  unlinkSync(tmp);
  console.log(`ok    ${img.file}`);
}
