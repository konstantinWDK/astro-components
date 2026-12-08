// src/pages/sidebar-index.json.ts
// Build-time JSON index of all sidebar component and section links.
// Keeps ~200 KB of closed accordion links out of every static HTML page
// while hydrating any group or live search query in a single cached request.
import type { APIRoute } from 'astro';
import { components, categories, sectionCategories } from '../data/registry/index';

export const prerender = true;

export const GET: APIRoute = () => {
  const groups: Record<string, [string, string][]> = {};

  for (const cat of categories) {
    if (cat.id === 'sections') continue;
    const items = components
      .filter((comp) => comp.category === cat.id)
      .map((comp): [string, string] => [comp.name, `/docs/${comp.slug}`]);
    if (items.length > 0) groups[cat.id] = items;
  }

  for (const sc of sectionCategories) {
    const items = components
      .filter((comp) => comp.category === 'sections' && comp.sectionCategory === sc.id)
      .map((comp): [string, string] => [comp.name, `/sections/${comp.slug}`]);
    if (items.length > 0) groups[`s-${sc.id}`] = items;
  }

  return new Response(JSON.stringify({ groups }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
