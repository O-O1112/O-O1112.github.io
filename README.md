# O-O1112.github.io

Official brand portal and unified ecosystem documentation hub for **O-O1112**, styled in **Monochrome Drafting Paper × soft-geo** kinetics and deployed as a static site on GitHub Pages.

## Key Features

- **Monochrome Drafting × soft-geo**: Pure Paper (`#F8F8F6`) and Dark Blueprint (`#0A0A0A`) themes with architectural grids, animated corner crop marks, scroll-linked margin rulers, and monochrome adaptations of `soft-geo` interactive components.
- **Kinetic Motion Architecture**: SVG line drawing (`pathLength`), GPU-friendly spring overshoot transitions (`motion/react`), shared-layout navigation indicators, interactive specimen playground, and `prefers-reduced-motion` support.
- **Smart Language Switching (`繁體中文 / EN`)**: Automatically detects browser language on first visit and remembers manual selection in `localStorage`.
- **Unified Docs & `Ctrl+K` Search**: Quick-start specs, code stamp copy buttons, and instant search across projects and docs.
- **Zero-Maintenance Sync**: `scripts/sync-github.mjs` + GitHub Actions automatically refresh repository stars, release tags, and update timestamps before deployment.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Build

```bash
npm test
npm run build
```
