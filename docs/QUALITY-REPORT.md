# Final quality report

Date: 3 October 2026. Deployment status: **not deployed**.

## Build and source checks

| Check | Result |
| --- | --- |
| Locked dependency installation (`npm ci`) | Passed |
| TypeScript (`tsc -b`, part of build) | Passed, zero errors |
| Oxlint (`npm run lint`) | Passed, zero project errors or warnings |
| Production build (`npm run build`) | Passed, 1,898 modules transformed |
| Release checks (`npm run check:release`) | 6 of 6 passed |
| Production JavaScript | 265.24 kB; 81.83 kB gzip |
| Production CSS | 34.51 kB; 8.15 kB gzip |
| Production HTML | 4.58 kB; 1.56 kB gzip |

Build environment: Node.js 24.19.0, npm 11.9.0, Vite 8.3.1. The test environment emits an npm proxy-setting warning; it is not a project lint/build warning and is not a project configuration setting.

## Service-image follow-up

Services 5–8 now use the same photograph-card layout as services 1–4. All eight images decoded successfully in English and Arabic desktop/mobile previews. Existing optimized warehouse, industrial, site-team and waste-tidying scenes are reused where appropriate. The production build, release checks and the browser checks below were rerun successfully after this update.

## Responsive and bilingual checks

**26 of 26 viewport/language checks passed.** English LTR and Arabic RTL were checked at each width:

320, 360, 375, 390, 430, 640, 768, 820, 1024, 1280, 1440, 1920 and 2560 CSS pixels.

Checks confirmed no horizontal document overflow, no visible elements outside viewport bounds, successful image decoding, correct document language/direction, one H1, eight service entries and seven industry entries. Focused desktop, phone and tablet screenshots were visually reviewed. Header, hero, owner profile and inquiry form previews were checked in both languages.

## Accessibility

Four axe-core scans completed: English and Arabic at 390px and 1440px. Each reported **zero violations** and 25 passing rule groups for the selected WCAG A/AA checks. Checks covered labels, roles, landmarks, heading semantics, link names and detectable contrast. Section-number contrast issues found during development were corrected.

The mobile menu supports Escape and returns focus to its toggle. Focus indicators, a skip link, native form labels, feedback announcements and reduced-motion styles are present. Automated scans and browser emulation do not constitute certification or physical-device testing.

## Functional checks

Passed in both English and Arabic:

- Every section link and footer service link resolves to an existing target.
- Phone links use `+966598514436`; WhatsApp links use `966598514436` and localized messages.
- Mobile menu open/close, Escape, focus return and section scroll offsets.
- Clicking a service preselects that service in the contact form.
- Required empty fields block submission; whitespace-only required fields show feedback.
- The inquiry includes all eight fields and preserves punctuation, symbols and newlines.
- Popup requests use `_blank` and `noopener,noreferrer`.
- A prepared-message link remains available when a popup is blocked.
- Name/company/other entered fields and service selection survive language switching.
- Newly submitted messages use the current language's labels and service name.
- Old fallback drafts are hidden after changing language or selected service.
- Language preference persists after reload; switching also works with browser storage blocked.
- Back-to-top navigation.

Browser JavaScript errors: **0**. Failed production HTTP responses: **0**. External page-resource requests: **0**.

The browser tests used Chromium 153.0.8010.0 with Playwright. WhatsApp opens were intercepted and inspected so no test inquiry was sent to the business. Actual sending remains the visitor's action inside WhatsApp. Native date-picker language/format follows the visitor's browser/device settings.

## Preserved deployment and SEO information

Original files verified byte-for-byte: `.firebaserc`, `firebase.json`, `public/robots.txt`, `public/sitemap.xml`, `public/google4605d5ea99c5bee8.html`, `public/favicon.svg`, and `src/assets/bilal-ahmad-khan.jpg`.

Production assets, fonts and critical public files match their source versions. Canonical URL, social URL and Organization URL all use `https://bilal-field-support.web.app/`. Indexing remains enabled. No Firebase initialization, project change or deployment was performed. These local checks do not claim that Google has indexed the website.
