// builder/astro.config.mjs
// Standalone server-rendered app: renders pages composed from the real library components
// (so previews are pixel-exact) and exports installable Astro projects.
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import path from 'node:path';

export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  server: { port: 4400, host: true },
  devToolbar: { enabled: false },
  // No sessions/accounts here and /canvas is a pure render (no state change), so the form-origin
  // check only produces false 403s behind a TLS-terminating proxy (Origin https vs internal http).
  security: { checkOrigin: false },
  vite: {
    resolve: {
      alias: {
        '@lib': path.resolve('../src/components/lib'),
        '@styles': path.resolve('../src/styles'),
      },
    },
    // The library lives one level above this app.
    server: { fs: { allow: ['..'] } },
    ssr: { external: ['three', 'apexcharts'] },
  },
});
