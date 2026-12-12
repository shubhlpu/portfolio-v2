# Shubham Gupta: portfolio

Personal portfolio. Live at https://shubhlpu.github.io/portfolio-v2/

## Stack

- Next.js 16 (App Router) and React 19, exported as a static site
- TypeScript in strict mode
- CSS Modules with design tokens in `src/app/globals.css`; no UI or animation library
- One typeface, Archivo, loaded with `next/font` and used at three widths
- GitHub Actions deploy to GitHub Pages

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run preview    # serve ./out
npm run lint
npm run typecheck
```

Needs Node 20.9 or newer.

## Change the content

All text is in [`src/content/site.ts`](src/content/site.ts): profile, results, case studies, experience,
stack and awards. The components only lay it out.

- **Résumé.** Replace `public/Shubham_Gupta_Resume.pdf`. To hide the download buttons, set
  `profile.resumePath` to `''`.
- **Award photo.** Replace `src/assets/critical-response-award.jpg`.
- **Colours.** Every colour is a token at the top of `src/app/globals.css`. Body colours use
  `light-dark()`, so each is written once for both themes.
- **Social preview.** `public/og.png` is a 1200 x 630 screenshot of the `/og/` page. After changing it,
  run the site, open `/og/` at that size and save a new screenshot.

## Structure

```
src/
  app/            layout, page, 404, robots, sitemap, social card, global styles
  components/     one component per section, each with its CSS Module
  content/site.ts all copy and data
  lib/            the rosette generator and the view-transition helper
```

## Motion

All of it is CSS plus a few small client components, and all of it is off for visitors who prefer
reduced motion.

| Effect | How |
| --- | --- |
| Hero entrance, drifting background lights, stack ticker | CSS keyframes |
| Rosette fanning out, then turning | CSS keyframes on two SVG layers, so the rotation runs on the compositor |
| Sections revealing on scroll | One `IntersectionObserver` in `Motion.tsx` |
| Figures counting up | `CountUp.tsx`, `requestAnimationFrame` |
| Timeline filling, progress bar under the header | CSS scroll-driven animations (`animation-timeline`) |
| Card edge following the pointer, photo tilt, background parallax | One pointer listener in `Motion.tsx` |
| Theme switch spreading from the button, work filter and demo reordering | View Transitions API |

Two rules keep it smooth: text that uses `background-clip: text` is never animated itself, and pointer
effects write only to the element that moves.

### The rosette

The line-work in the hero is a guilloché. Each band is one sine wave wrapped around a circle; rotated
copies of it produce the weave. `src/lib/guilloche.ts` builds the paths at build time, so the pattern
ships as SVG path data with no image file.

### The Server-Driven UI demo

`src/components/SduiDemo.tsx` is a small illustration of the idea behind the Server-Driven UI case study:
a config describes the page, a registry maps block types to components, and a renderer walks the config.
It uses sample data and was written for this site.

## Deploy

**GitHub Pages.** Every push to `main` runs `.github/workflows/deploy.yml`, which lints, builds and
publishes `./out`. The workflow reads the site's origin and sub-path from GitHub, so the same code works
at `<user>.github.io/<repo>`, at `<user>.github.io`, or on a custom domain.

**Cloudflare Workers.** `wrangler.jsonc` tells Wrangler to serve `./out` as static assets. Build command
`npm run build`, deploy command `npx wrangler deploy`. Set the build variable `NEXT_PUBLIC_SITE_URL` to the
Cloudflare URL.

**Vercel or Netlify.** Import the repository. No settings are needed; set `NEXT_PUBLIC_SITE_URL` to the
final URL so the canonical link and social preview point to it.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | Sub-path the site is served from | empty |
| `NEXT_PUBLIC_SITE_URL` | Full public URL, used for canonical and social tags | the GitHub Pages URL |

## Accessibility

Semantic landmarks and headings, a skip link, visible keyboard focus, labelled controls, live regions for
the filter and demo, light and dark themes, and reduced motion respected. Content is visible without
JavaScript.
