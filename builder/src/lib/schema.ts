// builder/src/lib/schema.ts
// Typed access to the generated component schema (run `npm run schema` to refresh it).
import raw from '../data/schema.json';

export type PropKind = 'string' | 'boolean' | 'number' | 'enum' | 'json';

export interface PropSchema {
  name: string;
  optional: boolean;
  doc: string;
  type: string;
  kind: PropKind;
  options?: (string | number)[];
  default?: unknown;
}

export interface ComponentSchema {
  slug: string;
  name: string;
  description: string;
  category: string;
  sectionCategory?: string;
  tags: string[];
  file: string;
  props: PropSchema[];
  slots: { default: boolean; named: string[] };
}

export const schema = raw as unknown as { generatedAt: string; count: number; components: ComponentSchema[] };
export const bySlug = new Map(schema.components.map((c) => [c.slug, c]));
