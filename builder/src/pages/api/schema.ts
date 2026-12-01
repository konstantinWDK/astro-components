// builder/src/pages/api/schema.ts
// The editor's palette + property panel read this (cached; changes only on a release).
import { schema } from '../../lib/schema';

export const prerender = false;

export const GET = () =>
  new Response(JSON.stringify(schema), {
    headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=300' },
  });
