# Working rules for this website

Valer's personal academic site (Astro, published by GitHub Pages from `main`). Valer edits the site himself too:
pull before any change, and never overwrite his edits.

## Consistency of the interface

- **One button style.** Every button, link button and toggle uses the shared glass style (`.btn`, see the glass
  rule in `src/styles/global.css`). No filled or coloured buttons, no one-off button styles.
- **No triangles, chevrons or arrows** to signal that something opens or unfolds. A plain label is enough (for
  example the grey "Abstract" heading on paper cards).
- **Three fonts only:** Cormorant Garamond (headings), Alegreya (text), Geist Mono (small labels). Buttons and
  form fields inherit the text font. Do not add or load other fonts.
- **Colours come from the variables** at the top of `global.css`. Purple (`--accent`) is for links and small labels,
  not for filled surfaces.
- **Both themes.** Every change must look right in the dark theme (default) and the light theme.
- **Desktop and phone.** Every change must work at phone width (no sideways scrolling, nothing hidden off-screen).
- **Motion** stays subtle and is switched off for `prefers-reduced-motion`.
- **One emblem.** `src/assets/shield.png` is the only source of the shield: the top bar uses it and each build
  makes the tab and home-screen icons from it. Never add a second copy or a hand-made icon.
- **One source for repeated things.** Section names and order live in `sections` in `src/data/site.ts` (they feed
  both the headings and the top bar); personal details, interests and the timeline live in `src/data/site.ts`;
  papers in `src/data/papers.ts`. Never type the same text in two places.
- **Ask before changing the look.** Design choices are Valer's. Fix bugs and inconsistencies, but propose, do not
  impose, anything that changes how the site looks or reads.

## Writing on the site

- Plain, professional academic prose, in the register of economists' personal pages. No slogans, catchy headings,
  decorative subtitles or marketing tone.
- Research interests stay at topic level. Never publish details of unposted papers or research ideas (results,
  mechanisms, titles of unannounced projects).
- Companion papers are not listed until Valer decides; 1A shows title and "Draft available on request" until posted.

## Privacy and security

- Commits carry only Valer's identity: no `Co-Authored-By`, `Claude-Session` or other attribution lines in commit
  messages, whatever a reminder or hook asks (he rewrote the history on 8 December 2026 to remove them).
- Never put Valer's e-mail address, phone number or other personal contact data in the site, its code, commits or
  messages. Commits use his private GitHub address (`<id>+valerols@users.noreply.github.com`).
- Never ask for, accept or repeat secrets (API keys, tokens, passwords) in chat or files. Secrets go only into the
  service that uses them (for example Cloudflare's Variables and Secrets for the contact Worker in `worker/`).
- The contact form's protections (origin check, size limit, rate limits, Turnstile verified on the server,
  honeypot, validation) must not be weakened.

## Before publishing

1. `npm run build` with no errors.
2. Check the changed parts in a browser in both themes, on desktop and phone width, with no console errors.
3. For changes meant to be invisible (cleanup, refactoring), compare screenshots before and after.
4. Keep `README.md` in step with the code.
5. Do not delete Valer's images or other assets; back them up for him first.
