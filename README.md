# What of the Apostates?

An interactive historical archive exploring religious teachings on apostasy, profiles of notable dissenters, and a memorial to individuals killed for apostasy, heresy, atheism, and dissent.

## Stack

- **Build Tool:** [Vite](https://vite.dev/) (dev/build only — zero runtime frontend frameworks)
- **Frontend:** Semantic HTML5, Vanilla CSS, and ES Modules
- **Assets:** Optimized WebP portraits/textures and `AdamicBee` WOFF2 Deseret webfont

## Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production static bundle to dist/
npm run preview  # Preview the production bundle locally
```

## Content Structure

All site content is maintained in modular data files under `src/data/`:

- `src/data/teachings.js` — Scriptural and institutional quotes in original scripts with English translations, citations, and historical context.
- `src/data/dissenters.js` — Illustrated definitions (*dissent*, *apostasy*, *heresy*) and biographies of notable dissenters.
- `src/data/killed.js` — Historical records and biographies for the memorial gallery.

## Deployment

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and deploys `dist/` to GitHub Pages automatically on push to `master` (or `main`). In repository **Settings → Pages**, set **Source** to **GitHub Actions**.
