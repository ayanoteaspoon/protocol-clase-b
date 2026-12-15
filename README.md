# Clase B

**Live demo:** [https://claseb.teaspoon.cl](https://claseb.teaspoon.cl)

An offline-capable Chilean Class B driving theory study PWA built with React, TypeScript, Vite, and Three.js. Progress and preferences are stored locally in the browser with no backend, live AI, or analytics.

> **Independence notice:** This is an independent study tool, not an official CONASET or municipal examination. Study questions are original items written for practice and do not represent the reserved official test.

## What is shipped

- **Guided handbook reader:** 31 lessons across 9 chapters adapted from the July 2024 CONASET handbook, with progress tracking and lesson drills (124 original drill items).
- **Concept-grounded practice bank:** 239 original multiple-choice questions grounded in the February 2026 CONASET handbook, 21 original SVG question visuals, and compact mobile feedback with expandable source references. One unsupported draft remains excluded.
- **Daily recall (*Repaso del día*):** Static spaced-recall review drawn from completed lessons.
- **Interactive blind-spot explorer:** Low-poly WebGL2 cyclist blind-spot scene in Chapter 2 (*Los espejos y los puntos ciegos*), with pointer-hover look on desktop, one-finger drag on touch devices, keyboard arrows, and an asset-free 2D SVG fallback.
- **Offline PWA with explicit updates:** Prompted service worker lifecycle with manual update checks and safe restart handling in *Ajustes* so active quiz attempts are never discarded silently.
- **Course final:** Complete all readings and nine chapter checks to unlock a timed 35-question practice form. Three questions count twice. Passing requires 33/38. See the [editorial record](docs/final-review.md). No legacy question database, scraped dumps, or copied third-party images are included in this release.

## Architecture & key modules

- **Static-only delivery:** All content, SVG visuals, and subsetted icon fonts are bundled at build time and deployed via GitHub Actions to Cloudflare Pages, with `Cache-Control: no-cache, must-revalidate` on the service worker and entry manifests.
- **Service worker update lifecycle:** [`src/lib/sw-update.ts`](src/lib/sw-update.ts) — idempotent registration, foreground check deduplication, `controllerchange` first-install guard, and active-quiz deferral.
- **3D blind-spot scene & 2D fallback:** [`src/components/blind-spot/BlindSpot.tsx`](src/components/blind-spot/BlindSpot.tsx) — lazy-loaded Three.js WebGL2 scene with procedural geometry and an inline SVG plan fallback.
- **Guided progression:** [`src/lib/learning-path.ts`](src/lib/learning-path.ts) — deterministic lesson, chapter checkpoint, and final-exam unlock state derived from local storage.

## Local development

```bash
npm ci
npm test
npm run build
```

## Attribution

The driving handbook is authored by Comisión Nacional de Seguridad de Tránsito (CONASET); see the [official handbook portal](https://mejoresconductores.conaset.cl/). Static question visuals, the dashboard guide, and the 3D/2D blind-spot diagrams are original artwork. The interface uses Protocol APDS and its bundled Material Symbols font attribution.
