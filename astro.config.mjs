import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://valerols.github.io',
  vite: {
    build: {
      // Preserve `animation-timeline` as its own declaration in the scroll parallax CSS.
      cssMinify: false,
    },
  },
});
