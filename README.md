# valerols.github.io

Personal academic website of Valer Olimpiu Șuteu, built with [Astro](https://astro.build) and published by GitHub
Pages through the workflow in `.github/workflows/deploy.yml` on every push to `main`.

- Personal details: `src/data/site.ts`. Papers: `src/data/papers.ts`. Styles: `src/styles/global.css`.
- Local preview: `npm install`, then `npm run dev`.

## Editing by hand

Most changes need only one file, `src/data/site.ts`: name, introduction, links, the sections of the page (their
order and names, which are also the links in the top bar), research interests, the education timeline and the postal
address. Papers are in `src/data/papers.ts`. Colours and fonts are in
`src/styles/global.css`.

- In the browser: open the file on github.com, click the pencil icon, edit, and click "Commit changes". The site
  rebuilds and is live in about a minute.
- On a computer: `git clone https://github.com/valerols/valerols.github.io`, `npm install`, `npm run dev` (preview
  at http://localhost:4321), edit, then commit and push.

## Images

**One emblem, used everywhere:** `src/assets/shield.png`. The top bar shows it beside the name
(`src/components/Mark.astro`), and every build (`npm run build`, also on GitHub) first turns it into the browser-tab
icon `public/favicon-32.png` and the home-screen icon `public/apple-touch-icon.png` (`tools/render-icons.mjs`). Replace
that one file and all three change.

It is drawn entirely by `tools/make-shield.py` (a Byzantine-style shield with two horns, violet silk woven with
roundels, a gold rim with pearls and cabochons, and a gold Jerusalem lattice cross): edit the script and run
`python3 tools/make-shield.py`.

## Portrait

Put a square photo named `portrait.jpg` (or `.jpeg`, `.png`, `.webp`) in `public/`. It appears, cropped to a circle,
at the start of the top bar. Without one, the initials from `src/data/site.ts` are shown. About 300 by 300 pixels is
plenty.

## Contact form

The form posts to `formEndpoint` in `src/data/site.ts`; while it is empty the form is shown but disabled.

The browser checks first: a hidden honeypot field, a minimum time on the page, length and link limits, no HTML, and
at most one message per 10 minutes and three a day per browser. These stop simple bots only.

The real protection is the Cloudflare Worker in `worker/`. It applies these layers in order:
- requests only from this site's origin;
- a 12 KB size limit;
- rate limits of 3 per hour and 6 per day per address, and 40 a day in all (counters in Workers KV);
- a Cloudflare Turnstile human check, verified on the server;
- the honeypot;
- the same validation as the browser.

An accepted message is sent to Valer as plain text through Resend. Nothing else is stored.

Setup:
1. Turnstile widget for `valerols.github.io` (and `localhost`): its site key goes into `turnstileSiteKey`.
2. Worker secrets, set in the Cloudflare dashboard, never in this repository: `TURNSTILE_SECRET`,
   `RESEND_API_KEY`, `TO_EMAIL`.
3. `npx wrangler kv namespace create RATE`, with the id in `worker/wrangler.toml`. Then `npx wrangler deploy` from
   `worker/`, and the Worker's address goes into `formEndpoint`.

## To do

- [x] Contact form: live since 7 December 2026 (Worker `valerols-contact` at https://valerols-contact.valerols.workers.dev,
      KV namespace `valerols-contact-RATE`, Turnstile widget `valerols contact form`, delivery through Resend).
- [ ] Portrait photo: add `public/portrait.jpg` (see Portrait).
- [ ] 1A: abstract, PDF link and replication package DOI once the working paper is posted.
- [ ] Optional: own domain.
