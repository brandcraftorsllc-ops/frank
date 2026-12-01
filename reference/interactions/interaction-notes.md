# Interaction notes (reference behaviour)

Screenshots of each state are in `reference/screenshots/{desktop,mobile}/ix-*.png`.

| Element | Behaviour |
|---|---|
| Header | `position: fixed`, always visible (no hide-on-scroll). Nav links: colour → marigold, 1px underline grows 0→100% (300ms). Icon buttons: `bg-white/10` on hover. `html { scroll-behavior: smooth; scroll-padding-top: 132px }`. |
| Hamburger (<1024) | Toggles a glass panel under the header with a 2-col grid: Shop, Artists, Scholarships, Events, Gallery, About, Contact. Icon swaps Menu ↔ X. Clicking a link closes it. |
| Search | Header search icon → overlay (z 85) with autofocus input "Search tiles, tees, leather…". Empty query shows first 4 products; filters on name + artist + category; empty state "Nothing by that name yet — try “tile” or “tee”." Click result → closes search, opens quick view. Esc / backdrop closes. |
| Saved (heart) | Hearts on cards / quick view toggle saved (localStorage `glr-saved`). Header heart (≥640) opens right drawer "SAVED / YOUR PIECES"; empty state "NOTHING SAVED YET". |
| La bolsa (bag) | Drawer: bottom sheet (88vh) on mobile, right drawer 440px ≥640px; slide 500ms `cubic-bezier(.16,1,.3,1)`, backdrop fade 300ms. Persists to localStorage `glr-bolsa`. Empty: "LA BOLSA IS EMPTY". Items: qty −/+, remove, line price; "$X from free shipping" / "Free shipping unlocked" (threshold $75, else $6 shipping). CHECKOUT → simulated checkout form (name, email, street, city, 5-digit ZIP, card 16 digits auto-spaced, MM/YY, CVC) with inline errors → "¡Gracias!" + "Order #GLR-xxxxx". Labelled "Demo checkout · no real payment". |
| Body scroll lock | While any overlay is open, `body { overflow: hidden }`. |
| Hero | Words rise in (`glr-rise` 1s, staggered 0 / .16 / .3s; paragraph .45s; CTAs .55s). Pointer parallax on thumbnails via `--mx/--my`. String lights sway (8s) and bulbs flicker; 18 petals fall (13–25s loops). Thumbnail hover: ring glow + image scale 1.1. Click → quick view. |
| Marquees | Infinite CSS translate loops: left 44s, right 56s. |
| Product card | 3D tilt following pointer (±3.5° X, ±4.5° Y), image zoom 1.05 and cross-fade to the alt image (900ms). Rail is drag-to-scroll with mouse (clicks suppressed after a >6px drag), native swipe on touch, scroll-snap. |
| Filters | ALL/TEES/APRONS/TILES/LEATHER; active pill is marigold with glow. |
| Quick view | Modal (z 85) — 2 columns ≥640px, bottom sheet on mobile. Photo + thumbnail switcher, category label, name, artist, blurb, materials, colour chips, size chips, price, save heart, ADD TO BOLSA (adds the chosen variant and opens the bag). Esc / backdrop closes. |
| Collections | Hover: image scale 1.1 (1400ms), accent gradient overlay fades in, "SHOP →" pill slides up. All link to `#drop`. |
| Spotlight (≥1024) | Sticky 280vh; scroll progress picks 1 of 3 images (cross-fade 1200ms, slow zoom) and the active progress pill widens 10→26px. |
| Artists | Reveal on scroll (IntersectionObserver, rootMargin −8%, 700ms, staggered 60ms). Hover swaps to portrait. Click → artist drawer (portrait header, craft, bio, "THEIR PIECES" with + add-to-bag buttons). |
| Scholarships (≥1024) | Sticky 320vh scene driven by scroll progress (captions switch at thirds; roots draw from 12%–67%; tile drops over 0–34%; tree + student fade in from 58%). Stats count up (1.5s ease-out cubic) when 40% visible. |
| Modals (apply / sponsor / wholesale) | Bottom sheet on mobile, centred ≤512px card ≥640px. Required-field error "This one’s needed.", bad email "Check that email.", errors in rosa with red ring. On the reference, success ("¡Gracias!" + message + CLOSE) is shown client-side only — **nothing is sent anywhere** (no network request). |
| Map | Hovering a pin enlarges it (r 1.9 → 2.6) and turns it rosa; info strip shows city + note. |
| Newsletter | Native browser email validation, then regex check ("Check that email and try again."). Success shows "¡Bienvenidos a la familia!" with a petal burst. On the reference this is also **client-side only** (no request). |
| Gallery collage (≥1024) | Photos start rotated and offset 26px; straighten as the section scrolls through (400ms easing). Hover: photo scale 1.1. |
| Root line | Full-page SVG path drawn via `stroke-dashoffset = 1 − scrollProgress` (≥640px). |
| Reduced motion | All animations/transitions collapse to ~0ms; scroll-linked effects render complete. |

## Not present on the reference
No dropdown menus, accordions, tabs, sliders with arrows, popups on load, cookie banners, maps API, booking widgets, or real payment / email integrations.
