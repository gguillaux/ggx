# Gastón Guillaux — Executive Portfolio & CV

Zero-build static portfolio and ATS-ready 2-page CV hosted on GitHub Pages.

- **Live site (EN):** https://gguillaux.github.io/ggx/
- **Portuguese view:** https://gguillaux.github.io/ggx/?lang=pt

## Architecture

- **`index.html`** — Semantic HTML5, Open Graph / Twitter Card metadata, canonical link, `Person` JSON-LD schema, and English fallback markup.
- **`styles.css`** — Dark-first Bento UI with light-mode toggle (`localStorage`), responsive mobile layout, and an ATS-clean `@media print` stylesheet tuned to **2 A4 pages** (EN & PT).
- **`app.js`** — Self-contained IIFE handling EN/PT switching (`?lang=` query parameter + `localStorage`), theme toggle (`theme-color` sync), copy-email feedback, `beforeprint`/`afterprint` PDF filename formatting, scroll-spy navigation, and progressive scroll reveal.
- **`assets/`** — Vector monogram (`favicon.svg`), iOS home icon (`apple-touch-icon.png`), social preview (`og-thumbnail.png`), and LinkedIn QR code (`linkedin-qr.svg`).

## Local Validation

No bundler or dependencies required (Node.js 20+):

```bash
node scripts/validate.mjs
```

Checks enforced:
1. Required files and HTML envelope.
2. JavaScript syntax (`node --check app.js`).
3. Full EN/PT translation parity and zero orphan keys.
4. Privacy and legacy guardrails (no phone numbers, personal email, street address, or internal spend figures).
5. `rel="noopener noreferrer"` on all external links.
6. Local asset references and SVG integrity.
7. Exact parity between `index.html` English markup and `TRANSLATIONS.en` in `app.js`.
8. Valid `application/ld+json` `Person` schema.

## CI/CD

[`.github/workflows/ci-deploy.yml`](.github/workflows/ci-deploy.yml) runs a 3-job GitHub Pages pipeline on `master` (Node 24):
1. **`validate`** — runs `node scripts/validate.mjs`.
2. **`build`** — assembles `_site/` and uploads the Pages artifact.
3. **`deploy`** — deploys the uploaded artifact cleanly in an isolated job so deploy retries never duplicate artifacts.
