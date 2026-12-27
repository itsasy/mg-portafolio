import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://itsasy.github.io',
  base: '/mg-portafolio',
  vite: {
    build: {
      // Emit every bundled script as an external file so the strict CSP (script-src 'self') needs no hashes.
      assetsInlineLimit: 0,
    },
  },
});
