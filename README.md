# Shubham Gupta: portfolio

Personal portfolio. Live at https://shubhlpu.github.io/portfolio-v2/

## Stack

- Next.js 16 (App Router) and React 19, exported as a static site
- TypeScript in strict mode
- CSS Modules with design tokens in `src/app/globals.css`; no UI library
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

- **Résumé download.** Put the PDF in `public/` and set `profile.resumePath` (for example `/resume.pdf`).
  The button appears in the hero and the footer.
- **Award photo.** Replace `src/assets/critical-response-award.jpg`.
- **Social preview.** `public/og.png` is a 1200 x 630 screenshot of the `/og/` page. After changing it,
  run the site, open `/og/` at that size and save a new screenshot.

## Structure

```
src/
  app/            layout, page, 404, robots, sitemap, social card, global styles
  components/     one component per section, each with its CSS Module
  content/site.ts all copy and data
  lib/guilloche.ts the generator for the hero line-work
```

Client-side JavaScript is limited to four small islands: the header (menu, section highlight, theme),
the work filter, the Server-Driven UI demo and the copy-address button. Everything else is static HTML.

### The line-work

The rosette in the hero is a guilloché, the woven pattern engraved on cheques and banknotes. Each band is
one wave wrapped around a circle; rotating copies of it produces the weave. `src/lib/guilloche.ts` builds
the path at build time, so the pattern ships as SVG path data with no image file. It fans out once on load
and stays still for visitors who prefer reduced motion.

### The Server-Driven UI demo

`src/components/SduiDemo.tsx` is a small illustration of the idea behind the Server-Driven UI case study:
a config describes the page, a registry maps block types to components, and a renderer walks the config.
It uses sample data and was written for this site.

## Deploy

**GitHub Pages.** Every push to `main` runs `.github/workflows/deploy.yml`, which lints, builds and
publishes `./out`. The workflow reads the site's origin and sub-path from GitHub, so the same code works
at `<user>.github.io/<repo>`, at `<user>.github.io`, or on a custom domain.

**Vercel or Netlify.** Import the repository. No settings are needed; set `NEXT_PUBLIC_SITE_URL` to the
final URL so the canonical link and social preview point to it.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | Sub-path the site is served from | empty |
| `NEXT_PUBLIC_SITE_URL` | Full public URL, used for canonical and social tags | the GitHub Pages URL |

## Accessibility

Semantic landmarks and headings, a skip link, visible keyboard focus, labelled controls, a real table for
the results, live regions for the filter and demo, light and dark themes, and reduced motion respected.
