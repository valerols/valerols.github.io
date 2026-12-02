# valerols.github.io

Personal academic website of Valer Olimpiu Șuteu, built with [Astro](https://astro.build) and published by GitHub
Pages through the workflow in `.github/workflows/deploy.yml` on every push to `main`.

- Personal details: `src/data/site.ts`. Papers: `src/data/papers.ts`. Styles: `src/styles/global.css`.
- Local preview: `npm install`, then `npm run dev`.

## Contact form

The form posts to `formEndpoint` in `src/data/site.ts`; while it is empty the form is shown but disabled. The page
checks for a hidden honeypot field, a minimum time on the page, length and link limits, no HTML, and at most one
message per 10 minutes and three a day per browser. These checks stop simple bots only; the real protection is on the
server side:

- **Formspree** (free tier): set `formEndpoint` to `https://formspree.io/f/<form id>`. Formspree's spam filter, its
  rate limits and the `_gotcha` honeypot apply.
- **Stronger:** a Cloudflare Worker that verifies a Cloudflare Turnstile token (`turnstileSiteKey`), rate-limits by
  address and forwards the message. Set `formEndpoint` to the Worker's address.
