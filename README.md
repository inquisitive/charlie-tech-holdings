# A Collected Orbit — The Tintin Omega

An immersive, one-page editorial microsite for a **Tintin-inspired Omega
collector assembly by George Tan**. It reads as an intimate collector's archive
crossed with a mid-century lunar-exploration dream: cinematic, tactile and
controlled, with the watch as the hero object.

> **Independent presentation.** This is **not** an official Omega or Tintin
> collaboration and implies no endorsement, licensing or brand affiliation. The
> red-and-white rocket, the character figurine/toy and the Tintin magazine are
> **styling props in the supplied photographs only** — they are not part of the
> original Omega watch box, original watch set, or the watch's provenance. Brand
> and character names are used descriptively to identify the objects photographed.

## Stack

- **Vite + React + TypeScript**
- **Tailwind CSS** — layout, tokens, responsive styling
- **GSAP + ScrollTrigger** — scroll-scrubbed sequences and desktop parallax
- **Lenis** — smooth scrolling (native touch; disabled under reduced motion)
- **Framer Motion** — only for small UI transitions (intro fade, preloader exit)
- Depth is built from CSS transforms, masks and gradients — no WebGL dependency.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # typecheck + production build
npm run preview  # preview the production build
```

## Add the two photographs

Drop the supplied images into `public/images/` with these exact names:

- `public/images/tintin-omega-watch-closeup.jpg`
- `public/images/tintin-omega-assembled-display.jpg`

Until they exist, the site renders tasteful abstract CSS placeholders so it
always runs. See `public/images/README.txt`.

## Where the content lives

All copy and facts are centralised so verified details can be inserted in one
place, without touching component markup:

- `src/data/collectionData.ts` — the typed factual record (the Details panel's
  right column renders from this). Values marked *"subject to final
  verification"* are provisional; do **not** replace them with invented
  reference numbers, production years, edition claims or valuations.
- `src/data/siteContent.ts` — all editorial copy, asset paths and the canonical
  provenance statement.

## Narrative structure

1. **Preloader — "A Collected Orbit"** · a faint orbit draws around a red point
   (no spinner; instant under reduced motion).
2. **Intro** · restrained opening over an abstract orbital map.
3. **Hero — "The Watch Is the World"** · five depth layers; scroll settles and
   scales the watch; capped (~12px) desktop pointer parallax on foreground only.
4. **Dial dive** · the signature moment — a pinned, scrubbed plunge into the
   dial via scaling, a tightening clip-path and a darkening vignette; three
   observations reveal one at a time; a "Skip motion" control is always present.
5. **Collector's assembly** · the contextual photo as a framed backdrop with
   three staggered physical-paper cards and an expandable **Collection note**.
6. **Editorial interlude** · a calm typographic moment over a defocused watch
   silhouette; one sentence on screen at a time.
7. **The record — "THE OBJECT / THE STORY"** · an expandable two-column archive
   rendered from `collectionData`, with the provenance repeated at the enquiry.
8. **Footer** · explicit non-affiliation disclaimer.

## Accessibility & motion

- `prefers-reduced-motion` is honoured everywhere. A **`MotionProvider`** unifies
  the OS setting with an in-page **"Skip motion"** toggle into a single
  `motionOff` flag; when true, scrubbing/parallax are disabled and dramatic
  transitions become simple fades or static layouts.
- Touch devices disable cursor parallax and never depend on hover.
- Disclosures use `aria-expanded` / `aria-controls`; there's a skip-to-content
  link and visible keyboard focus; images carry accurate `alt` text (decorative
  ones are `alt=""`); the palette targets accessible contrast on the dark field.

## Assets & IP

Only the two supplied photographs are used, plus self-generated CSS/Canvas
textures (grain, orbital arcs, brushed steel, an abstract chequer motif). No
external Tintin illustrations, comic scans, logos, NASA images, Omega logos or
stock photography are fetched or embedded. No derivative comic art is created
from the magazine photo. Fonts are freely licensed (Fraunces, Space Grotesk) and
are typographic choices only, not brand wordmarks.
