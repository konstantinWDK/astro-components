// builder/src/pages/api/examples.ts
// The ready-made starting points (list + documents). The editor loads one with /?example=<id>.
import { examples } from '../../data/examples';

export const prerender = false;

export const GET = () =>
  new Response(JSON.stringify(examples), {
    headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=300' },
  });
