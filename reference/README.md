# /reference — source of truth

Everything here was captured from https://frank-1.base44.app/ on 2026-12-01 with Playwright.

| Path | Contents |
|---|---|
| `pages/homepage.md` | Page inventory (only `/` exists), section order, layout, typography, palette, page heights |
| `interactions/interaction-notes.md` | Behaviour of every interactive element, timings, easing |
| `content/extracted-content.json` | All visible text verbatim + structured data (products, artists, collections, forms, nav) |
| `metadata/seo.json` | Titles, descriptions, OG tags; what the reference does not have |
| `screenshots/{desktop,laptop,tablet,mobile}/` | 1440 / 1024 / 768 / 390 px: `full.png`, one viewport shot per section, `ix-*.png` interaction states (desktop + mobile), `404.png` |
| `html/` | Rendered DOM per viewport, initial rendered HTML, console/network logs |
| `styles/compiled-reference.pretty.css` | The reference's compiled stylesheet (beautified) — split into `src/styles/*` |
| `source/` | The reference's client bundle (`routes-*.js` + beautified `routes.pretty.js`) — exact component structure, copy, data, timings |
| `assets/images/` | All 23 original PNGs (`source-urls.txt` maps name → original URL) |
| `assets/fonts/` | Self-hosted woff2 (Big Shoulders Display, Instrument Serif, Work Sans; latin + latin-ext) + generated `fonts.css` |
| `assets/logos/` | Favicon/logo PNG |

## Limitations
- The reference renders client-side only; there is no server HTML to capture beyond the app shell.
- Some placeholder image requests show as "failed" in the reference network logs — they are low-res blur placeholders cancelled once the full image loads, not broken assets.
- The `screenshots/*/full.png` captures can show the off-canvas mobile bottom sheet near the bottom; that's a full-page screenshot side effect, not part of the page.
