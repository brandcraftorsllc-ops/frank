# Homepage — `/` (the only page)

Source: https://frank-1.base44.app/ · inspected 2026-12-01 with Playwright at 1440 / 1024 / 768 / 390 px.

## Page inventory

| Route | Exists | Notes |
|---|---|---|
| `/` | Yes | Single long scrolling page. Every nav, footer, CTA and card link is an in-page anchor (`#drop`, `#mercado`, `#story`, `#artists`, `#roots`, `#find-us`, `#familia`, `#contact`, `#top`). |
| any other path | No (404) | `/about`, `/shop`, `/privacy`, etc. return HTTP 404 with a plain 404 view. The app's router defines only `/`. |

"Privacy Policy" and "Terms" in the footer link to `#contact` (the footer itself). There are no separate legal pages on the reference.
External links: instagram.com/goodliferoots, facebook.com/goodliferoots, etsy.com/shop/goodliferoots, `mailto:goodliferoots@gmail.com`, `tel:+12132140420`.

## Page height (document scrollHeight)

| Viewport | Reference | Replica |
|---|---|---|
| 1440 | 13495 | 13495 |
| 1024 | 13121 | 13121 |
| 768 | 13061 | 13061 |
| 390 | 11115 | 11115 |

## Section order (top → bottom)

1. **Announcement bar** (magenta `#E4007C`): "EVERY PURCHASE HELPS SEND A STUDENT TO COLLEGE · FREE SHIPPING OVER $75".
2. **Header** (fixed, glass pill): wordmark "Goodlife Roots / EST. 1998" + skull + tree mark (skull and tree from 640px up); nav SHOP · ARTISTS · SCHOLARSHIPS · EVENTS · GALLERY · ABOUT (≥1024px); search, saved (≥640px), bag with count badge, hamburger (<1024px).
3. **Hero `#top`**: night mercado photo, radial dark overlay, swaying string lights with flickering bulbs, falling petals. Label "LOS ANGELES · EST. 1998 · 22 ARTISTS"; H1 "MADE BY HAND. / *Rooted* IN LA." (rise animation); paragraph; CTAs "SHOP THE MERCADO →" and "SEE OUR SCHOLARSHIPS"; 5 round product thumbnails with prices (open quick view), mouse parallax. Horizontal scroll on mobile.
4. **Marquee** (marigold band): top row "HAND-PAINTED TILES ✦ SCREEN-PRINTED TEES ✦ TOOLED LEATHER ✦ SARAPE APRONS ✦ CALAVERA COASTERS" scrolling left (44s); bottom italic row "hecho a mano ✦ one of a kind ✦ hecho en LA ✦ since 1998" scrolling right (56s).
5. **The drop `#drop`**: "NEW & FEATURED" / "THE *drop.*"; filter pills ALL, TEES, APRONS, TILES, LEATHER; horizontal draggable rail of 8 product cards (image + hover image, 1 OF 1 badge, heart, name, artist, colour dots, price, QUICK VIEW, ADD TO BOLSA); "DRAG OR SWIPE TO BROWSE THE TABLE".
6. **Collections `#mercado`** (contains `#story`): "THE COLLECTIONS" / "WALK THE *mercado.*" / paragraph; bento grid of 6 tiles (Tiles 4×2, Aprons 2×2, Tees & Sweatshirts, Leather, Coasters, Ornaments) with accent-tint hover and "SHOP →".
7. **Spotlight `#only-one`**: desktop (≥1024) is a 280vh sticky scene — "THE SPOTLIGHT" / "ONLY / *one* / EXISTS.", image that cross-fades through 3 photos with progress pills, and a glass product card (Hand-Tooled Leather Clutch, $145.00, MAKE IT YOURS). Below 1024: stacked heading, swipe carousel, card. Then the quote "Most of our pieces are one-of-a-kind. When it’s gone, it’s gone."
8. **Makers `#artists`**: "THE MAKERS" / "22 ARTISTS. *One familia.*" + paragraph; 8 artist cards (4 cols ≥1024, 2 cols below) — hands photo swaps to portrait on hover; click opens artist drawer; "+ FOURTEEN MORE MAKERS AROUND THE TABLE".
9. **Scholarships `#roots`**: soil background. Desktop: 320vh sticky story — 3 captions ("Every purchase…", "…feeds our roots…", "…and grows futures."), a tile that drops and shrinks, roots drawing themselves, tree mark + student photo fading in. Mobile: stacked captions + student photo. Then glass card "GOODLIFE ROOTS SCHOLARSHIPS" / "WE GROW *futures.*", Lizbeth Garcia paragraph, count-up stats ($500 FIRST SCHOLARSHIP · 1 STUDENTS SUPPORTED · 1,998 ROOTED SINCE), buttons APPLY OR NOMINATE A STUDENT / SPONSOR A SCHOLARSHIP (modals).
10. **Find us `#find-us`**: "FIND US" / "CATCH US *live.*"; California map with 7 hoverable pins (Los Angeles, Santa Ana, San Diego, Santa Barbara, Fresno, Sacramento, San Francisco) and info strip; "UPCOMING MARKETS" card ("New dates dropping soon.", @goodliferoots link, GET FESTIVAL ALERTS → `#familia`); "CARRY GOODLIFE ROOTS" card with WHOLESALE INQUIRY (modal).
11. **Join la familia `#familia`**: mural background; desktop collage of 8 tilted photos that straighten as you scroll; mobile 2-col grid of 6; glass card "JOIN *la familia.*", email + I’M IN, social icons (Instagram, Facebook, Etsy) "@GOODLIFEROOTS".
12. **Footer `#contact`**: large wordmark, tagline, tree + root squiggle; SHOP / COMMUNITY / HELP columns; email, phone, "FRANK · LOS ANGELES"; "© {year} GOODLIFE ROOTS"; PRIVACY POLICY · TERMS · SHIPPING & RETURNS.
13. **Mobile shop bar** (<1024px, fixed bottom): SHOP | BOLSA (n).
14. **Background root line** (≥640px): an SVG root drawn down the full page height in step with scroll progress.

## Typography & colour

- Display: **Big Shoulders Display** 600–900 (headings, uppercase). Serif accent: **Instrument Serif** regular/italic. Body: **Work Sans** 300–700.
- Palette: velvet `#0E0B0A`, ink `#1C1411`, soil `#2A1A10`, marigold `#FF9E1B`, rosa `#E4007C`, turquesa `#10A5A3`, red `#D3261F`, bone `#F4EDE1`.
- Glass surfaces: `.glass` (blur 24px, `#0a080773`, 1px marigold/20 border, marigold glow), `.glass-deep`, `.glass-soft`. Radius 28px on cards.
- Breakpoints: 640 (sm), 768 (md), 1024 (lg), 1280, 1536. Container max-width 1500px with 20px / 32px gutters.

Full text: `reference/content/extracted-content.json`. Component source of truth: `reference/source/routes.pretty.js` (the reference's own client bundle, beautified).
