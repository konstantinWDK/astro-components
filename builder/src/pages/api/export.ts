// builder/src/pages/api/export.ts
// POST { doc } → application/zip with a ready-to-run Astro project.
import type { APIRoute } from 'astro';
import { sanitizeDoc } from '../../lib/doc';
import { buildProject } from '../../lib/export';

export const prerender = false;

const MAX_BODY = 2_000_000;

export const POST: APIRoute = async ({ request }) => {
  const text = await request.text();
  if (text.length > MAX_BODY) return new Response(JSON.stringify({ error: 'Document too large' }), { status: 413 });
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400 }); }
  const doc = sanitizeDoc((raw as { doc?: unknown })?.doc ?? raw);
  if (!doc.pages.some((p) => p.nodes.length)) {
    return new Response(JSON.stringify({ error: 'Add at least one component before exporting.' }), { status: 400 });
  }
  const { zip, fileName, stats } = buildProject(doc);
  return new Response(new Blob([zip as BlobPart], { type: 'application/zip' }), {
    headers: {
      'content-type': 'application/zip',
      'content-disposition': `attachment; filename="${fileName}"`,
      'x-ack-stats': JSON.stringify(stats),
      'cache-control': 'no-store',
    },
  });
};
