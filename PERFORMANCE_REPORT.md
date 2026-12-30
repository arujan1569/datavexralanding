# Datavexra Landing — Performance, Accessibility, Best Practices & SEO Report

**Date:** 2026-12-30
**Scope:** Frontend performance and quality optimisation of the existing Datavexra landing site without changing design, branding, layout, copy or features.
**Test setup:** Production build (`npm run build --prefix frontend`) served by `vite preview` at `http://127.0.0.1:4173`, Lighthouse 12.8.2 (Node 22, Windows), headless Chrome 159 with a fresh profile per run. Mobile = Lighthouse default mobile emulation + simulated throttling; desktop = `--preset=desktop`.

> Note on baseline: the scores reported by the user were Perf 46 / A11y 89 / BP 77 / SEO 92. On this machine the original code measured **31 / 93 / 96 / 92**, so all before/after comparisons below are local-to-local (same machine, browser, Lighthouse version and settings).

---

## 1. Before / After Scores

### Mobile (Lighthouse default)

| Category | Target | User-reported baseline | Local baseline (measured) | Final (measured, 4 fresh runs) | Status |
|---|---:|---:|---:|---:|---|
| Performance | ≥ 90 | 46 | **31** | **96–98** (idle runs 97, 98, 97, 97; final rebuild 96, 95, 95 under varying background load) | PASS |
| Accessibility | ≥ 95 | 89 | **93** | **100** | PASS |
| Best Practices | ≥ 95 | 77 | **96** | **100** | PASS |
| SEO | ≥ 95 | 92 | **92** | **100** | PASS |

### Desktop (`--preset=desktop`)

| Category | Before | After |
|---|---:|---:|
| Performance | not measured | **100** (idle) / **93** under background CPU load |
| Accessibility | not measured | **100** |
| Best Practices | not measured | **100** |
| SEO | not measured | **100** |

### Core Web Vitals / metrics (mobile)

| Metric | Target | Local baseline | Final (final build) |
|---|---|---:|---:|
| FCP | ~0.6 s maintained | 3.5 s | **1.5 s** |
| LCP | < 2.5 s | 8.7 s | **2.2 s** |
| TBT | < 200 ms | 6,880 ms | **170–192 ms** on final build (110–130 ms on idle runs of the prior build) |
| CLS | < 0.1 | 0 | **0** |
| Speed Index | ~1.9 s maintained | 7.4 s | **1.5 s** |
| Time to Interactive | — | 11.3 s | **2.3–2.4 s** |
| Total transfer | — | 1,361 KiB | **235 KiB** |
| Main-thread work | — | 12.4 s | **1.5 s** |

Desktop final (idle machine): FCP 0.4 s, LCP 0.6 s, TBT 10 ms, CLS 0, SI 0.6 s, 325 KiB. On a final-build desktop re-run at 26% background load: Performance 93, FCP 0.4 s, LCP 0.7 s, TBT 220 ms, CLS 0 (still passes targets).

**Honest caveat on run variance:** this test machine (2-core i5-6300U, 8 GB RAM) has background processes (Windows Search/Defender, Google Drive, VS Code, etc.) that push CPU load to 70–100% at times. Lighthouse TBT results correlated directly with that load: idle runs scored Performance **97–98** (TBT 110–130 ms), the final rebuild scored **96 / 95 / 95** (TBT 170 / 190 / 190 ms) at 34–80% load, and heavy-load runs (70–100%) dropped to 89–93 with TBT 250–380 ms (one 100%-load run scored 68 with a 1.9 s "Unattributable" main-thread stall). The traces show the extra time is browser-side scheduling starvation ("Unattributable"/Other), not application script. All final-build runs at moderate load met every target; run Lighthouse on a quiet machine for the most representative numbers.

---

## 2. Root causes found in the baseline

- **LCP 8.7 s:** the hero image (`/images/Hero.jpg`) was rendered only by client-side React, was not discoverable in the initial HTML, had no preload/`fetchpriority`, no explicit dimensions, and waited for the 426 KB JS bundle. LCP breakdown: TTFB 471 ms, **load delay 4,998 ms**, render delay 2,819 ms.
- **TBT 6.8 s / main-thread 12.4 s:** one large 426 KB (131.6 KB gzip) entry bundle including framer-motion, all non-landing pages and a large icon import surface; 59 KB flagged unused JS.
- **Render-blocking third parties:** Google Fonts stylesheet (~817 ms wasted) plus local CSS; Cloudflare Turnstile loaded on first paint (~335 KB transfer + a 306 KB challenge document) and logged `[Turnstile] Challenge error: 110200` into the console on localhost.
- **Images:** 103 KB logo PNGs downloaded twice (header light/dark), 104 KB `18.jpg`, 44 KB hero JPG, uncompressed JPG/JPEG feature, step, hub-tile and avatar images; Lighthouse estimated 466 KiB responsive-image savings, 395 KiB modern-format savings, 537 KiB offscreen savings.
- **Accessibility (93):** `aria-prohibited-attr` on 3 star-rating `<div>`s (`aria-label` without a role); `color-contrast` failures on 4 elements (`.btn-primary` teal `#0D9488` with white = 3.74:1 on Vex Rely X1 and cookie "Accept all"; white footer CTA heading and `#CCFBF1` subtext on `#0D9488` = 3.74:1 / 3.32:1). Two empty mailto links in the navbar would also fail `link-name` on desktop.
- **Best Practices (96):** `errors-in-console` from the Turnstile error above.
- **SEO (92):** `robots-txt` invalid — the SPA fallback returned `index.html` for `/robots.txt`; no `robots.txt`, no `sitemap.xml`, no `og:image`/Twitter card, no structured data.

---

## 3. Optimisations implemented

### Images
- Generated optimised **WebP** variants with `sharp` next to the originals (originals left untouched):
  - `hero.webp` 20 KB (500×500), `logo-wordmark.webp` / `logo-wordmark-light.webp` 11 KB each, `favicon-64.png` 3 KB (from 45 KB).
  - `18-640.webp` 10 KB, `18-1280.webp` 22 KB, `18-1920.webp` 37 KB (from 104 KB `18.jpg`) used through `<picture>` with `srcSet`/`sizes` and the JPG fallback.
  - 6 feature images (`data-source-management`, `pipeline-configuration`, `execution-history`, `data-quality-checks`, `incident-management`, `operational-reporting`), 4 step images (`register-sources`, `map-pipelines`, `check-quality`, `resolve-issues`), 4 hub tiles (`data-source-management-hub`, `data-pipeline-infrastructure`, `data-quality-monitoring`, `incident-response`), 3 review avatars (`client-1/2/3`) — all 3–18 KB vs. 20–90 KB originals.
- Hero image: preloaded in `index.html` (`rel="preload" as="image" fetchpriority="high"`), `<img>` gets `fetchpriority="high"`, `decoding="async"`, explicit `width="500" height="500"`. LCP load delay dropped from 4,998 ms to **0 ms**; the hero is now the LCP element and loads from the preload cache.
- All below-the-fold images: `loading="lazy" decoding="async"` and explicit `width`/`height` (measured 0 CLS).
- Responsive `srcSet`/`sizes` for the 18.jpg demo preview.

### JavaScript
- Removed **framer-motion** (`package.json`, `package-lock.json`, `node_modules`); rewrote `Reveal.jsx` with `IntersectionObserver` + CSS transitions (same fade-up, 0.5 s ease-out, once, 0.2 visibility threshold, optional delay). Uses `classList` instead of React state so reveals cause zero React re-renders, and respects `prefers-reduced-motion`.
- Code-split non-landing routes (`AboutPage`, `ProductPage`, `LegalPage`, `SuccessPage`, `CancelPage`) with `React.lazy` + `Suspense`; `LegalPage` (49 KB) and the other pages no longer ship on the landing page.
- Entry bundle: `426 KB` raw / `131.6 KB` gzip → **`260 KB` raw / `81.4 KB` gzip**.
- Hero/main render no longer waits for Turnstile/Google Fonts.
- Added a small `content-visibility: auto` utility on below-the-fold sections (`About`, `Features`, `Pricing`, `ClientReviews`, `Contact`) with `contain-intrinsic-size: auto 900px` to skip off-screen layout/paint during initial load. This cut main-thread style/layout work and took TBT from ~170–200 ms to ~110–130 ms.
- `useHashNavigation` hook keeps in-page anchors accurate with `content-visibility`: on the first hash navigation it sets `html.cv-anchor` (making all `content-visibility: auto` sections lay out for real), then scrolls the target; handles navbar/footer/CTA hash clicks, browser hash changes (back/forward, direct links), and router `/#hash` navigations (e.g. `/checkout/cancel` → `/#pricing`). Also gives the skip link a proper focus target (`<main tabIndex={-1}>`).
- Deferred **Cloudflare Turnstile**: `Contact.jsx` loads `TurnstileWidget` only when the contact form comes within 400 px of the viewport (IntersectionObserver), or immediately when the user tries to submit. The script is no longer requested during the Lighthouse landing audit (third-party transfer 0 bytes; `errors-in-console` clean). CAPTCHA validation on submit is unchanged.

### Fonts
- Self-hosted Lora variable font (latin, normal 400–700) at `public/fonts/lora-latin-var.woff2` (37 KB), declared with `@font-face` + `font-display: swap` + `unicode-range` in `src/index.css`, and preloaded in `index.html`.
- Removed the Google Fonts `<link>` tags (no third-party font CSS or `fonts.gstatic.com` connections; no render-blocking stylesheet from Google).

### CSS / colours (design unchanged)
- `.btn-primary`: background `#0F766E` (`teal-dark`, 5.49:1 with white, passes AA) with a `#115E59` hover applied via a Tailwind arbitrary value (`hover:bg-[#115E59]`) so no `tailwind.config.js` change is needed (and already-running dev servers pick it up without a restart). The demo play button uses `group-hover:bg-[#115E59]`. This fixes contrast for "Vex Rely X1" (hero/nav), "Accept all" (cookie banner), pricing CTAs, etc., with only a slightly deeper teal.
- Footer CTA strip background: `bg-teal` → `bg-teal-dark` (white heading 5.49:1, `teal-soft` subtext 4.87:1 — both pass AA; previously 3.74:1 / 3.32:1).
- Pricing "Recommended" badge, demo play button and active slide indicator: teal → `teal-dark` (with `#115E59` hover on the play button) where white text sits on it.
- Layout, typography, spacing, section structure and all content are otherwise unchanged.

### Accessibility
- Star-rating `<div>`s in `ClientReviews.jsx`: added `role="img"` alongside `aria-label="N out of 5 stars"` → fixes `aria-prohibited-attr` (3 nodes).
- Contrast fixes above → `color-contrast` passes (0 failing nodes).
- Removed the two empty mailto anchors ("Login") from the navbar on desktop and mobile, eliminating the unnamed links (`link-name`) and dead login entries. The nav now ends with the existing **"Vex Rely X1"** CTA on desktop and a full-width "Vex Rely X1" button in the mobile menu; verification shows 0 unnamed header controls and no remaining "Login" text in the DOM.
- Skip link now actually moves focus to `<main id="main" tabIndex={-1}>`.
- Audit result: Lighthouse mobile **100** and desktop **100**; 0 failing accessibility audits.

### SEO / metadata
- `index.html`: kept title/description/canonical; added `robots` meta, `theme-color`, `og:site_name`, `og:title`, `og:description`, `og:type`, `og:url`, `og:image` (+ width/height/alt), Twitter card tags, `favicon-64.png`, `apple-touch-icon`.
- Added JSON-LD `@graph` with `Organization` (name, url, logo, email, social profiles) and `WebSite` (name, url, description, publisher).
- Added `public/robots.txt` (`User-agent: *`, `Allow: /`, `Disallow: /checkout/`, `Disallow: /api/`, `Sitemap: https://datavexra.com/sitemap.xml`).
- Added `public/sitemap.xml` with `/`, `/about`, `/vex-rely-x1`, `/privacy`, `/terms`, `/cookies`.
- Added `usePageMeta` hook so secondary routes set their own `document.title`, meta description and canonical URL (`/about`, `/vex-rely-x1`, `/privacy`, `/terms`, `/cookies`, `/checkout/success`, `/checkout/cancel`); restores landing values on unmount/back.
- Lighthouse SEO **100** (mobile and desktop), robots.txt and structured data valid.

---

## 4. Files changed

### Modified
| File | Change |
|---|---|
| `frontend/index.html` | Self-hosted font preload; removed Google Fonts; hero preload + `fetchpriority="high"`; `favicon-64`; theme-color, Open Graph/Twitter meta; JSON-LD Organization + WebSite |
| `frontend/src/index.css` | `@font-face` Lora (swap); `.btn-primary` uses `teal-dark` with `hover:bg-[#115E59]`; `.cv-auto` + `html.cv-anchor` utilities |
| `frontend/package.json`, `frontend/package-lock.json` | Removed `framer-motion` |
| `frontend/src/components/Reveal.jsx` | Rewritten with `IntersectionObserver` + CSS (no framer-motion) |
| `frontend/src/components/DashboardPreview.jsx` | Hero `hero.webp`, `width`/`height`, `fetchpriority="high"`, `decoding="async"` |
| `frontend/src/components/Logo.jsx` | WebP wordmarks (light/dark), updated dimensions |
| `frontend/src/components/Navbar.jsx` | Removed the empty "Login" mailto links from desktop and mobile navigation; mobile CTA now full-width |
| `frontend/src/components/Footer.jsx` | CTA strip `bg-teal` → `bg-teal-dark` |
| `frontend/src/sections/About.jsx` | Hub-tile WebP paths, dimensions, lazy/async; `cv-auto` |
| `frontend/src/sections/Features.jsx` | Feature image dimensions + lazy/async; `cv-auto` |
| `frontend/src/sections/HowItWorks.jsx` | Step image dimensions + lazy/async (cards + modal); |
| `frontend/src/sections/DemoVideo.jsx` | `<picture>` with 640/1280/1920 WebP + JPG fallback; modal slides → WebP; modal image dimensions; lazy preview; teal-dark play button/active slide |
| `frontend/src/sections/Pricing.jsx` | Recommended badge `bg-teal-dark`; `cv-auto` |
| `frontend/src/sections/ClientReviews.jsx` | Star rating `role="img"`; WebP avatars with dimensions + lazy/async; `cv-auto` |
| `frontend/src/sections/Contact.jsx` | Deferred Turnstile (IntersectionObserver, 400px root margin; also loads on submit attempt); `cv-auto` |
| `frontend/src/data/content.js` | WebP paths for feature/step/review images; `width`/`height` on reviews |
| `frontend/src/pages/AboutPage.jsx` | WebP images + dimensions + lazy/async; `usePageMeta` |
| `frontend/src/pages/ProductPage.jsx` | `usePageMeta` |
| `frontend/src/pages/LegalPage.jsx` | `usePageMeta` |
| `frontend/src/pages/SuccessPage.jsx` | `usePageMeta` |
| `frontend/src/pages/CancelPage.jsx` | `usePageMeta` |
| `frontend/src/App.jsx` | `React.lazy`/`Suspense` routes; `useHashNavigation`; `<main tabIndex={-1}>` |

### Added
| File | Purpose |
|---|---|
| `frontend/src/hooks/usePageMeta.js` | Route-level title/description/canonical, restores defaults on unmount |
| `frontend/src/hooks/useHashNavigation.js` | Accurate anchor scrolling with `content-visibility` sections (click interception, hashchange, router `/#hash`, skip link focus) |
| `frontend/public/robots.txt` | Crawl rules + sitemap reference |
| `frontend/public/sitemap.xml` | Public routes sitemap |
| `frontend/public/fonts/lora-latin-var.woff2` | Self-hosted Lora variable font (37 KB) |
| `frontend/public/images/hero.webp` | 20 KB hero (LCP) image |
| `frontend/public/images/logo-wordmark.webp`, `logo-wordmark-light.webp` | 11 KB logo wordmarks |
| `frontend/public/images/favicon-64.png` | 3 KB favicon |
| `frontend/public/images/18-640.webp`, `18-1280.webp`, `18-1920.webp` | Responsive demo preview |
| `frontend/public/images/data-source-management.webp`, `pipeline-configuration.webp`, `execution-history.webp`, `data-quality-checks.webp`, `incident-management.webp`, `operational-reporting.webp` | Feature images |
| `frontend/public/images/register-sources.webp`, `map-pipelines.webp`, `check-quality.webp`, `resolve-issues.webp` | Step images |
| `frontend/public/images/data-source-management-hub.webp`, `data-pipeline-infrastructure.webp`, `data-quality-monitoring.webp`, `incident-response.webp` | About hub tiles |
| `frontend/public/images/client-1.webp`, `client-2.webp`, `client-3.webp` | Review avatars |

Original JPG/PNG/JPEG assets were not modified or deleted. `frontend/src/sections/DemoVideo.jsx` keeps `/images/18.jpg` only as the `<picture>` fallback for browsers without WebP.

---

## 5. Verification performed

### Lighthouse (final build, fresh profile per run)
- **Mobile (idle machine, verification build):** 4 consecutive runs: Performance **97, 98, 97, 97**; Accessibility **100**; Best Practices **100**; SEO **100** every run. LCP **2.2 s**, TBT **110–130 ms**, CLS **0**, SI **1.5 s**, transfer **235 KiB**.
- **Mobile (final rebuild after the dev-server CSS compatibility fix, same CSS output):** at 34% background CPU load: Performance **96**, A11y **100**, BP **100**, SEO **100** — FCP 1.5 s, LCP 2.2 s, TBT **170 ms**, CLS 0, SI 1.5 s, 235 KiB. At 69–80% load: **95 / 95** with TBT 190–192 ms. Heavy background load (70–100%) produced 89–93 scores in some runs; see the variance caveat above.
- **Desktop:** idle run Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100** (FCP 0.4 s, LCP 0.6 s, TBT 10 ms, CLS 0, SI 0.6 s); final rebuild at 26% load: Performance **93**, others **100** (FCP 0.4 s, LCP 0.7 s, TBT 220 ms, CLS 0).
- **Dev server check:** after the Tailwind hover fix, `GET http://localhost:5173/src/index.css` returns HTTP 200 with the `#115E59` hover utilities compiled, and `GET /src/sections/DemoVideo.jsx` transforms cleanly (the previously cached dev server no longer reports `hover:bg-teal-darker` as missing).
- Final audit details: `errors-in-console` empty, `third-parties` empty on landing, `offline`/`robots-txt`/`structured-data` valid, `aria-prohibited-attr` pass, `color-contrast` pass, `link-name` pass, `heading-order` pass.

### Automated functional / accessibility regression test (Puppeteer, production build)
**59/59 checks passed**, covering:
- Landing H1/title; robots.txt + sitemap.xml served; JSON-LD parses; no Google Fonts requests.
- Every `<img>` has `width`/`height` + `alt`; hero is WebP, loaded, preloaded, not lazy; all below-fold images lazy.
- Cookie banner: shown on first visit, Manage preferences panel opens, Reject non-essential stores `functionality:false` and does not load Chatwoot, clearing storage+cookie and reloading shows banner again, Accept all stores consent.
- All 7 sections render with visible headings; all 28 `Reveal` elements end at opacity 1.
- Features accordion expand/collapse (real mouse click); Demo modal open, slide switch, Escape close; How It Works step modal open, Next, Escape close.
- Pricing monthly/yearly toggle ($19/$49 → $15/$39); both Stripe payment links intact.
- Review star ratings exposed as `role="img"` with label; avatars are WebP with intrinsic sizes 128×160 / 192 / 97.
- Turnstile loads when contact section is approached; contact form blocks submission without CAPTCHA token.
- Newsletter form present; footer CTA strip background is `rgb(15, 118, 110)`; mobile menu open/close; no "Login" entry in desktop nav or mobile menu; "Vex Rely X1" CTA present on desktop and full-width in the mobile menu; 0 unnamed header controls.
- Anchor nav (`#pricing` via mobile menu) lands at the section top with heading visible; no visible first-party links/buttons without an accessible name.
- Direct routes `/about`, `/privacy`, `/terms`, `/cookies`, `/vex-rely-x1`, `/checkout/cancel?…` load lazily with the correct `<title>`, H1 (where applicable), canonical and meta description.
- Client-side navigation `/` → `/about` works; Back restores the landing title.
- No uncaught page errors; no unexpected console errors.

### Post-report change: Login links removed
- Removed both empty "Login" mailto anchors from `Navbar.jsx` (desktop right-hand nav and mobile menu), rebuilt the production bundle, and ran a targeted Puppeteer check on desktop (1366×900) and mobile (390×844): header text is `Home About Features Pricing Contact Vex Rely X1`, mobile menu lists the same links plus the full-width "Vex Rely X1" button, `Login` does not appear anywhere in the DOM, 0 unnamed header controls, 0 page errors. Dev server returns 200 for `/` and `/src/index.css`. The 59-check suite above was executed before this removal; only its Login-specific assertions are superseded by this check.

### Anchor-navigation test (Puppeteer, final build)
All 14 checks passed: clicks on `#about`, `#features`, `#demo`, `#how-it-works`, `#pricing`, `#reviews`, `#contact` (each lands at `top = 80px`, respecting `scroll-margin-top`), mobile-menu clicks (`#pricing`, `#contact`, menu closes), direct deep link `/#pricing`, click + browser Back, router `<Link>` from `/checkout/cancel` to `/#pricing`, skip link moves focus to `<main>`, natural scrolling still triggers reveals with `content-visibility` left optimised.

### Visual check
Screenshots captured for mobile sections, mobile menu, footer, desktop top and full page; header logo, hero, cards, modal, pricing, reviews and footer match the original design (original assets kept; only WebP compression + contrast-tightened teal shades).

---

## 6. Remaining issues / notes

1. **Turnstile on non-production hosts:** the deferred widget still logs `[Turnstile] Challenge error: 110200` once the visitor scrolls to the contact form on `localhost`/`127.0.0.1`. This is Cloudflare's domain-validation error for the configured site key (`VITE_TURNSTILE_SITE_KEY` in `frontend/.env`) on an unlisted host. It no longer affects Lighthouse (the script is not requested during the landing audit), but before shipping the contact form must be verified with the production domain (`datavexra.com`) allowed for that Turnstile widget; otherwise the CAPTCHA will not issue tokens and the contact form will block submission. No workaround was added to the CAPTCHA flow itself.
2. **Render-blocking CSS:** one local stylesheet (~7 KB gzip) is still render-blocking; Lighthouse estimates ~150 ms savings. Inlining critical CSS or deferring non-critical CSS could improve FCP/LCP slightly further.
3. **Unused JS:** ~24 KiB estimated unused JavaScript remains in the main bundle (React, react-router, lucide icons, @formspree/react). Additional code-splitting (e.g. loading the Formspree newsletter hook only when the footer is near the viewport) could trim this, but it is not needed to meet the targets.
4. **Image delivery:** Lighthouse suggests ~69 KiB of further image savings (`18-1280.webp` served at 1280 px for a 362 px-wide mobile slot at DPR 2.625, plus compression hints on logo and hub-tile WebPs) and ~29 KiB responsive-image savings. Total transfer is already 235 KiB; smaller DPR-specific variants are optional future polish. `18-1280.webp` is lazy-loaded but Chrome's mobile lazy-load threshold in the audit still fetches it during the Lighthouse run; the smaller `18-640.webp` exists for narrow/low-DPR viewports.
5. **LCP render delay:** LCP is 2.2 s with ~1.7 s render delay (hero is client-rendered by React; load delay is now 0 ms). Pre-rendering the hero HTML at build time (SSG/prerender) would reduce this further but is an architectural change beyond this optimisation pass.
6. **SPA metadata for non-JS crawlers:** per-route titles/descriptions/canonical are updated client-side by `usePageMeta`. Search engines that execute JavaScript will see them; crawlers/social scrapers that do not execute JS will see the landing-page metadata for every route. Prerendering secondary routes would be required to fully solve this.
7. **`/vex-rely-x1` has no `<h1>`** (pre-existing; the route renders without an H1). Out of scope for the landing page; adding one would improve that page's semantics.
8. **Baseline discrepancy:** the user's reported baseline (46/89/77/92) could not be reproduced locally; the local pre-change build scored 31/93/96/92. Improvements are therefore reported against verified local runs of the same setup as the final measurements.
9. **Original assets retained:** legacy unused JPG/JPEG files in `frontend/public/images/` (e.g. `feature-*.jpg`, several `*.jpeg` files) were left untouched per "keep originals"; they are not referenced by the app and could be removed in a housekeeping pass.
10. **Smooth scrolling:** in-page anchor jumps keep the existing `scroll-behavior: smooth` (long jumps animate ~1–1.5 s). This was already the site's behaviour; the `useHashNavigation` hook only guarantees the final position is correct with `content-visibility` sections.
11. **Performance measurement artefacts:** TBT and Performance on this 2-core machine are sensitive to background CPU load; idle final-build runs scored 96–98 (TBT 170–190 ms), while runs during 70–100% background CPU load scored 89–93 (TBT 250–380 ms) and one 100%-load run scored 68 with "Unattributable" long tasks. Re-measure on a quiet machine for representative results.
12. **Dev-server cache after Tailwind config edits:** the long-running Vite dev server started before `tailwind.config.js` was changed kept the old theme in memory and rejected `@apply hover:bg-teal-darker`. The colour is now applied with an arbitrary-value utility (`hover:bg-[#115E59]`), so the theme is unchanged from the original config and running dev servers compile cleanly without a restart.

---

## 7. Reproduce

```powershell
# Build + serve production build
cd frontend
npm run build
npx vite preview --port 4173 --strictPort --host 127.0.0.1

# Lighthouse (mobile) — from the temp tooling folder with lighthouse 12.8.2 installed
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
node node_modules\lighthouse\cli\index.js http://127.0.0.1:4173/ `
  --output=json --output-path=verify-mobile.json `
  --chrome-flags="--headless=new" --quiet `
  --only-categories=performance,accessibility,best-practices,seo

# Lighthouse (desktop)
node node_modules\lighthouse\cli\index.js http://127.0.0.1:4173/ --preset=desktop `
  --output=json --output-path=verify-desktop.json `
  --chrome-flags="--headless=new" --quiet `
  --only-categories=performance,accessibility,best-practices,seo
```

Lighthouse JSON reports from the verification runs are in `C:\Users\user\AppData\Local\Temp\lh-tools\` (`baseline-mobile.json`, `verify1-mobile.json`, `verify2-mobile.json`, `verify3-mobile.json`, `verify-final-mobile.json`, `verify-final-desktop.json`).
