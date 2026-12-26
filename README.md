# Bilal Ahmad Khan – Field Support Services

Complete updated website, including editable React/TypeScript source, local images and fonts, and the final `dist` build. English and Arabic with RTL support.

**Status: built and checked; not deployed.**

- Existing Firebase project: `bilal-field-support`
- Existing production address: https://bilal-field-support.web.app/
- Business phone / WhatsApp: +966 59 851 4436

## Open the project on Windows

1. Extract the ZIP.
2. Open the inner `bilal-field-support` folder in VS Code. This is the folder containing `package.json`, `firebase.json`, and `src`.
3. Open the VS Code terminal in that folder.

Use Node.js 22.12 or later; this delivery was tested with Node.js 24.19.0. No environment file or API key is needed for this static site.

```powershell
npm ci
npm run dev
```

Open the local address printed by Vite. `node_modules` is intentionally excluded from the ZIP; `npm ci` recreates it from the included lockfile. Do not double-click `dist/index.html`: preview it through the server below.

## Check the release and preview the final build

```powershell
npm run check:release
npm run preview
```

`check:release` runs the linter, TypeScript, the production build, and six release checks. It verifies the intended Firebase project, protected original files, production SEO files, canonical/social metadata, local assets, and JavaScript size.

Open the preview address printed in the terminal. Press Ctrl+C to stop either local server.

## Deploy later to the existing project

No deployment or Firebase initialization was performed for this delivery. The original `.firebaserc` and `firebase.json` are unchanged.

When you are ready to update the live website, use your existing authorized Firebase CLI login and run from this project folder:

```powershell
npm run check:release
firebase deploy --only hosting --project bilal-field-support
```

The explicit project flag targets the existing project. Do not run `firebase init` or create a new project. The included `dist` is already built, so source reconstruction is unnecessary.

## What changed

- Photographic hero, matching photo cards for all eight services, visual industry sections, stronger navy/orange styling, and a dedicated profile using Bilal's supplied photo.
- Four new illustrative industrial scenes, locally included as optimized responsive WebP images. The original owner JPG remains unchanged in `src/assets`.
- All eight services, seven industry categories, existing sections, phone links, floating WhatsApp link, and back-to-top navigation retained.
- English/Arabic typography with locally hosted Manrope and Noto Sans Arabic fonts, natural RTL layouts, a mobile language switch, and a remembered language preference.
- Service links preselect the contact-form service. Form entries and service selection survive language switching.
- Structured WhatsApp inquiries, required-field/whitespace validation, a clear review-before-send message, and a fallback link for blocked popups. No inquiry is sent automatically or stored on the website.
- Keyboard focus styles, skip link, accessible mobile-menu controls, responsive images, lazy loading, and reduced-motion handling.
- Added canonical URL, social-sharing metadata/image, and factual Organization structured data. Existing robots, sitemap, verification file, and favicon remain unchanged.

## Editing guide

| Change | File / folder |
| --- | --- |
| Business phone, WhatsApp, service names and descriptions | `src/data/business.ts` |
| Section layouts and English/Arabic text | `src/components/sections/` |
| Header and footer | `src/components/layout/` |
| Colors, typography, responsive styles and RTL adjustments | `src/index.css` |
| Language behavior | `src/i18n/LanguageContext.tsx` |
| Optimized website images | `public/images/` |
| Fonts and their licenses | `public/fonts/` |
| Search/social metadata | `index.html` |
| Repeatable release checks | `scripts/check-release.mjs` |

Keep service IDs stable so the service picker and inquiry form stay connected. Edit both English and Arabic text when changing content.

## Included documentation

- `docs/QUALITY-REPORT.md`: exact checks, scope and build results.
- `docs/browser-report.json`: responsive, accessibility and functional results.
- `docs/ASSETS.md`: image origins, optimization and font information.
- `docs/image-prompts.json`: prompts used for the new illustrative images.
- `docs/previews/`: desktop and mobile previews in both languages.

The website's illustration captions distinguish the generated service scenes from Bilal's supplied owner photo. No testimonials, customer logos, certifications, experience claims, awards, affiliations or invented business statistics were added.
