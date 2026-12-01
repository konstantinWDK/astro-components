// builder/src/lib/loaders.ts
// Lazy loaders for every library component, keyed by the file path inside src/components/lib.
// Lazy on purpose: a page only ever pulls in the few components it actually uses.
const modules = import.meta.glob(
  [
    '../../../src/components/lib/**/*.astro',
    // Templates ship their own :root themes; they are not catalog components and would pollute the tokens.
    '!../../../src/components/lib/templates/**',
  ],
) as Record<string, () => Promise<{ default: any }>>;

const PREFIX = '../../../src/components/lib/';

export const loaders: Record<string, () => Promise<{ default: any }>> = Object.fromEntries(
  Object.entries(modules).map(([key, load]) => [key.slice(PREFIX.length), load]),
);
