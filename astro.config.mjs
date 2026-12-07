import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://valerols.github.io',
  // The site is one page; the former Research page now points to its papers section.
  redirects: { '/research': '/#papers' },
  vite: {
    build: {
      // Preserve `animation-timeline` as its own declaration in the scroll parallax CSS.
      cssMinify: false,
    },
  },
});
