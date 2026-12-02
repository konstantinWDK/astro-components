// builder/src/pages/images/[...path].ts
// Serves the kit's images to the preview (components reference them as /images/...). The exported
// project ships the files it uses, so this only matters while editing.
import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { IMAGES_DIR } from '../../lib/paths';

export const prerender = false;

const TYPES: Record<string, string> = {
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.avif': 'image/avif', '.gif': 'image/gif',
};

export const GET: APIRoute = ({ params }) => {
  const rel = String(params.path ?? '');
  const file = path.resolve(IMAGES_DIR, rel);
  const type = TYPES[path.extname(file).toLowerCase()];
  if (!type || !file.startsWith(IMAGES_DIR + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(fs.readFileSync(file), { headers: { 'content-type': type, 'cache-control': 'public, max-age=3600' } });
};
