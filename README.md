# Goodlife Roots — React replica

A React + Vite rebuild of https://frank-1.base44.app/ ("Goodlife Roots — Made by Hand. Rooted in LA."), with an Express/Vercel backend for the forms.

The reference site has **one page** (`/`). Every menu, footer and button link jumps to a section on that page, and any other path is a 404. The replica matches that: one route plus a 404 view. `/reference` holds everything captured from the original and is the source of truth (see `reference/README.md`).

## Stack
- React 18, Vite 5, React Router 6 (routes `/` and `*` → 404), react-helmet-async (SEO)
- Plain CSS in `src/styles/`, no CSS framework at runtime:
  - `fonts.css`: self-hosted woff2 fonts
  - `base.css`: reset, theme tokens (`--glr-*`), `.glass`, `.label` and `.node-dot`
  - `utilities.css`: the atomic utility classes the components use, taken verbatim from the reference's compiled stylesheet so spacing and type match exactly
  - `animations.css`: keyframes for the marquee, petals, rise, bloom and burst, plus reduced-motion handling
- Vanilla JS for interactions: IntersectionObserver reveals, rAF scroll-progress hooks, pointer tilt and parallax, drag-to-scroll
- Node/Express (`server/`) and a Vercel function (`api/forms.js`) that share `server/lib/forms.js`

```
api/forms.js                 Vercel serverless function → server/lib/forms.js
server/server.js             Express: serves dist/ + POST /api/forms (real 404 status for unknown paths)
server/lib/forms.js          validation, sanitising, honeypot + timing spam checks, nodemailer delivery
server/middleware/rateLimit.js
src/
  main.jsx, App.jsx          router + providers
  layouts/SiteLayout.jsx     header, footer, mobile bar, overlays, background root line
  pages/Home.jsx, NotFound.jsx
  sections/                  Hero, Marquee, TheDrop, Mercado, Spotlight, Artists, Roots, FindUs, Familia
  overlays/                  CartDrawer (bag → checkout → success), QuickView, ArtistDrawer, SearchOverlay, SavedDrawer
  components/                Header, Footer, MobileShopBar, ProductCard, Img, Reveal, CountUp, FormModal, Drawer, Logo, Icons, Seo, RootLine
  context/ShopContext.jsx    bag, saved pieces, overlay state (persisted to localStorage)
  data/                      products, content (nav, artists, collections, forms…), images, seo
  hooks/, utils/
public/images|fonts|icons    optimised WebP (640/1280w), woff2, favicons, og-image
scripts/                     optimize-images, capture-screens (Playwright), compare-screens (pixel diff)
```

## Install & run
Requires Node ≥ 20.12.

```bash
npm install
cp .env.example .env          # fill in SMTP to make the forms deliver email

npm run dev                   # Vite on http://localhost:5173 (proxies /api → :3001)
npm run dev:server            # in a second terminal: API on :3001

npm run build                 # → dist/ (also writes robots.txt, sitemap.xml, 404.html)
npm start                     # Express serves dist/ + API on $PORT (default 3001)
```

`npm run images` regenerates `public/images` from the original PNGs in `reference/assets/images`.

## Environment variables
| Var | Purpose |
|---|---|
| `VITE_SITE_URL` | Public URL for canonical / Open Graph / sitemap. On Vercel it falls back to `VERCEL_PROJECT_PRODUCTION_URL`. |
| `PORT` | Express port (default 3001). |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | SMTP server (465 → TLS automatically). |
| `SMTP_USER`, `SMTP_PASS` | SMTP credentials. These are server-only and never reach the browser. |
| `MAIL_FROM` | Sender address (defaults to `SMTP_USER`). |
| `MAIL_TO` | Where submissions go, e.g. goodliferoots@gmail.com. |

## Deploying to Vercel
1. Import the repo in Vercel. `vercel.json` already sets framework *Vite*, `npm run build` and output `dist`.
2. In Project → Settings → Environment Variables, add `VITE_SITE_URL` and the SMTP/MAIL variables.
3. Deploy. `api/forms.js` becomes `POST /api/forms`. Unknown paths are served `404.html` (the same app shell) with a real 404 status, and React shows the 404 view.

CLI alternative: `npm i -g vercel && vercel && vercel --prod`.

## Forms: how they behave, honestly
The four forms (Apply/Nominate, Sponsor, Wholesale, Join la familia) keep the original fields, labels, copy, error messages and success screens. The original site only showed "¡Gracias!" in the browser and **sent nothing**. The replica actually submits:

- The browser validates first, using the original messages.
- The server re-validates, strips control characters, enforces length limits, HTML-escapes the email body, checks a honeypot field and a minimum fill time, and rate-limits each IP to 5 submissions per 10 minutes (Express).
- The submit button is disabled and reads "Sending…" while in flight.
- With SMTP configured, the email goes to `MAIL_TO` with Reply-To set to the submitter.
- **Without SMTP, the API returns 503 and the form says it wasn't sent** (and offers the email address). It never fakes success. Failures are logged on the server.

Verified locally against a test SMTP server: delivery, validation, honeypot, timing check, unknown form type and rate limit all work.

The checkout in the bag is a **demo**, as on the original ("Demo checkout · no real payment"). It validates the fields, generates an order number and clears the bag. No payment data leaves the browser and no payment provider is connected. To sell for real, connect a provider such as Stripe Checkout or Shopify; that needs their credentials.

## Known limitations and differences
- **Image delivery:** images are self-hosted WebP at 640w and 1280w. The original used its CDN's on-the-fly resizing with a blurred placeholder. Layout and cropping match; `focalX/focalY` are rendered with `object-position`.
- **Contrast:** some low-opacity text in the original design is below WCAG AA contrast (Lighthouse a11y 96, the same as the reference). It's kept for visual fidelity.
- **Legal pages:** "Privacy Policy" and "Terms" link to `#contact` because the original has no legal pages. None were invented.
- **Map:** the map is the original's simple California SVG with hover pins, not a maps API.

## QA results
- Page height matches the reference exactly at 1440, 1024, 768 and 390 px (13495, 13121, 13061 and 11115).
- Pixel diff against the reference (`npm run qa:capture` then `npm run qa:compare`): section screenshots differ by 0–1.8% of pixels. The difference comes from animated petals, marquees, flickering bulbs and image resampling. Interaction states (drawers, modals, checkout, search, quick view, map hover) differ by under 0.2%.
- The Playwright functional suite passes: SEO tags, every anchor target exists, nav scrolling, back/forward, all 5 filters, bag quantity and totals, checkout validation and success, localStorage persistence, quick-view variants, search empty state, modal validation, form API responses, 404 view and "Start over".
- There are no console errors or React warnings. The only error-level log is the intended 503 from the forms API when SMTP isn't configured.
- Lighthouse on the production build: mobile performance 57–59 (reference: 41), desktop 87, CLS 0, accessibility 96, best practices 100, SEO 100.

### Final checklist
- [x] All original pages replicated (`/`, plus the 404 behaviour)
- [x] All original sections included, in order
- [x] No unnecessary pages created
- [x] Header and footer replicated
- [x] All navigation links working (in-page anchors with smooth scroll and a 132px offset)
- [x] Desktop design accuracy (1440, 1024)
- [x] Tablet design accuracy (768)
- [x] Mobile design accuracy (390)
- [x] Animations and interactions working (reduced-motion respected)
- [x] Forms validated (client and server)
- [x] Email functionality configured via env, and documented. It needs SMTP credentials to deliver.
- [x] External integrations documented (demo checkout, no maps or booking APIs on the original)
- [x] SEO implemented: title, description, canonical, OG, Twitter, robots, JSON-LD, sitemap.xml, robots.txt
- [x] Performance optimised: WebP, lazy-loading, preloaded hero and fonts, immutable asset caching
- [x] All images loading correctly
- [x] No broken internal links
- [x] No critical console errors
- [x] No critical network errors
- [x] Production build successful
