import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const stub = (file) => fileURLToPath(new URL(`./src/test/${file}`, import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      // Tests never read the real API key, and run without one (e.g. on a fresh clone).
      { find: /^\.\/config\.json$/, replacement: stub('config.json') },
      // SVGR is a Webpack loader, so SVG imports get a plain component here.
      { find: /^.*\.svg$/, replacement: stub('svg.tsx') },
    ],
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    restoreMocks: true,
  },
});
