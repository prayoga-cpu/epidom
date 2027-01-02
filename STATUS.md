# STATUS.md

## 3.63.0 — Recipe scaler and tip split (2027-01-02)

- [x] **8 landing pages** in 2 groups (`recipe-scaler`, `tip-split`) × fr/en/id/th; demand checked with Google suggestions first
- [x] **Legal texts read on 2027-01-02**: Code du travail L3244-1, R3244-1, R3244-2; 29 CFR 531.52, 531.54, 531.55; GOV.UK tips at work and the code of practice (revised 1 January 2027); Permenaker 7/2016 articles 2 to 5, 8, 9, 14, 15
- [x] The "set aside" box exists on the Indonesian page only: the French, British and US rules quoted do not let the employer keep a part
- [x] `printHtml` prints the sheet from a hidden frame; names typed are escaped, never sent
- [ ] **Owner**: request indexing for the new pages

## 3.62.0 — Free tools, their limits and the next step (2027-01-02)

- [x] **8 landing pages** in 2 groups (`menu-engineering`, `break-even`) × fr/en/id/th; demand checked with Google suggestions in each language first
- [x] **`FreeLimits` block** under every tool and template (`content/free-limits.ts`): each line is a feature listed on the pricing page. `opening-rules` has none on purpose: Epidom does not handle permits
- [x] Events: `tool_use`, `tool_limit`, and `cta_click` with the label `landing_<slug>_limits_main|contact`
- [x] The four workbooks recalculated with HyperFormula: 1,956 formulas, 0 problems
- [ ] **Owner**: open one file in Excel itself; request indexing for the new pages

## 3.61.0 — Start-of-2027 articles (2026-12-31)

- [x] **3 blog posts**: `1er-janvier-2027-ce-qui-change-restaurant` (fr), `umk-bali-2027-biaya-karyawan-cafe` (id), `bali-minimum-wage-2027-cafe-restaurant` (en)
- [x] **Sources read on 2026-12-31**: Service Public Entreprendre A19171 (VAT), Insee 8181066 (NAF 2025), GHR summary of law 2026-1238 (meal vouchers), PP 36/2021 articles 36 and 38, BPJS Ketenagakerjaan rates. Bali wages come from press reports of the governor's decree, cross-checked in several outlets
- [ ] **Later**: update the French article when the meal-voucher ceiling decree is published; replace the wage articles in December 2027

## 3.60.1 — IndexNow (2026-12-30)

- [x] `scripts/indexnow.mjs` (`pnpm indexnow <url> …`, or `--all`) with its key file in `public/`. Run by hand after adding landing pages: they carry no `lastmod`, so nothing can detect them automatically
- [ ] **Owner**: verify the site in Bing Webmaster Tools and submit the sitemap there

## 3.60.0 — Buying guides, three templates, file pictures (2026-12-30)

- [x] **8 buying guides**: `best-pos` and `pos-price` × fr/en/id/th, first in the registry so every landing page links to them. New block types `table` and `links`
- [x] **Prices read on official sites on 2026-12-30**: Moka, Majoo, Pawoon, Qasir, Olsera, Kasir Pintar, ESB, Square (AU, FR), Loyverse, SumUp, Zettle, Innovorder, L'Addition, Wongnai POS. Lightspeed and Popina price pages refuse automated reading: no price quoted
- [x] **French pages** do not offer to replace a till: they tell readers to ask every vendor, Epidom included, for the certificate or attestation (see `NF525_SETTLED`)
- [x] **12 template pages** in 3 groups (`opening-rules`, `menu-template`, `price-labels`); 104 pictures from `scripts/make-template-images.py` and `scripts/shoot-template-images.mjs`
- [x] Formulas in all 52 workbooks recalculated with HyperFormula: 0 differences; no column too narrow
- [ ] **Owner**: open one file in Excel itself; request indexing; re-read vendor prices every quarter; fill in `FISCAL_PUBLISHER` so the attestation can be issued

## 3.59.0 — Five more free templates (2026-12-30)

- [x] **20 landing pages** in 5 groups (`allergen-chart`, `staff-roster`, `opening-checklist`, `profit-loss`, `drink-costing`) × fr/en/id/th; demand checked with Google suggestions in each language first
- [x] **Files** from the same `scripts/make-kitchen-templates.py`; 8 more PDFs (allergen chart, checklist), one page each
- [x] **Allergen sources**: EU regulation 1169/2011 annex II and décret 2015-447 (fr); FSANZ, plus celery and mustard for the UK and EU (en); BPOM regulation 31/2018 article 49 (id); Ministry of Public Health notification 367 item 6 (th). Pages say Epidom does not track allergens
- [x] **Related links**: `relatedLandingLinks()` puts the feature behind a tool first, 12 links instead of 10
- [x] 30,076 formulas recalculated with HyperFormula: 0 differences
- [ ] **Owner**: open one file in Excel itself; request indexing; wages, penalty rates and rest rules are deliberately not in the roster file

## 3.58.0 — Free kitchen templates (2026-12-30)

Owners search for « fiche technique cuisine excel », "temperature log sheet pdf", "template hpp excel" and "kitchen cleaning schedule template" (Google suggestions, France, Australia, Indonesia). The site had calculators, but no file to take away.

- [x] **20 landing pages** in 5 groups (`recipe-costing-template`, `temperature-log`, `cleaning-schedule`, `stock-count`, `opening-budget`) × fr/en/id/th, tool `"template"`; the download block is `landing/components/template-download.tsx`
- [x] **Files** in `public/templates/`, built by `scripts/make-kitchen-templates.py` (standard library only) with the preview JSON the pages show; 8 PDFs printed from its `--html` output
- [x] **Proxy**: `/templates/` is excluded from the page matcher, or a visitor without a session would be sent to `/login`
- [x] **Temperatures quoted**: France from annex I of the arrêté of 21 December 2009, Australia from Standard 3.2.2; Indonesia from a health-office checklist; Thailand as an example to check locally. The pages say Epidom is not food-safety software
- [x] 20,704 formulas recalculated with HyperFormula: 0 differences
- [ ] **Owner**: open one file once in Excel itself (not installed on the build machine) and request indexing of the 20 pages

## 3.57.1 — Public SEO URLs on the www host (2026-12-30)

Every path on `https://epidom.fr` answers 308 to `https://www.epidom.fr`, but canonicals, hreflang, the sitemap, `robots.txt`, OG URLs and JSON-LD named the apex, so each page declared a redirect as its real address.

- [x] **One origin**: `SITE_ORIGIN` in `src/lib/seo.ts` is `https://www.epidom.fr`; marketing pages, blog, landing, legal, store pages, sitemap, robots, structured data, `public/sales-pages/*.html` and `llms*.txt` follow it
- [x] **Guard**: `src/lib/__tests__/site-origin.test.ts` fails when a public SEO file names the apex again
- [x] **Left alone on purpose**: visible `epidom.fr/@name` copy and QR codes, auth trusted origins, cookies, e-mails, the desktop app, `app-url.ts`
- [ ] **Owner**: in Search Console, use the domain property (or add `https://www.epidom.fr/`) and submit `https://www.epidom.fr/sitemap.xml`
- [ ] **Owner to confirm**: `/@testaldi` ("aldi coffee") is public and in the sitemap; unpublish it if it is a test store

## 3.57.0 — Lighthouse round 2: fonts, header session, analytics on engagement (2026-12-08)

Follow-up to 3.56.0, from its "levers" list. Each change was measured on a local production build (`npx next build` + `next start`) against main (8079ce32) built the same way, Lighthouse 13.7 mobile, runs alternating between the two builds so machine heat hits both alike (4 runs each per page).

| Page     | Perf median, main → 3.57.0 | LCP median    |
| -------- | -------------------------- | ------------- |
| `/` (fr) | 92 → 94                    | 4.8 s → 2.1 s |
| `/en`    | 92 → 97                    | 2.8 s → 2.1 s |
| `/id`    | 94 → 97                    | 2.8 s → 2.1 s |
| `/th`    | 94 → 97                    | 2.8 s → 2.1 s |

CLS 0 and Accessibility / Best Practices / SEO / Agentic Browsing 100 on both builds, every run. On a cool machine the French home scored 98/98/98/99/98.

- [x] **Fonts** (`m/[locale]/layout.tsx`): Inter without its optical-size axis (the preloaded file 134 KB → ~48 KB) and both typefaces preload `latin` only: `latin-ext` stays declared and loads by unicode-range when a page shows œ etc.; Instrument Serif declares italic only (never set upright). Font bytes before the first paint 374 KB / 9 files → 187 KB / 5. Large headings lose Inter's display cut (slightly wider).
- [x] **Header session without better-auth**: `useSession`/`useUser` moved to `src/lib/session-client.ts` (fetches `/api/session`, no better-auth import); `auth-client.ts` re-exports them, so app imports are unchanged. Marketing code imports `session-client` directly; the header loads `signOut` on demand. The better-auth chunk (~31 KB compressed) is gone from marketing pages; `marketing-dictionaries.test.ts` fails if `auth-client.ts` comes back into the eager marketing graph.
- [x] **GA4 + Meta Pixel on engagement** (`tracking-vendors.ts`): scripts are inserted at the first pointerdown / keydown / touchstart / wheel / page scroll, or `ENGAGEMENT_FALLBACK_MS` (5 s) after `load`, whichever is first; consent is re-checked before insert, stubs queue calls meanwhile (nothing sent before is lost). **Trade-off accepted by the owner (2026-12-08)**: a visitor who leaves within 5 s without touching the page is not counted by GA/Meta; Epidom's own visit log still counts them. Verified in Chromium: no interaction → both scripts at load + 5 s; a tap or a scroll → at once; GA `collect` sent.
- [x] **Less markup before the hero**: JSON-LD (Website, Organization, Product) moved after the page content; the inline logo paths rounded (28.3 → 22.7 KB of the HTML; pixel diff at 22–34 px: 0 pixels changed by more than 25 % alpha; wordmark at 1000 px: 8 of 738k). The hero starts 39.2 KB → 30.9 KB into the HTML.
- [x] **Hero headline CLS fix** (`hero-section.tsx`): `.epidom-dark-page .epi-display { text-wrap: balance }` (globals.css, two classes) re-enabled wrapping and outranked `whitespace-nowrap`, so the h1 wrapped to two lines with some fonts and jumped after the first paint (CLS 0.054–0.078 on `/en` once the font changed). Now `supports-[width:1cqi]:text-nowrap!`. The SSR width estimate was retuned from measurements: title 0.345 em per character (measured 0.317–0.369 in Inter, 0.308–0.359 in the fallback), tagline 0.37 (0.353–0.378 / 0.335–0.371); the old 0.43 painted ~20 % too small before hydration.
- [x] **Evaluated, not done: home sections as server components.** The static candidates (Compliance renders nothing except French + NF525; TrustBar ~6 KB source) would save ~2 KB of JS, offset by the RSC payload they add. The markup reduction above was done instead.
- [x] **Browser check** (Chromium, 360 / 390 / 430 / 1280 px): no horizontal overflow; phone hero unchanged; phone inputs 16 px (desktop newsletter field 14 px, unchanged). Below 640 px nothing was rearranged; the font and the headline fix apply at every width.
- [ ] **Not verified**: PageSpeed on the deployed site; a real iPhone.
- **Next levers (each its own change)**: React Query in the root layout (~36 KB compressed on every marketing page; the offline POS persister depends on its setup), the four date-fns locales in `i18n-provider` (~14 KB compressed).
- **Seen, not caused here**: `/pricing` still calls `/api/subscriptions/status` for logged-out visitors (401 in the console).

## 3.56.0 — Lighthouse 2026-12: home page speed, accessibility, agents (2026-12-08)

Started from PageSpeed on the French home page, mobile: Performance 46, Accessibility 92, Best Practices 100, SEO 100, Agentic Browsing 1/3. Cause of the 46, proven by running Lighthouse with one thing removed at a time: the hero photo (a CSS `grayscale contrast` filter plus an endless zoom/drift animation) under the blurred floating nav made the renderer wait on the GPU on every frame (headless Chrome and PSI use a software GPU). Removing only that scored 93–94.

- [x] **Phase 1, hero (phones only, below 640 px)**: `public/images/hero-phone.jpeg` (640×853, 47 KB, grey baked into the file: recipe in `media.ts`), served through `<picture>` + `getImageProps` with a `media`-scoped `preload()` per variant (`hero-section.tsx`); no CSS filter and no animation on phones (a static `scale(1.1)` keeps the framing); desktop keeps the photo, its zoom and the scroll parallax (`globals.css`, `min-width: 640px`). Carousel photos (`uses-section.tsx`) go through next/image, lazy and sized.
- [x] **Phase 2, accessibility + agents**: marketing `viewport` allows zoom again (`maximumScale: 5`, the app keeps its lock); every marketing input is 16 px on phones (currency select in `plan-billing-toggle.tsx` is now a transparent 16 px select over the small label; the newsletter input. The calculator-tips input got the same fix in the working tree, but that file is another session's uncommitted work and ships with it); POS tour is accordion markup (`aria-expanded`/`aria-controls`/`role=region`, a tablist may only hold tabs); `public/llms.txt` has markdown links (the agentic audit needs at least one `[text](url)`).
- [x] **Phase 3, JavaScript**: the hero search sheet's drag-to-dismiss is a small pointer hook instead of `motion` (`hero-search-modal.tsx`); GA4 and Meta Pixel scripts are inserted after `load` + idle, stubs queue calls meanwhile, consent re-checked before insert (`tracking-vendors.ts`, tests); **marketing dictionary slices**: `src/locales/marketing/{en,fr,id,th}.ts` GENERATED by `pnpm i18n:marketing` (`scripts/marketing-dictionaries.ts`) with the keys the marketing import graph can read (1,223 of 10,018), seeded as partial entries in the new `src/locales/registry.ts`; `MarketingI18nProvider` replaces `SeededI18nProvider` on the marketing layout; the app's render sites use `app-i18n-provider.tsx` (seeds full English). A key a slice lacks logs in dev and loads the full dictionary once. **Found on the build**: the root `src/app/not-found.tsx` is the root layout's not-found boundary, so Next ships its client chunks with EVERY page; its static I18nProvider put the full English dictionary (152 KB compressed) on every marketing page. It now renders `RootNotFound`, a next/dynamic chunk (`root-not-found.tsx` → `root-not-found-screen.tsx`). `src/locales/__tests__/marketing-dictionaries.test.ts` fails when a slice is stale or a full dictionary is among the client files every marketing page loads (the walker treats the root not-found and global-error as entries, and a next/dynamic import in a client module as lazy).
- [x] **Phase 3, server components (evaluated, not done)**: only 6 home sections are static (~24 KB source) and their parent `landing-page-sections.tsx` is a client component; converting needs a server `t` and a new page tree for a few KB. Not worth it while TBT stays low (see results).
- [x] **Phase 4, fonts and CSS (measured, nothing to change)**: the marketing layout preloads only its own two typefaces (Inter, Instrument Serif). Stripping the root layout's Geist Sans (57 KB) and Bebas Neue (9 KB) preloads from the HTML (local proxy, 5 runs × 2 variants) measured no better than baseline, and moving them out of the root would make app pages download Geist twice (next/font puts the preload flag in the file URL) or flash fallback text in the app's dialogs: kept. `experimental.inlineCss` simulated the same way (the three stylesheets inlined): no better, and it would put the 331 KB (50 KB compressed) stylesheet into every document of the app and the till: not adopted. Trust-bar logos are `loading="lazy"` now: as eager `<img>`s React preloaded all 12 from `<head>`, next to the hero photo.
- [x] **Found while measuring: Performance swings between ~55 and ~97 on the same build**. Not the GPU any more (no long "other" task once the hero filter/animation went). It is a race: when the React runtime (async chunks) starts before the HTML parser reaches the hero, React's tasks starve the parser, the hero paints ~300–700 ms later than the header, and Lighthouse's pessimistic LCP graph then counts every script that finished before that paint (≈395 KB compressed JS) → simulated LCP 5 s instead of 2.1 s. Good runs paint header + hero together. Levers, none done here (each is its own change): less JS on marketing pages (better-auth's session check in the header ≈44 KB compressed; 22 chunks ≈395 KB), less markup before the hero (14 KB of inline SVG, 3.7 KB of JSON-LD sit before it), or fewer client components on the home page.
- [x] **Phase 5, verification (local production build, `npx next build` + `next start`, Lighthouse 13.7 mobile, 3 runs per page)**: Accessibility **100**, Best Practices **100**, SEO **100**, Agentic Browsing **100** on `/`, `/en`, `/id`, `/th`, every run (was 92 / 100 / 100 / 1-of-3). Performance median fr 55, en 71, id 72, th 96 (range 48–97): good runs 96–98 (LCP 2.1 s, TBT 130–180 ms, CLS ≤ 0.03), slow runs are the race above. JS per home page 545 → ~395 KB compressed, no full dictionary. Browser (Chromium, 360 / 390 / 430 / 1280 px): no horizontal overflow; phone hero = 640 px grey file, no filter, no animation; desktop keeps the colour photo, zoom and parallax; viewport allows zoom; every phone input 16 px; POS tour opens/closes with `aria-expanded`; French/Thai pages render their language; a marketing 404 renders its text. The marketing site has one (dark) theme, so there was no light mode to check. These numbers came from a working tree that also held another session's uncommitted work; **the commit as pushed (on top of 3.55.0) was re-checked the same way**: tests 643 files / 9,753 pass, `npx next build` passes, French home 3 runs: Accessibility, Best Practices, SEO, Agentic Browsing 100 every run, Performance 71 (cold first run) / 95 / 95; the browser checks above all hold.
- [ ] **Not verified**: PageSpeed on the deployed site (needs a deploy: local Lighthouse on an 8 GB laptop is noisier than PSI); a real iPhone (zoom on focus, pinch zoom).
- **Seen, not caused here**: `/pricing` calls `/api/subscriptions/status` for logged-out visitors and gets a 401 (a console error on that page).
- **Decisions taken by default (say if you want otherwise)**: the phone hero stays grey (baked into the file); desktop keeps the slow zoom; Meta Pixel loads after page load (not on first tap); Inter keeps its optical-size axis.
- **Rule for later**: after changing marketing code or copy, run `pnpm i18n:marketing` (the test says so when it is needed). A new marketing surface must render through `MarketingI18nProvider`, never `app-i18n-provider` (that pulls 10,000 keys of English into the page).

## 3.55.0 — The open items of 3.53.0 / 3.54.0: tables to rows, dialogs, drawer, a dashboard-wide sweep (2026-12-04)

Owner's mobile standard (`~/.claude/MOBILE-UI.md`), « fix everything and finish up what is still open ». Phone only (below `sm`, 640 px); POS / cashier surfaces untouched (`src/features/pos`, `(pos-mode)`, storefront checkout and cart).

- [x] **Phone density, opted into by the Store Dashboard** (`src/components/ui/phone-density.tsx`). `PageShell` wraps the dashboard in `PhoneDensityProvider`; Dialog, AlertDialog, Sheet, Select, Tabs, Switch, Checkbox, Label, Textarea, Input, FormDescription and FormMessage read it and add `max-sm:` classes only: dialog padding 24 → 16, gap 16 → 12, title 18 → 16, footer buttons on one row (wrapping when they do not fit), close button a 32 px box around the same icon (its centre does not move); select / textarea / input 16 px; labels and hints 12 px; tabs ≥ 32 px (list `min-h-10`, trigger `min-h-8`); switches and checkboxes tapped through an invisible `::after` (switch 40 × 34, the Checkbox primitive 34 × 34; the raw `<input type=checkbox>` in the Staff dialog is 16 px inside 32 px rows); an empty form message takes no room. Context, not CSS: React context crosses portals, so a dialog opened from a dashboard page is dense although Radix mounts it under `<body>`, and POS Mode (no provider) renders the same primitives unchanged. A caller's own padding / gap / direction / font size wins (`callerSets`), so `FormDialogLayout`'s `p-0` stays 0. Tests: `src/components/ui/__tests__/phone-density.test.tsx` (no `max-sm:` class without the provider; removing the `max-sm:` classes leaves every class list identical to the plain one).
- [x] **Phone drawer**: page rows 36 → 40 px (`max-sm:min-h-10`, NavItemLink, shared with the rail, which is xl+), category labels and locked hints 11 → 12 px, plan and alert badges 10 → 12 px, store select 12 → 16 px and 36 → 40 px (it only renders in the drawer below sm), zoom readout 14 → 16 px, theme / feedback 4 → 8 px apart, the sheet's close chevron 20 → 36 px box. Measured at 390 (Chromium, demo café): every nav row 40 px / 14 px, sections 12 px / 56 px, store 16 px / 40 px, zoom 16 px / 40 px, search 16 px, nothing under 12 px, `scrollWidth` 390. The drawer at 820 (iPad): metrics JSON and screenshots identical to 3.54.1, light and dark. The top bar's logo link is a 32 px block on a phone (was 22 px); the bell's count 9 → 11 px (bar-label size) on the phone bar only.
- [x] **« Phone Orders » is the storefront editor** (`/storefront`, a dashboard editor, not the till): tabs 2 × 2 on a phone (the scrolling row cut « Analytics »), subtitle 14 px, form sections 24 → 12 px apart, card heading and row titles 16 / 14 px, slug field 16 px, the public link a 32 px target.
- [x] **Schedule**: the toolbar is one row at 390 (short labels « Blocks / Template / Publish », each button named by its full label, which contains the short one: `pages.schedule*Short`, four languages). The Back Office week grid is a list of days on a phone (`ScheduleWeekGrid`, `usePhone` structural swap; POS Mode's read-only roster keeps its grid): per day, each scheduled person with their chips (shift · status as text) and a « + », then « + name » for everyone free; a filtered-out entry stays a dot. Attendance log, Hours & Overtime and Salary are rows (each figure labelled with its column's name) instead of 760 / 820-980 / 860 px tables. The 4 px sideways scroll of the whole page at 390 (the grid's `-mx-4` against the page's 8 px gutter) is gone with the grid. Filters: two columns.
- [x] **Shifts**: report and cash log are rows instead of 720 / 640 px tables; the three totals one row (`grid-cols-3`, figure 16 px); filters two columns.
- [x] **Stock and Finance, every tab and dialog at 390**, light and dark: item details (16 px padding, 16 px title, figures two by two, quick actions two by two, the expiry action left-aligned), adjust stock, history, reset-to-zero confirm, record waste, bulk adjust, CSV import, create order (delivery tab), add expense, waste edit and waste delete (Finance → Waste, with one local waste row added after the demo's re-seed, then removed): padding 16 (FormDialogLayout's own 16 / 12), titles 16 px, labels 12 px, fields ≥ 16 px, no text under 12 px, no target under 32 px, footer buttons on one row, no sideways overflow. Tabs: Stock item / delivery / log clean; of Finance's 16 tabs, Sales patterns, Tax, By shift block and Labour pushed the whole page 8 px sideways at 390 (their table wrappers bled `-mx-4`, 16 px, against the page's 8 px): `-mx-2` on a phone (`ScrollTable` in `finance-insight-tabs.tsx`, the heatmap, the two shift-block tables). Their tables (520-980 px) still scroll sideways inside their own box, the AGENTS.md table pattern; the other twelve tabs had no finding.
- [x] **Staff**: one row per member on a phone (name, role, 32 px icon buttons named « Edit — name » / « Deactivate — name »), badges under it (invite / account badges in the 700 shades on a phone: the 600s were 3.2:1); the security notice clamps to three lines with « Read more / Show less » (`aria-expanded`).
- [x] **Production off state**: the diagram is HTML on a phone (three stages, two arrows, text 12-14 px, 700 shades for contrast); the wide SVG from sm. The card loses its extra 8 px frame on a phone (text 26 → 18 px from the edge).
- [x] **Stock status labels « at 16 px »** were the `sr-only` names beside the status icons (`edit-stock.tsx`, `statusLabel`): 1 × 1 px, not visible, nothing to size.
- [x] **Customers phone rows**: « 12 orders · last visit Dec 3, 2026 », « 1 order », « no visit yet », and « since … » for the date shown when there is no contact (`customers.table.phone*`, en / fr / id / th). The sort select takes its own row on a phone (its 16 px label was cut beside the two buttons).
- [x] **Sweep** (Chromium, production build, demo café, 390 light and dark, 360 and 430): Home, Analytics (KPI badges 10 → 12 px, card titles 18 → 16 px, the repeated « Analytics » heading `sr-only` on a phone, sections 24 → 12 px apart, supplier phone / e-mail 32 px targets on one line), Billing, Settings (card titles 20 → 16 px semibold, name 20 px semibold, « Beta » 10 → 12 px, device buttons 28 → 32 px, the 3 px sideways scroll at 360 fixed with `max-sm:grid-cols-1`), Custom Development, Phone Orders (all four tabs), the menu editor (badges 10 → 12 px), Data (materials, recipes, products, suppliers, promotions, custom products), Stock (item, delivery, log), Production, Alerts, Staff, Schedule, Shifts, Finance, Fiscal, Help (guide labels 11 → 12, tags 10 → 12), the changelog (inline code 11.9 → 12 px), the stores list, onboarding (plan, name, type, draft: toggle 10 → 12, currency select 10 → 16 px, plan labels 10 → 12). Result: no text under 12 px except the bell's count (11 px, bar label), no field under 16 px (one invisible `type=color` overlay excepted), no target under 32 px (Analytics' « View all » are `<a>` around 32 px buttons; one inline link in a sentence on Settings), `scrollWidth` = viewport on every route at 360, 390 and 430. Home's « Try: » chip row scrolls sideways by design.
- [x] **iPad / desktop unchanged**: layout metrics (every element's box, font, colours, padding, gap, radius) of 20 routes at 820 light, 7 at 820 dark, 9 at 1280, base 3.54.1 vs this build: 0 differing elements except (a) dynamic data (an open shift's minute, the demo's session list on Settings: re-measured with equal sessions, 506 / 506 and 530 / 530 elements, 0 differing; the plan loading late on one 1280 capture: re-measured, 0 differing) and (b) the new wrapper elements (Staff's notice `<p>`, Schedule's three label `<span>`s): 0 pixels differ on those pages. Home's title at 820 is 24 px / 600, as before 3.53.0 (`text-2xl font-semibold`).
- [x] **The local tsc error in `use-push-notifications.ts`** is not real: a bare `tsc` resolves to a global TypeScript 5.6.3 (`~/.npm-global/bin/tsc`), where `Uint8Array` is not generic (TS2315, generic typed arrays arrived in 5.7); the repo's 5.9.3 (`pnpm type-check`) accepts it. A fresh worktree also shows 15 image-import errors until `next-env.d.ts` exists: CI runs `pnpm next typegen` first, so run it once locally.
- [x] **Review round 1 (browser and code review of the first commit), repaired in the same release:**
  - Customers phone rows: the contact is its own line and wraps (`break-words`), the counts are the line below. Before, the counts line was `shrink-0` and cut the contact (« adam.henry… », French « +33 6 12 34 61 43 ·… »).
  - French (and Thai) sideways scrolling: the Schedule log tab list was `w-fit` with `whitespace-nowrap` triggers (487 px in 364): it is a grid below sm and its triggers wrap (`PHONE_WRAPPING_TAB`, `phone-density.tsx`); Stock's `DateRangePicker` button had no `min-w-0` and widened its grid cell (page 388 → 427 in fr), now `max-sm:min-w-0` + a truncating label; Stock's Item / Delivery tabs wrap (« Commandes fournisseurs » was cut to « mmandes fournisse »); the Phone Orders menu rows let their text block shrink and their badges wrap. Re-measured at 360 / 390 / 430 in en, fr, id and th.
  - Finance filters: the long-valued selects (till session, category, department, payment method: 218 px in French at 16 px against a 132 px value area) take the full row below sm; `grid-flow-dense` lets the short ones fill the gaps.
  - Dialog primitives: `DialogHeader` takes `max-sm:pr-8` inside the dashboard (a caller's own `p-` / `px-` / `pr-` wins; `pb-2` does not count), so a long title never runs under the 32 px close box; the footers wrap in reverse (`max-sm:flex-wrap-reverse`) so full-width buttons keep the primary action on top, as `flex-col-reverse` did; `FormMessage` keeps its line once the form is submitted or validates live (an error that appears or clears no longer moves the next field), and still takes no room before that.
  - Checkbox hit area 34 × 34 (`after:-inset-2.5`; the 16 px box has a 1 px border, so `-inset-2` gave 30). Staff dialog: the 10 px labels are 12 px below sm, the owner PIN link, the collapsible headers and the checkbox rows are 32 px; « Add supplier » in the materials windows too.
  - Phone Orders: the selected tab is `gold-700` (5.4:1) in light mode at every width, dark left exactly as in 3.54.1 (the base tab's cream, `rgb(251,249,228)`: the first pass had added a `dark:` `gold-400` override that changed it, removed in the repair below). Only the light-mode contrast fix is new, and it is a legibility fix, so it applies above `sm` too; the Store Profile card (and its five siblings) have an 8 px gap under the title on a phone.
  - The Schedule day heading is an `h2` (it was an `h3` under the page `h1`). New tests: `src/__tests__/phone-density-classes.test.ts` (bell count 11 px, logo block, store select, Finance wrappers, stock actions, storefront tabs and contrast, Schedule tabs and heading, date picker), four cases in `phone-density.test.tsx`, one in `customers-phone-rows.test.tsx`.
- [x] **Last repair before shipping (review round 2), same release:**
  - Shifts totals: the net (the figure that gets long: « IDR 112,346,487 ») has a row of its own on a phone (`max-sm:col-span-3`, still 16 px) and the figures `break-words` instead of `truncate`, so an 8-digit IDR amount or a negative 7-digit one is never cut to a smaller-looking number (a first attempt at 14 px in the third of the row wrapped mid-number, « IDR 112,346,4 / 87 »).
  - Settings, activity-log tabs: the two buttons are `flex-wrap`, so « Perubahan pada akun Anda » (208 px, `whitespace-nowrap`) no longer widens the scroller at 360 (id, fr, th re-swept).
  - Phone Orders tabs: **dark mode restored exactly** (no `dark:` override: the base tab's cream wins, as in 3.54.1); the light-mode `gold-700` stays, and only that contrast fix applies at every width.
  - Customers loading: the skeleton is placeholder rows on a phone (not the 720 px table), and every table frame bleeds `-mx-2` (the page gutter is 8 px), so the page no longer scrolls sideways while the rows load.
  - Staff « Read more » shows only when the notice is really clamped (`scrollHeight > clientHeight`, measured in a layout effect, re-measured by a `ResizeObserver` and when the fonts arrive).
  - `DateRangePicker` wraps its label onto two lines below `sm` instead of cutting the end date.
  - `DialogHeader`: a centred header takes `max-sm:px-8` (symmetric: its text sits on the dialog's centre line), a left-aligned one (`text-left`) keeps `max-sm:pr-8`; both clear the 32 px close box.
  - French « 0 commande »: `customers.table.phoneOrdersNone` (en « 0 orders », fr « 0 commande », id « 0 pesanan », th « 0 ออเดอร์ »), used at exactly 0; `phoneOrdersOne` at exactly 1.
  - Records: the 32 × 32 / 34 × 34, « page's 12 px » and « every checkbox is 34 px » slips corrected; AGENTS.md's table pattern is now `-mx-2 overflow-x-auto sm:mx-0` with the reason.
- [ ] **Found, not changed**:
  - Card padding stays 8 px on a phone (`Card` `p-2`), a deliberate deviation from the standard's 12 px, re-examined in review: the standard's own numbers cannot both hold here. Card text sits 18 px from the screen edge today (main panel border 1 + page gutter 8 + card border 1 + 8); with 12 px it would be 22 px, over the 20 px cap, and the 8 px gutter is already the standard's floor (« page gutter 8–12 »). Reaching both would mean a 6 px gutter or 10 px cards (a 20 px inset, 2 px off the 12 px rule) across every dashboard page, a change that moves each card's text width; kept for the owner to decide.
  - Customer display (Settings → Customer display) lives in `src/features/pos` (`customer-display-editor.tsx`), out of scope: its sticky save bar's `-mx-4` scrolls the page 8 px sideways at 390, and its title is 24 px on a phone.
  - Schedule shows the week's dates twice on a phone (the text and the date field).
  - Finance → By shift block: the per-block table is 534 px inside its `min-w-[520px]` box, so on a phone it has a 14 px scroller inside the sideways one.
  - Analytics' « View all », « Schedule » and « Manage » are `<a>` around a 32 px `<button>` (nested interactive elements; the tap target is fine).
- Operator to-do: none (no migration, no env var).

## 3.54.1 — Phone menu: the language switcher was cream on a white card (2026-12-03)

Owner's report (2026-12-03, a phone screenshot of www.epidom.fr in light mode, the dashboard's menu drawer): « the darkmode toggle is invisible on mobile ». The circled control is the **language switcher** under « Language »; the moon (the theme toggle) beside the bug icon was visible.

- [x] **Root cause, confirmed in Chromium**: `sidebar.tsx` rendered `<LangSwitcher className="w-full" />` with the default `tone="dark"` (cream `rgba(251,249,228,0.65)`, made for the navy bars) on the drawer's `bg-card`, which is `#ffffff` in light mode: globe, « EN » and chevron measured **1.04:1**. Introduced by `d7d9f3b7` (2026-05-22, « full dark-navy marketing site redesign »), which restyled LangSwitcher cream-on-navy without touching the drawer (before it, LangSwitcher used `bg-background text-foreground`). Not 3.53.0 or 3.54.0: neither touched `sidebar.tsx`, `lang-switcher.tsx`, `theme-toggle.tsx` or `feedback-button.tsx`. v2.8.0 added the ThemeToggle beside it with `tone="surface"`, and 3.44.0 gave LangSwitcher a `surface` tone for the wizard, but the drawer kept the default.
- [x] **Fix**: the drawer's LangSwitcher takes `tone="surface"`; FeedbackButton gets the same `tone` prop as ThemeToggle (it was made legible by a `--epi-cream-50` override wrapper, now gone). On a phone it is 40 px and muted like the toggle beside it; the drawer also opens on an iPad (640–1023 px, only its store, language and account blocks are `sm:hidden`), so those classes are `max-sm:` and from sm it keeps 3.54.0's 36 px button in `text-foreground` (measured 36×36, `rgb(6,15,27)` light / `rgb(251,249,228)` dark at 640 and 820; the drawer footer differs from 3.54.0's only in the version text).
- [x] **Audit of every cream-toned control against the surface it sits on** (Chromium 143, computed colours composited up the ancestor chain, WCAG ratios: text ≥ 4.5, icons ≥ 3; 390 / 820 / 1280, light and dark, every language menu opened). Fixed, before → after:
  - Phone drawer, light: language button (globe, « EN », chevron) 1.04 → 5.74:1; « Log Out of Owner Account » (and « Admin Panel », same tone) `text-red-500` 3.81 → `text-red-600` 4.77:1 (dark keeps red-500, 4.76:1). Dark: « Beta » badge 2.66 → `dark:text-violet-300` 8.44:1; the language button reads 5.82:1, like the moon and the bug beside it (it was 7.26:1 in its cream tone, which only worked in dark mode).
  - Every cream-toned language menu (phone/tablet top bar, desktop Home strip, pages panel and More popover, website header and phone menu, store list): the unselected names were `rgba(251,249,228,0.32)`, 2.76 → 0.55, 5.93:1.
  - Store list, light mode: the bar was `rgba(6,15,27,0.42)` glass over the cream page, i.e. grey: logo, moon and menu icon 2.8:1, « EN » 1.96:1, « My Stores » 2.53:1. `SiteHeader` marks app pages `data-app`, and `:root:not(.dark) .epi-floating-nav[data-app]` makes the bar solid `--epi-navy-850` with cream text: 17.07 / 7.26 / 13.93:1 (measured at 390, 820, 1280). The profile page renders the same `variant="authenticated"` header; it was not measured on its own (the store-less check account is sent from /profile to /stores). Dark mode and the website (never `data-app`) unchanged.
  - Website phone menu: « Menu » (opacity 0.4) 3.64 → 0.6, 5.04:1; the section headings under Resources (`/40`) 3.65 → `/60`, 6.66:1.
  - Surface-tone language menu (drawer, setup wizard), light: the tick was `--epi-gold-600` on the active row, 2.64:1 → `color-mix(in srgb, var(--epi-gold-600) 60%, var(--foreground))`, 5.72:1 (7.23:1 in dark).
  - No horizontal overflow with the drawer and its language menu open: `scrollWidth` = 360 / 390 / 430 in both themes; the menu sits inside the 280 px drawer.
- [x] **Theme toggle** (what the owner named): light:moon → dark:sun → light:moon, clicked in Chromium in all 12 places it appears: phone drawer (390, 820), desktop Home strip and More popover, panel open and minimized (1280), store-list phone menu (390, 820) and header (1280), admin nav (390, 1280), setup wizard (390, 1280). Its icon is ≥ 5.41:1 everywhere after the fix (the store-list header's was 2.8:1 in light mode). POS Mode's own dark-mode switch (More menu, 390 and 820) also cycles, and its preferences card passes as it is (text ≥ 4.67:1, icons ≥ 3.51:1): not changed.
- [x] **Guard**: `src/__tests__/components/control-tones.test.tsx` reads every `<LangSwitcher>` / `<ThemeToggle>` / `<FeedbackButton>`: one without `tone="surface"` must be in a file listed as a navy surface (`desktop-sidebar.tsx`, `topbar.tsx`, `site-header.tsx`, each with its reason), and a stale entry fails too; it also pins the tones' own colours and the light-mode app-bar CSS rule. `sidebar.test.tsx` checks the drawer passes `surface` to all three; `site-header.test.tsx` checks `data-app`. Restoring the old drawer line fails 3 tests. Every colour, size and behaviour fixed in this release has a test that fails on its revert (the names at 0.55, the tick, red-600 / emerald-700 / amber-700, the badges, `/60` and 0.6 in the website menu, the iPad bug button, the focus ring, the 12 px sizes, the Changelog row, `urlDriven`, the demo's 204): reverting them all at once failed 17 tests, and the storefront overlay fails its test on either revert (the prop or its classes).
- [x] **Review round** (browser and code review of `ff72b4e4`; checked on a production build in Chromium at 360–1280, light and dark, demo café, local database):
  - **Phone drawer, every account row** (an admin, partner account): « Revenue Report » `text-emerald-600` 3.65 → `text-emerald-700` 5.36:1, « Partner Portal » `text-amber-600` (3.2 by the palette) → `text-amber-700` 5.03:1, dark mode kept (9.35 / 10.53). « Staff » badge, at every width (it is the same badge in the avatar dropdown): amber-600 on its tint 2.85 → amber-800 6.32:1, dark 4.47 → amber-400 8.30:1. The drawer footer's lowest text is now 4.77 (light) / 4.76 (dark) for every account kind. `nav-user-drawer.test.tsx` pins each row.
  - **Avatar dropdown (iPad top bar, desktop rail), light mode**: « Log Out of Owner Account » and « Admin Panel » `text-red-400` 2.89 → `text-red-600` 4.77:1, « Revenue Report » `text-emerald-400` 1.94 → `text-emerald-700` 5.36:1, « Partner Portal » `text-amber-400` → `text-amber-700` 5.03:1 (focused: red-700), « Staff » 6.32:1; dark keeps the 400s (6.28 / 9.35 / 10.53, « Staff » 8.30). Same on 3.54.0, so not a regression of this release, but the same rows the drawer fix corrected. Measured in Chromium on the final build with the demo account made admin in the scratch database (then reset), at 640, 820 and 1280, both themes; the Partner row and the Staff badge as class probes inside the open menu. `nav-user-drawer.test.tsx` fails on a light-mode 400 shade anywhere in `nav-user.tsx`.
  - **Phone sizes in the drawer** (`max-sm:`, iPad unchanged): « Beta » / « Staff » 9 → 12 px, the zoom hint 11 → 12 px (drawer only: `label="none"`; POS Mode's card keeps 11), the language menu's codes 11 → 12 px, the Changelog row 16 → 40 px tall like Help. No text under 12 px left in the drawer footer or its language menu.
  - **Keyboard focus on the language button**: it set `outline: none` with nothing in its place, so « EN » showed no focus. On a phone the trigger now draws the drawer buttons' ring (`ring-[3px] ring-ring/50`; gold on the navy menus) and each option an inset ring; from sm the switcher is unchanged.
  - **Store list and profile: choosing EN, ID or TH went to a 404** (`/en/stores`): the header's LangSwitcher was `urlDriven` on app pages too. It is URL-driven on the website only now (`variant === "landing"`); on /stores the four languages stay on /stores and switch the page (« Toko Anda », « Vos boutiques », « Your Stores », « ร้านของคุณ »), header at 1280 and phone menu at 390.
  - **The desktop demo signed itself out.** `leavesDemo` spared prefetches by reading `next-router-prefetch`, but Next 16.2.9 deletes the flight headers and `_rsc` before the proxy runs (`next/dist/server/web/adapter.js`, `FLIGHT_HEADERS`), so the Home rail's prefetches of `/pricing?upgrade=true&required=OPERATIONS` and `/pricing?trial=true` each expired the session: the next page was /login. `demoExit` now ends the demo only on a page load (`Sec-Fetch-Mode: navigate`, or no fetch metadata from an old browser); a fetch from the page (`Sec-Fetch-Dest: empty`: a prefetch or a client-side navigation) gets an empty `204 no-store`, which the router drops (prefetch) or turns into a full page load (click), which then ends the demo; an image or font is left alone. Chromium, no request blocked: the two prefetches answer 204, the session survives Home → Help at 1280 and 390, and « Back to Stores » still ends it (signed out, /login) on both.
  - **The storefront's own light/dark switch** (the profile page's cover): its pills are `bg-muted/60`, so over the photo the moon was 2.00:1 on a dark photo (light mode), the sun 2.53:1 on a bright one (dark mode), 2.97:1 over the demo café's gradient. `StorefrontControls overlay` makes them solid `bg-card` on a phone: 5.74 / 5.75:1 over every backdrop tried. The other storefront pages (headers) and every width from sm are unchanged (820: 0 pixels differ).
- [x] **Changes above sm, on purpose** (everything else from sm is pixel-identical to 3.54.0): the cream language menu's other names 0.32 → 0.55 (iPad top bar, desktop rail, website header, website and app phone menu below lg); the surface-tone tick (setup wizard at every width); the store list and profile bar solid navy in light mode at every width (its menu icon turns cream below lg); `dark:text-violet-300` on « Beta » and the account rows' light-mode colours (and « Staff ») in the avatar dropdown; the website phone menu's « Menu » and headings (below lg, so 640–1023 too). All fix measured failures (1.94–3.65:1). Behaviour, not looks: the store list's language choice (every width) and the demo's exit (proxy).
- [ ] **Found, not changed**:
  - The language button draws its focus ring below sm only: keyboard users on an iPad or desktop still see none on the top bar, rail and website switchers (they never did).
  - The drawer's bug button and Changelog row are 36 px and 16 px on an iPad (under the 40 px target of AGENTS.md); kept so the iPad drawer stays as it was.
  - Storefront: the selected language (« EN ») is white on the store's own theme colour, 2.64:1 for the demo café's gold; it depends on each store's colour. The language codes are 11 px and the switch 32 px there; the cover's controls are still see-through from sm (2.0:1 over a dark photo).
  - `proxy.ts` also skips its resume-redirect for prefetches with `next-router-prefetch`, which never arrives (same cause as the demo): a signed-in prefetch of a marketing URL can be answered with the redirect.
  - Notification count badge: white on `red-500`, 3.81:1. Locked « Upgrade to POS » rail items: dimmed on purpose, 1.95–2.92:1. Admin nav: the active tab in red on pink 2.21:1, its chevrons 2.46 (light) / 2.84:1 (dark).
  - Outline borders on the drawer's store, language and install buttons: 1.27:1 (light) / 1.22:1 (dark). That is the app-wide `--border` token on every outline button and input; the buttons are named by their text and icons.
  - « Beta » / « Staff » are still `text-[9px]` in the avatar dropdown (sm and up).
- Operator to-do: none (no migration, no env var).

## 3.54.0 — List density below sm: Customers rows, Finance/Stock filters, Alerts, Staff (2026-12-03)

Follow-up to 3.53.0 (owner approved). Phone only; every change is a phone class beside an `sm:` class, or `max-sm:`.

- [x] **Customers**: below `sm` one compact row per customer (`usePhone`, `src/hooks/use-phone.ts`), the 720 px table from `sm`. A structural switch rather than a CSS hide, because rendering both doubles every text node and 22 tests look text up. The three totals are one row (`grid-cols-3`).
- [x] **Primitives**: `StatCard` value `text-xl sm:text-2xl`, label `text-xs sm:text-sm`; `FilterBar` is a 2-column grid on a phone (search and Clear span both).
- [x] **Finance**: filters two columns, labels `text-xs`, triggers `w-full sm:w-44`; KPI tiles two columns, value `text-lg sm:text-2xl`. Scroll height of the page at 390 px: 1992 to 1448 px.
- [x] **Stock** (`edit-stock`): Record Waste / Import CSV / Export are one 3-column row on a phone (stacked at `sm` as before).
- [x] **Alerts**: the 580 px table showed only two columns on a phone; each item is two lines below `sm` (name and current stock, bar and minimum).
- [x] **Staff**: usernames were `text-[8px]` (below the 12 px floor), now `text-xs`; the empty « — » is hidden on a phone; tighter spacing. Schedule, My schedule, Published roster, My pay: `p-1` on a phone. Shifts: labels `text-xs`.
- [x] **Production** (off state): the page was wider than a phone and clipped its text (`min-w-0` on the card and the figure).
- [ ] **POS / cashier surfaces untouched on purpose.** Orders live in the POS history (cashier), so they were not changed.
- [ ] Not done: Shifts and Schedule keep their wide tables / week grid (they scroll sideways by design); Staff keeps its two stacked buttons per member; the Stock and Finance detail tabs and dialogs were not reviewed.
- Operator to-do: none.

## 3.53.0 — Phone density (Instagram proportions) + a top bar that hides on scroll (2026-12-03)

Owner's rule of 2026-12-03 (`~/.claude/MOBILE-UI.md`), phone only (below `sm`, 640 px); iPad and desktop are pixel-identical by construction (every change is an unprefixed phone class beside an `sm:` class that restores the old size).

- [x] **Page titles**: every `h1`/`h2` that was `text-2xl`..`text-4xl` is `text-xl font-semibold` on a phone and keeps its old size and weight from `sm` (`PageHeader`, Home, Customers, Staff, Finance, Alerts, Schedule, Shifts, Billing, Fiscal, Stock, Production, the stores list, checkout result, sign-in / sign-up, onboarding). POS and the marketing site are out of scope (own scales). `src/__tests__/phone-density.test.ts` fails on a bare `text-2xl`+ heading, so a new page cannot reintroduce one.
- [x] **Already compliant, left alone**: root font is 16 px (no override), `Card` is `p-2` / `gap-0` on a phone, inputs are 16 px, there is no bottom tab bar (navigation is the top bar + drawer).
- [x] **Top bar auto-hide** (`use-scroll-chrome.ts`, ported from expeditoo-ship): scrolling down past 64 px and 10 px of travel hides the phone top bar and gives its 3.5 rem back to the page; 8 px up shows it. Phones only (`max-width: 639.98px`), never on iPad / desktop / POS. Always shown at the top, on a page scrolling less than 200 px, while a modal locks the body, and after a page change; the hidden bar is `inert`. The transition is `margin-top` on the header (`globals.css`, in `@layer components`: the rules that pin the header with `transition: none !important` live there, and a layered `!important` beats an unlayered one, so ours must share the layer and win on specificity; the same block in `@layer base` was silently dropped by Tailwind), `motion-safe` only. Scroll events during the 380 ms transition are ignored (the resize fires a fake scroll-up). 14 tests, plus a Chromium check at 390 px (light, dark, reduced motion) and 820 px (never hides).
- [ ] **POS / cashier surfaces untouched on purpose** (`features/pos`, `(pos-mode)`): the checkout and cart bars never hide.
- [ ] Not done: sweep of body / meta text sizes (14 / 12 px) inside every list; the dashboard's lists are many different tables and cards and need a per-screen pass. Public storefront order bars are customer checkout controls and were not touched.
- Operator to-do: none (no migration, no env var).

## 3.48.0 — Hosting moved to the Epidom Pro team + Fluid efficiency (2026-11-11)

The Vercel project `epidom` (`prj_9RQNfl3WynvjHEYdVHQOgkXwMZ4a`, same id) was transferred from the founder's Hobby team to the Pro team `team_40PBrj63RhVgsHLIEXvDNYjb` (zero downtime: domains, 62 env records, git link, deploy hook, sin1 region all carried over; verified one by one). The old project there is paused as `epidom-legacy-hobby-oct2026` (backup only; its env is stale: fix it before unpausing).

- Project settings now: Fluid on, region sin1, build machine Standard (fixed), default function timeout 60s, Standard memory.
- Code: `vercel.json` pins `regions: ["sin1"]` (the last move silently reset it to iad1); `/api/inngest` gets `maxDuration = 300` (every Inngest step runs through it, and the 60s default must not cut a backup step); the SSE order stream clears its timers on disconnect (test: `stream-cancel.test.ts`); POS orders poll every 30s as a Pusher safety net (was 10s), supplier orders every 30s (was 10s).
- Not changed on purpose: the tables page polls every 10s (no push event, double-seat risk).

### Operator to-do (3.48.0)

- Remove `founder-8602` from the Pro team (pending invite; only the team owner can).
- Optional: add `VERCEL_API_TOKEN` to the Production env if the admin capacity dashboard should show Vercel data (it was never set).
- Check Spend Management / budget alert in the Pro team's Billing (owner only).
- In 5-7 days: Observability → Functions, sort by Active CPU, and tune from real numbers (usage reset on transfer, so there is no baseline).
- Follow-up: four order writes publish no Pusher event (customer attach, hold, the Xendit webhook, the aggregator-email parser); add `publishStoreEvent(..., ORDER_UPDATED)` there, then the POS safety-net poll can go to 5 min.

## 3.46.0 — Customer display: promo banners, look, thank-you extras, QRIS (built 2026-11-07, **not committed**: the tree also holds another session's 3.44.0–3.45.0 work)

- [x] **Store-wide settings** in `CustomerDisplaySettings` (one row per store, migration `20261106120000_customer_display_settings`); banners are a JSON list on the row (max 20), validated by `customerDisplaySettingsSchema`. The on/off switch stays per device (localStorage), unchanged.
- [x] **API** `GET/PUT /api/stores/{id}/customer-display`: GET for staff with `/pos` (the display polls it every 2 min); PUT owner-only (`requireOwnerOnlyApi`), audited as `store.customer_display.update`, deletes the owner's own uploads the new config dropped (best effort, after the save).
- [x] **Editor** at `/store/{id}/customer-display` (owner-only + POS plan): Banners / Look / Text / After payment tabs, live preview of the real `CustomerDisplayView` (welcome, order, QRIS, thank-you; landscape or upright). Linked from a Settings card and the till menu (owner only). Not in the sidebar nav on purpose (navigation.config.ts was mid-edit in another session).
- [x] **Display**: welcome screen instead of an empty receipt; idle slideshow; banners beside the order; photo/solid/gradient backgrounds; glass/solid panels; font; logo override + size; order side; portrait layout; tax row hidden at 0; thank-you title/message/length, change due, Google review + Instagram QR, guest WiFi; QRIS full size while the checkout has QRIS selected (single method, whole bill only). Container queries (`@2xl`/`@5xl`, `cqh`) so the preview lays out exactly like the screen.
- [x] A settings read that fails (table not migrated yet) shows the defaults; the customer screen never errors over it.
- [x] Tests: schema, banner schedule + look helpers, route (owner gate, validation, defaults, upload cleanup), display states, checkout QRIS prompt and change. tsc clean. Screens checked in headless Chromium at 1280×800, 800×1280 and 390×844 via a temporary page (deleted).
- [ ] **Operator: apply the migration on the dev branch** (`prisma migrate deploy`; the agent can't run it). Until then the display and editor load the defaults and Save fails. Production applies it on deploy.
- [ ] Browser pass on real hardware: an iPad or second monitor as the customer screen, Electron desktop, a live till sale (cash change, QRIS prompt), a save from a phone reaching an open screen within 2 min.
- [ ] Not done: video backgrounds/banners (`/api/upload` is images only), banners linked to cart items (upsell), a sidebar nav entry.
- [ ] Not verified: Safari/WebKit, `next build`.

## 3.44.0–3.45.0 — Store Dashboard navigation, Home, admin in three languages (built 2026-11-06/07, **not committed**, not browser-tested)

- [x] **Home** (`/store/{id}/home`) is the start page: search with Claude MCP, quick actions, recently visited (device-local, `src/lib/recent-visits.ts`), setup progress, welcome tour. A stored `defaultLanding` of `"dashboard"` (the column default) now reads as Home; Settings has a Default landing page picker.
- [x] **Overview → Analytics** at `/analytics`; `/dashboard` redirects (keeps the query). The staff grant key stays `"/dashboard"` (`NavItem.route` holds the path), so no `StaffMember.allowedPages` migration.
- [x] **Storefront → Phone Orders**, **Profile → Settings** (labels and icons only; routes and grant keys unchanged).
- [x] **Desktop sidebar** from `lg` (1024px): category strip + minimizable pages panel (`desktop-sidebar.tsx`), no top bar; on Home a wider strip and the panel forced closed. Phone drawer in `sidebar.tsx`; shared row in `nav-item-link.tsx`.
- [x] **⌘K search** rebuilt on the Home search (`use-search-targets.ts`): recents, actions, pages, Claude MCP; full screen on phones.
- [x] **Admin panel** translated (all pages, `adminPages.*` / `adminDash.*` / `adminNav.*`), language + theme toggles in the admin menu bar.
- [ ] Browser pass: phone (drawer, Home search, full-screen search), iPad landscape (sidebar minimized by default on first visit), desktop (collapse, drag, More popover), admin pages in FR/ID.
- [ ] The `User.defaultLanding` column default is still `"dashboard"` (read as Home). Changing it needs a migration; not required.

## Landing finish (2026-11-11, **not committed**)

- Order: Hero, logos, Uses, Three steps, POS tour, calculator, stories, plans, compliance, FAQ, final CTA.
- Uses section: one card per kind, photos in public/images/uses (CC0/PD, CREDITS.md). Screenshots in public/images/screens retaken from the demo; analytics.png and kds.png captured but not wired.
- Claimed link wired into onboarding (takeClaimedLink); demo user excluded from newsletter audiences.
- Uses card: carousel (3-4 CC0/PD photos per kind, portrait ones shown whole), CTAs = trial + blog guide. 15 guides in posts.industries.{en,fr,id}.ts (slugs in home/lib/industry-guides.ts); blog list has category chips.
- Done: hero search no longer lists the demo café; the demo user is out of newsletters; no revenue/paying-customer query counts it (only /api/admin/capacity counts users/stores, which is accurate).
- Demo menu now has 12 CC0/PD photos (public/images/demo, CREDITS.md); the seed rebuilds itself when they are missing.
- Pos tour has 5 features (f5 = staff schedule, screen back-office-schedule.png, demo seeds roster + attendance via seedRoster). Step cards animate (.spc-\* in globals.css, CountUp in three-spaces-section.tsx).
- Tour f5 also shows pos-clock-in.png (phone, Operational > Clock In / Out selfie step; camera = a CC0 bartender photo injected in Playwright) over the schedule; background tour-staff-selfie.jpg. Storefront screenshots retaken with menu photos. Uses carousel is landscape only now.
- Trusted-by strip: 12 client logos (white SVGs in public/images/clients, black + colour kept in home/assets/clients), marquee from 8 logos (CSS .epi-marquee), count in the label comes from the data; the owner supplied the list and its consent, the client-logos folder was removed after moving.
- Testimonials: two DRAFT stories (Dinda/Abenz, Angelia/Casacosa) in data/case-studies.ts, dev-only until Dinda and Angelia approve the wording; photos go in public/images/people/{dinda,angelia}.jpg; CaseStudy got `logo` + `photo`.
- Open: Safari/phone/`next build` check of the demo window, analytics.png and kds.png not wired.

## Public demo (built 2026-11-07, **not committed**)

Shared, read-only demo café "Your Café" (`epidom.fr/@your-cafe`) behind the home page's "No login, live demo" links (new tab). Code: `src/lib/demo/` (seed, session, constants), `src/app/demo/[target]/route.ts`, guard in `src/proxy.ts`.

- [x] `/demo/phone-orders` -> the public storefront; `/demo/pos` and `/demo/dashboard` start a password-less session on the demo user (token prefix `demo_`, 3 h) and skip the staff PIN picker (`bypassGate`).
- [x] Seeded on first visit and re-dated when the newest order is >10 h old (`ensureDemoCafe`): 12 menu items, 10 materials (2 low), 4 suppliers, 12 customers, 4 staff, 6 tables, 30 days of orders, shifts, OPERATIONS plan, tour dismissed. Currency EUR for every language.
- [x] Read-only: every non-GET from a demo session is 403 (`DEMO_READ_ONLY`), API (cookie-filtered matcher) and server actions; allowlist = sign-out, tracking events, `/api/pusher/auth`. Public orders to `your-cafe` are refused. Excluded from the sitemap. Tests: `proxy-demo-readonly.test.ts`.
- [ ] **Decide before main**: the demo user is a real row in production. It has an ACTIVE OPERATIONS plan (no Stripe), so check it is excluded from revenue/paying-customer counts, the newsletter audiences (its address `demo.your-cafe@epidom.fr` has no mailbox) and the admin users list; and decide whether `@your-cafe` should appear in the hero's store search.
- [ ] **Decide**: a visitor already signed in is sent to their store list instead of the demo (switching would sign them out). A demo subdomain would fix that.
- [ ] Not built: a per-visitor private copy; resetting a prankster's changes is moot (nothing can be written).
- [ ] Not verified: production (cookie domain/`__Secure-` names), Safari, the Finance and Orders pages after first compile.

## Home page review fixes (built 2026-11-07, **not committed**: the tree also holds another session's onboarding/navigation work)

From the 2026-11-06 review (proof first, trial visible, plain words, shorter page).

- [x] Headline: fr "Commande en ligne et caisse, pour cafés", en "Online ordering + POS for cafés" (id kept).
- [x] Hero search is "claim your link": `GET /api/public/storefront-search` now also returns `link: { slug, available }` (wizard's slug rule, any storefront published or not); free -> "Create my store with this link", taken -> try another; matching cafés listed under "Already on Epidom".
- [x] Hero trial button + "No card needed"; the same line under the POS pricing card; a sticky trial bar on phones (`mobile-trial-bar.tsx`, hidden at the hero, the closing CTA and the footer, under the cookie bar).
- [x] Header button "Try free on macOS" / "Essai gratuit sur macOS" / "Coba gratis di macOS".
- [x] Hero facts: the release date only, no version number. Lighter navy veil over the hero photo.
- [x] "One order, three steps" replaces the three-spaces cards AND the hub diagram (deleted, with its strings and `.hub-flow` CSS); "Then ask Claude about your café" replaces "Connect Claude MCP".
- [x] POS tour: 4 features (f1-f4), 40svh per pinned step (was 6 x 55svh). Unused `posModes` crop removed.
- [x] Order: hero -> logos -> 3 steps -> who it's for -> POS tour -> calculator -> stories -> plans -> compliance -> FAQ -> closing CTA.
- [x] Measured (local dev, Chromium): first trial button 371 px down on a French phone (was 9,025), 363 px in English (was 11,906); "no card" shown 2-3 times on load (was 0); desktop page 12,638 px (was 14,836); no console errors.
- [ ] **Dev, blocked on the onboarding rewrite**: read the claimed link in the wizard. One line in `setUpStore` (`onboarding-content.tsx`): `const slugFromPrefill = slugFromInstagram(answers.prefill) ?? takeClaimedLink();` (`home/lib/claimed-link.ts`, localStorage, 2 days, read once; the taken-slug fallback already handles a link taken since).
- [ ] **Operator: retake the 8 product screenshots** on a believable demo café (named, real photos, prices €2.80-€14, orders €4-€38, stock mostly green with 2 amber). Hide the account name, the version badge and the debug icon. Capture the renamed "Overview" / "Store Dashboard". Crop to one moment each. Files: `public/images/screens/*.png`, wired in `shared/content/product-screens.ts`.
- [ ] **Operator: written logo consent** from Holy Cookie, La Fabrique, Laura Todd, Momma Cookies, Pépite, then uncomment them in `home/data/trusted-brands.ts`.
- [ ] **Operator: one real case study** (owner photo, own words, 2 measured numbers); until then the stories section stays hidden in production.
- [ ] **Operator: French identity**: a contact@epidom.fr mailbox (then `src/lib/constants/contact.ts`), the French company and address for the footer, and the legal details that unlock NF525.
- [ ] **Operator: hero photo edit**: the real menu on the phone screen in `public/images/hero.jpeg` (the veil is already lighter).
- [ ] **Decide**: a public "try without an account" demo store (the seed route is admin-only; a public sandbox needs abuse limits and a reset schedule). Not built.
- [ ] **Operator: measure** two weeks before/after: `hero_store_search` (`claim`, `open`), `cta_click` (`hero_trial`, `sticky_trial`, header with platform).
- [ ] Not verified: Safari/WebKit, a real phone, `next build`.

## 3.43.0 — Website revamp, Phone Orders search, Products, Store Dashboard (built 2026-11-06, pushed to `dev` only)

- [x] **Hero**: "Phone Ordering Cashier"; store search (modal on desktop, swipe-down drawer on phones) over `GET /api/public/storefront-search` (published stores, rate-limited 120/min); "Open Link ↗" or "Register your store now".
- [x] **Renames**: Storefront → Phone Orders (website only); Features `/services` → Products `/products` (`RENAMED_MARKETING_PATHS` in `src/proxy.ts`, 308 that keeps the query string, so utm tags survive); Back Office → Store Dashboard and its Dashboard page → Overview (app and site, en/fr/id). No route moved in the app.
- [x] **Home**: "What is Epidom used for?" tabs; POS tour pinned and scroll-driven on desktop (≥1024×780, `.epi-pin-*` in globals.css), tap/autoplay elsewhere, an icon per feature; hub diagram with Claude (no pause control, by request); testimonials carousel (PLACEHOLDER stories in development only, see below); "How we compare" card removed, its link now sits beside the calculator heading.
- [x] **Calculator**: currency switch (EUR/USD/IDR, amounts reset to that currency's examples: no exchange rate) and a "Your current POS" picker. Prices come from the comparison pages only (`home/data/pos-competitors.ts`; `pos-competitors.test.ts` fails if one stops matching). Sunday and Klikit left out (not tills). Innovorder is listed at Starter €79 although its online ordering is on Growth €299 (understates the saving rather than overstates it).
- [x] **Contact**: one "24h online support" button with a green online dot, opening France / Indonesia WhatsApp (shared `WhatsAppSupportMenu`, also used by the hero). fr/id pages now offer both numbers there (own first).
- [x] **Header**: "Start on macOS / Windows / iPhone / iPad / Android / Chromebook / Linux" from the browser (`src/lib/device-platform.ts`); "Start Trial" on the server's HTML and when unknown.
- [x] **Footer**: download row (all four devices open the PWA installer), sunset illustration (kept, the palette's one exception) and tagline "Your dream café, running on autopilot."
- [x] **Look**: Inter + Instrument Serif accents, sentence-case buttons; reveal-on-scroll system (`RevealRoot`, still under reduced motion); palette = navy, gold and one purple-blue gradient (`aurora()` in `landing-ui.tsx`); flags instead of "(France)/(Indonesia)".
- [x] **Fix**: `overflow-x: hidden` on page wrappers turned them into scroll containers, so no `sticky` ever worked on the site (FAQ heading). Now Tailwind's `overflow-x-clip` (Lightning CSS rewrites a hand-written `overflow-x: clip` to `hidden`).
- [x] Verified: local CI sequence (lint, typegen, type-check, full test suite); Chromium passes on the dev server at desktop and phone widths for each change above, no console errors.
- [ ] **Not verified**: `next build` (the Vercel preview build is the first one); Safari/WebKit; a real iPad and Android phone for the "Start on" label; the pinned tour on a real trackpad.
- [ ] **Operator**: real customer stories with permission. Until then the testimonials section shows nothing in production or on the preview (placeholders render only in local development).
- [ ] **Operator**: after the push to `main`, check Search Console picks up `/products` (sitemap updated; `/services` answers 308) and that ads pointing at `/services` keep their utm tags through the redirect.
- [ ] **Decide**: list Innovorder at Growth (€299) in the calculator instead of Starter (€79)?

## 3.42.0 — Claude connector as a sales hook (built 2026-11-04, **not pushed**)

Goal: sell the first POS/Operations plan with the connector. Plan: `~/.claude/plans/give-me-the-best-gleaming-dolphin.md`.

- [x] **Plan split.** `claudeConnector` is now OPERATIONS (connect + read); new `claudeConnectorWrite` is ENTERPRISE. `authorize.ts` refuses write tools on non-Enterprise stores with a plain message; `connectorWriteEnabled` flows through `listConnectorStores`, the consent screen (the "Also allow changes" box only shows if some store has it) and the Profile card.
- [x] **Public page** (landing system, group `claude-connector`): `/en/claude-connector-pos`, `/connecteur-claude-caisse`, `/id/konektor-claude-kasir`. WebPage (`dateModified`), HowTo (from the steps) and SoftwareApplication JSON-LD; `llms.txt` updated, new `llms-full.txt`, named AI crawlers in `robots.ts`.
- [x] **Promo** `ClaudeConnectorPromo` (dashboard, Finance, Billing): dismissal is `dismissedTips` + new `claudeConnector` id in `PAGE_INTRO_IDS` (cross-device, no migration; "Show page tips again" restores it). Hidden for Free, for anyone with a connected app, for new stores' dashboards.
- [x] **Pricing**: Operations `t3f11`, Enterprise `t4f9`, two comparison rows, a strip under the hero.
- [x] **Menu tools from the OTIUM report (2026-11-05)**: composable items (`optionGroups`, `composable`, `fromMenuItemId`) on `create_menu_items`/`update_menu_item`; `get_menu` returns them; `linkedProductId` and `department` on update; `update_menu_items` (bulk, atomic); `manage_category`; `mode: preview|commit` on every menu change; `set_product_options` (stock-linked choices); `list_orders` shows chosen options; dead `upsert_product` reference removed. 38 tools now. Not possible without a product change: min picks > 1, unlimited picks, per-choice sold-out, default choice (documented in `docs/MCP.md`).
- [ ] **Verify live first** (STATUS 3.40.0 "Not verified yet"): sign-in/consent/tool calls from claude.ai, desktop, Claude Code, on an Operations store (read only) and an Enterprise store. The page says Beta; do not advertise it before this.
- [ ] Privacy-policy wording: plan reference updated to "Operations and above" in en/fr/id; the operator's legal review is still open.
- [x] Added 2026-11-05: promo on Stock and Schedule, a Claude strip on `/services`, blog posts in EN/FR/ID, `claude_connect_consent` analytics event on the consent screen, `get_top_options`, keyword rows (below).
- [x] Added 2026-11-05 (2): **undo for menu changes** (`list_menu_changes`, `undo_menu_change`; catalogue `menu.items.change`, `menu.categories.change`, `menu.product_options.change`; `src/lib/audit/menu-undo.ts`; 41 tools), a Claude strip on the home page (below the existing sections, one line), and an in-app **Help guide** "Use Epidom from your own Claude" in EN/FR/ID (linked from the Profile card).
- [ ] Still not done, and why: per-choice sold-out, a default choice, "pick at least two" and unlimited picks (a product change: schema + till + storefront + order checks + a migration you run); live sign-in checks; the privacy-text legal review; Connectors Directory submission; an MCP App for charts; a server-side connect event (the consent screen sends one, and the admin usage page counts connections). Undo covers menu changes only: stock, expenses, supplier orders, rosters, customers have a who/when record but no before-image.
- [ ] Add keywords to the tracker: "Claude POS integration", "ask Claude about sales", "connecteur Claude caisse", "konektor Claude kasir".

## 3.41.0 — POS trial without a card — pushed to main 2026-11-03

**Built:** first POS subscription = 14-day trial created straight in Stripe (no Checkout, no card,
`missing_payment_method: "cancel"`); Billing trial notice + Add a card (portal `payment_method_update`);
`trial_will_end` reminder email (en/fr/id); "no card needed" copy everywhere the trial is offered.
Design: `docs/BILLING.md` → "POS trial (no card)".

**Verified before the push:** Stripe sandbox test clock (no card → canceled at day 15; card added →
active, €13.99 paid; `trial_will_end` fires; portal shortcut opens); the CI sequence (lint, typegen,
type-check, 8734 tests) and `next build`. **Not verified:** a browser pass, the live Stripe account.

**Operator steps (operator reported all done 2026-11-03):**

- [x] Production Stripe env → LIVE keys, webhook secret and the four `NEXT_PUBLIC_STRIPE_PRICE_ID_*`
      (found 2026-11-03: the new Vercel project had been copied from local `.env`, sandbox keys).
      Right before the push the SERVING build (3.40.0) still accepted an event signed with the sandbox
      webhook secret: env changes only reach new deployments. Re-check after this deploy (sign a
      harmless `epidom.key_check` event with the sandbox `whsec_`: 400 = live secret in use).
- [x] Live webhook URL → `https://www.epidom.fr/api/webhooks/stripe` (the apex answers 308; Stripe
      doesn't follow redirects).
- [x] `customer.subscription.trial_will_end` subscribed on that endpoint.
- [ ] Customer portal: keep "Customers can update payment methods" on (Add a card needs it).
- [ ] One real run after deploy: new account → POS trial → Billing shows 14 days + Add a card →
      add a card → the notice says the card is saved.

## 3.40.0 — Claude connector (remote MCP), **Beta** — merged into main 2026-11-03 (built 2026-10-29 on `dev`, branch deleted after the merge)

Design and tool catalog: `docs/MCP.md`.

**Built:**

- [x] OAuth 2.1 provider (`@better-auth/oauth-provider` 1.6.33, better-auth bumped 1.6.11 → 1.6.33):
  - dynamic client registration and PKCE;
  - opaque hashed tokens, refresh rotation;
  - sign-in hop `/oauth/sign-in` and the consent screen `/oauth/consent`;
  - a localhost-port shim for Claude Code.
- [x] Auth `baseURL` = `servingAppUrl()` (www in production) so the issuer and every OAuth endpoint
      are reachable without the apex redirect. Google stays pinned to the apex callback
      (`redirectURI`), the only one registered on the Google OAuth client (probed 2026-10-29: the www
      callback is rejected like a bogus URI).
- [x] `/api/mcp`: Streamable HTTP, stateless.
  - Its own bearer principal; per-call store access, plan, role and page checks.
  - Audit scope, with an `mcp.<tool>` ActivityEvent for each write.
  - `mcp_tool_call` usage rows; rate limits.
- [x] 35 tools (incl. `decide_overtime`) and 5 prompts.
- [x] Profile → Claude card: URL, steps, connected apps, revoke. API: `/api/user/connected-apps`.
      Strings in fr, id and en.
- [x] Route logic moved into services that the routes now also call:
  - top items, store alerts, stock adjust, supplier orders, roster, expenses;
  - the catalog importer, out of the `"use server"` actions file.
- [x] Migration `20261029090000_claude_connector`: additive only, 5 new tables.

- [x] Admin → Claude connector usage page; "Do it in Claude" line on Smart Import's Quick Start; privacy policy paragraph on connected assistants (fr/id/en).
- [x] Client registration: 10/min per IP, and abandoned registrations (7 days, never used) pruned on each new one.

**Later (not in this release):**

- [ ] An MCP App (interactive chart).
- [ ] Connectors Directory submission.

**Verified live on the dev deployment (2026-10-29, `dpl_5gcjbyUgNbU3MCSTiU22oNjiwqNf`):**

- [x] The preview build applied migration `20261029090000_claude_connector` to the Neon
      `development` branch (`ep-restless-wildflower`); production untouched.
- [x] Discovery metadata on `https://dev.epidom.fr` (resource, issuer, registration, PKCE S256);
      `/api/mcp` 401 + `resource_metadata`; bogus token 401.
- [x] Dynamic client registration 200 (public client); authorize → 302 `/oauth/sign-in` with the
      signed query; signed out → `/login?callbackUrl=…`.

**Verified on production after the merge (2026-11-03, `00ae413b`, 3.40.0 live ~5 min after the push):**

- [x] Discovery on www: issuer `https://www.epidom.fr/api/auth`, registration on www, PKCE S256; the protected-resource document for `https://www.epidom.fr/api/mcp` points at that issuer; `/api/mcp` answers 401 without a token.
- [x] The production build applied `20261029090000_claude_connector` to the live database (the Neon dev branch during the incident), after the newer fiscal migration; the 5 connector tables exist.
- [x] Sign-in unchanged after the better-auth 1.6.33 bump: Google redirect still `https://epidom.fr/api/auth/callback/google`, session endpoint 200, a wrong password 401. A real Google and e-mail sign-in by a person is still to do (below).

**Not verified yet (needs a signed-in person on www.epidom.fr):**

- [ ] Sign-in + consent + token, then tool calls, from claude.ai and Claude Code (and an ordinary Google and e-mail sign-in by a person, after the better-auth bump).
- [ ] Consent screen, Profile card, Admin usage page, Data page hint in a browser.

### Operator to-do (3.40.0)

- [x] ~~Cloudflare DNS for dev.epidom.fr and a `dev` deploy hook~~: obsolete. The `dev` branch was merged into main and deleted on 2026-11-03; the connector lives on www.epidom.fr. (The nightly dev-DB reset no longer has a `dev` deployment to redeploy.)
- [ ] Give the pilot stores the Enterprise plan (Admin → Users): the connector is Enterprise-only.
- [ ] Sign in + consent + tool calls from claude.ai, the Claude desktop app and Claude Code against `https://www.epidom.fr/api/mcp`, then tick the two "Not verified yet" items above.
- [ ] Review the privacy-policy wording for data sent to a user's own Claude.
- [ ] Later: MCP App (charts in Claude) and the Connectors Directory submission, then drop the Beta label (Profile → Claude, consent screen, Data page shortcut, Admin usage page).

## 3.39.0 — Fiscal journal: NF525 / anti-fraud VAT law, attestation route (✅ shipped 2026-11-02, f8044b37, CI green — ticket CLOSED on the dev side; the other half is PENDING until the company's legal data is delivered)

**Ticket state:** everything that can be built without the company's legal data is built, tested and live. The half that is left (home page seal, hero fact, FAQ, French "switch fully" path, printable attestation) is finished code waiting on the data: it switches on by itself once `FISCAL_PUBLISHER` is complete. Reopen only for the "Blocked" list below.

Design record and the file to hand the lawyer/accountant: `docs/FISCAL_JOURNAL.md`. Live in this release: the journal itself (every store), the Fiscal journal page, the Terms/Privacy wording. NOT live until the blocked list below is done: the home page seal + hero fact, FAQ q6, the French "switch fully" path, the printable attestation.

- [x] Append-only journal per store (`fiscal_entries`, `fiscal_closures`, `fiscal_archives`, `fiscal_signing_keys`, `fiscal_chain_heads`; migration `20261030090000_fiscal_journal`, new tables only, no foreign keys). Postgres triggers refuse UPDATE/DELETE/TRUNCATE.
- [x] SALE / REFUND / CANCELLATION entries written inside the paying transaction on every path: till checkout + offline replay + finalize, Mark as Paid, cancel, refund, Xendit webhook, aggregator e-mail import. Ed25519 signature (key derived from `BETTER_AUTH_SECRET`, or `FISCAL_SIGNING_KEY`), hash chain, gapless seq, perpetual totals. A guard test fails if a server file marks an order PAID without the journal.
- [x] Each journal write runs in a savepoint: if it fails (tables missing, a bug), the payment still commits and the catch-up records it late. Catch-up covers missing sales, refunds and cancellations; verification counts the gaps. Journal starts 2026-11-02 (`FISCAL_JOURNAL_START`), no backfill.
- [x] Day / month / year closures and signed monthly archives: on the first sale of a new day (after the response), on opening the page, and hourly (Inngest `fiscal-maintenance`).
- [x] Back Office → Reports → **Fiscal journal** (`/store/[id]/fiscal`, any plan, owner + personas with the `/fiscal` grant): totals, "Check the journal" (full re-verification), closures, archive downloads, month export. `scripts/fiscal-verify.ts` checks a downloaded archive offline.
- [x] Printable attestation on the official model BOI-LETTRE-000242 (`/store/[id]/fiscal/attestation`, French businesses), part 1 pre-signed, part 2 for the business. Built, unreachable until `FISCAL_PUBLISHER` is complete.
- [x] Home page (French site): Epidom's own seal (never the NF525 mark) + the four conditions, hero fact "Caisse · Conforme loi anti-fraude TVA", FAQ "Epidom est-il certifié NF525 ?" (fr + en) answering "attested, not certified". Built, hidden until `FISCAL_PUBLISHER` is complete (`NF525_SETTLED = isFiscalAttestationReady()`).
- [x] Order route: a paid order's payment note can no longer be edited beside a status change (the method already couldn't be changed). Xendit retry can no longer flip a REFUNDED order back to PAID.
- [x] Terms §11 and Privacy §6 (fr/en/id): the fiscal journal is kept six years, without customer contact details.
- [x] Tests: 27 fiscal unit tests (chain, idempotency, refund/cancel amounts, tamper detection, failed write rolled back), guard test, compliance section gating, PATCH guard. Against a throwaway local Postgres with all migrations: 8 concurrent sales → seq 1–8 unbroken; triggers refuse UPDATE/DELETE/TRUNCATE; a payment commits with the chain table missing and the catch-up records it; refund catch-up; closures + archive + verification pass; an edit with the trigger disabled is caught; deleting the store keeps the journal.
- [ ] Not browser-tested yet: the Fiscal journal page and archive download (see "Not blocked"); the attestation print and the home page claims are checked in step 4 below.
- [x] The Claude connector (branch `dev`, also numbered 3.39.0) was renumbered 3.40.0 when it was merged into main.

### Blocked: waiting for the company's legal data (after the lawyer)

Do these in order. Nothing on the site claims compliance until step 3 ships.

1. [ ] **Lawyer / accountant sign-off** on `docs/FISCAL_JOURNAL.md` §3 (how each condition is met) and §5 (limits), and on the covered / not-covered lists in `src/lib/fiscal/attestation.ts`. Signing a false attestation is a criminal offence (Code pénal art. 441-1: 3 years, €45,000) for the legal representative who signs.
2. [ ] **Company data** for `FISCAL_PUBLISHER` (`src/lib/fiscal/attestation.ts`), every field required:
   - legal company name (raison sociale) of the publisher;
   - registration number (SIREN/SIRET, or the foreign equivalent for an Indonesian company);
   - registered address;
   - legal representative's full name (NOM Prénom) and title (Gérant, Président, Director…);
   - city for "Fait à";
   - signature image of that representative, saved under `public/legal/` (e.g. `public/legal/publisher-signature.png`).
3. [ ] **Decide offline selling for France**: keep it (offline sales are signed only at sync and listed as "not covered") or switch offline selling off for French businesses (then remove that line from `EXCLUDED_FUNCTIONS`).
4. [ ] **Ship the claims** (dev side, once 1–3 are in): fill `FISCAL_PUBLISHER`, run the full CI (the "switch fully" tests follow `NF525_SETTLED` by themselves), browser-check the attestation print, the home page seal, hero fact and FAQ on fr + en, then push. The badge, FAQ, French "switch fully" path and attestation all go live together.
5. [ ] After it is live: French "logiciel de caisse" titles and the `logiciel-caisse-cafe` / `logiciel-caisse-boulangerie` pages, and the Capterra / GetApp / Appvizer listings (Decisions needed → NF525).
6. [ ] Standing rule: any later change to how sales are recorded, secured, kept or archived is a MAJOR fiscal version: bump `FISCAL_MODULE.major` and re-issue the attestation. **Never** use the NF525 logo or say "certifié NF525": the mark belongs to AFNOR/InfoCert.

### Not blocked (3.39.0)

- [ ] Browser pass: Fiscal journal page (owner and a manager persona), "Check the journal", archive download, month export.
- [ ] Inngest sync in production: the hourly `fiscal-maintenance` job. Closures still happen without it (first sale of a day, page open).
- [ ] Optional: `FISCAL_SIGNING_KEY` (32 random bytes, base64) in Vercel, so the key doesn't change if `BETTER_AUTH_SECRET` is ever rotated. Old records keep verifying either way.

### During the database incident (prod writing to the Neon dev branch)

- The Claude connector's tables (`oauth_client`, `oauth_access_token`, `oauth_refresh_token`, `oauth_consent`, `mcp_tool_call`) also exist only on the live (dev-branch) database since 3.40.0: the live → main copy must include them, after `main` is migrated. Same rule as the fiscal tables: copy only once the migration is on `main`.
- The 3.39.0 production build ran `migrate deploy` against whatever `DIRECT_URL` production uses (the dev branch at the time), so that is where the fiscal tables exist first. Neon `main` gets them from the redeploy after the env switch.
- Any mirror / sync script (live → main): copy `fiscal_*` tables insert-only (`ON CONFLICT DO NOTHING`), never UPDATE or DELETE them (the triggers refuse it and the transaction fails), and only once `main` has the migration. Few rows today (orders ≈ 0).
- Between switching the env to `main` and redeploying, `main` has no fiscal tables: sales still go through (savepoint), the Fiscal journal page errors, and the catch-up journals those sales late once the tables exist.

## 3.38.1 — Newsletter unsubscribe links on www (2026-10-28)

- [x] Unsubscribe and one-click links point at `https://www.epidom.fr` when the app URL is the apex, since Vercel 308-redirects `epidom.fr` → `www.epidom.fr` and a mail app's one-click POST isn't guaranteed to follow it (`appUrl()` in `src/lib/newsletter/unsubscribe-token.ts`). Other hosts (dev, local) unchanged.

## 3.38.0 — Scheduled newsletters with audiences + unsubscribe (shipped 2026-10-28, 5c15d424, CI green)

- [x] `NewsletterCampaign` / `NewsletterDelivery` / `NewsletterUnsubscribe` (migration `20261028090000_newsletter_campaigns`, new tables only).
- [x] Admin → Newsletter: Scheduled (grouped by week) / Drafts / Sent tabs; editor at `/admin/newsletter/new` and `/admin/newsletter/[id]` (Tiptap 3.31.4 + "Pasted HTML" mode, sandboxed preview, test send, day + hour + time zone, edit / move to drafts / duplicate / delete / send now; failed sends resume with Retry).
- [x] Audiences: sign-ups, sales-page leads, free, trial, paid (any mix), language filter. Worked out when it sends (`newsletter-audience.service.ts`): verified, non-deactivated accounts; staff logins without their own business are left out; one email per address; unsubscribes skipped. Paid = paying, overdue (PAST_DUE) or admin-granted; free = free plan, unpaid checkout or canceled.
- [x] Sending: Inngest `dispatch-due-newsletters` (every 5 min) claims due campaigns; `send-newsletter-campaign` snapshots recipients, sends batches of 100 via Resend batch (idempotency key, permissive validation), one run per campaign.
- [x] Unsubscribe link + `List-Unsubscribe` one-click header in every email; public page `/newsletter/unsubscribe` (fr/en/id); signing up again lifts it.
- [x] Removed the old immediate-send path: `POST /api/admin/newsletter/broadcast`, `POST /api/admin/newsletter/sync-users` (it re-subscribed every user, unverified and deactivated ones included, in the Resend audience) and the old view. Earlier sends still show under Sent → "Earlier sends".
- [x] Live on epidom.fr: migration applied by the production build, admin list / editor / audience counts served without errors to a signed-in admin, unsubscribe page and endpoint answer correctly.
- [ ] Not tried end to end yet: a real scheduled send, a test send, and unsubscribing from a received email.

### Operator to-do (3.38.0)

- [ ] **Inngest must be synced in production, or scheduled newsletters never go out.** As of 2026-09-26 no app was registered in Inngest Cloud (all jobs dormant). Sync it (Inngest dashboard → Sync app → `https://epidom.fr/api/inngest`) and check that `dispatch-due-newsletters` appears. Until then, the Newsletter page flags newsletters past their time as **Overdue**, and "Send now" still works.
- [ ] **Resend quota:** check the Resend plan's daily and monthly limits cover the biggest audience (the editor shows the count). Newsletters share the quota with sign-up and receipt emails. A send that hits the limit stops as Failed and resumes with "Retry the rest".
- [ ] Optional `NEWSLETTER_FROM` (e.g. `Epidom <news@your-verified-domain>`): sender for newsletters only; falls back to `EMAIL_FROM`. It must be on a domain verified in Resend.
- [ ] Give Aaron the page: Admin → Users → Aaron → Access → tick **Newsletter**.
- [x] ~~Dev branch: run `prisma migrate deploy`~~: applied in production by the build; the dev branch gets it at its nightly reset from production.

## 3.37.1 — "Congratulations on choosing Epidom" after sign-up and payment (2026-10-24)

- [x] Sign-up: `WelcomeNotice` on the setup wizard for a brand-new account (no business yet) landing from `?verified=1` without `error`, or `?signup=google` (`useOnboardingLanding` → `welcome`). Dismissible; hidden once the owner leaves the first step shown and on the launch screen. The flags are stripped from the URL, so a reload doesn't show it again.
- [x] Payment: gold congratulations card on `/checkout/success` (paid and trial); the Billing page's `?success=true` alert (custom-price checkout) gets the same title.
- [ ] Not browser-tested yet (phone + desktop, light + dark).

## 3.37.0 — Hold / Resume hold with the Active Queue off, POS & Orders access (shipped 2026-10-24)

- [x] Active Queue off → Save Bill becomes Hold: `usePosCart.holdSale` parks the cart on the device (`heldSales[storeId]`, max `MAX_HELD_SALES` = 20), no server call, works offline. The server still refuses `/pos/orders/hold` in this mode (unchanged).
- [x] Cart header: "Resume hold" replaces the Order Queue link while the store has held sales on this device (any queue mode); one hold resumes on tap, several open a newest-first list (`PosResumeHoldButton`). Resuming over a non-empty cart holds that cart in its place (`resumeHeldSale` → `swapped`). Without holds the link reads "Order Log" when the queue is off.
- [x] Orders page, queue off: opens on the Log, POS / Online ordering tabs disabled (saved tab untouched). PosOrderQueue's own "Active Queue is off" placeholder was unreachable after this and was removed with its strings.
- [x] Staff Page Access: "POS & Orders" row grants `/pos` + `/pos/orders` together (`ACCESS_BUNDLES` in page-access-checklist.tsx). Enforcement is still per page; a row with only one of the two shows half-ticked.
- [ ] Not browser-tested on iPad yet (Hold → Resume hold, the held list, swap toast).
- [ ] Open decision: turning the queue off while saved bills (HELD) or unpaid orders are still open hides them from the queue — HELD bills can't be resumed from the Log. Proposed: warn (or block) on switch-off when the queue isn't empty.
- [ ] Known limit: held sales live in one browser only (another till can't see them; clearing site data loses them).

## 3.36.0 — Verification email: link + 6-digit code (shipped 2026-10-24)

- [x] Why: a signup (2026-10-21) could not tap the verify button. Resend showed the email delivered but never clicked; Gmail had filed it as spam, which turns links off. The account got verified by copy-pasting the address.
- [x] One email, two ways in: the link and a 6-digit code (Better Auth `emailOTP`; the code is made by `createVerificationOTP` inside the link email's hook, so the plugin's own mailer never runs). Hashed, 1 hour, 5 wrong tries, only the newest code works, unverified accounts only. Subject leads with the code.
- [x] Code form (`VerifyEmailCodeForm`) on /verify-email-sent and in the login page's "Email not verified" box. Success signs in and lands where the link would.
- [x] Every other emailOTP endpoint answers 404 (`DISABLED_EMAIL_OTP_PATHS` in `src/lib/auth/email-verification-code.ts`); a test reads the plugin's own path list so an upgrade can't open a new one quietly. End-to-end test drives the real `auth.ts` (`src/__tests__/auth/email-verification-code-flow.test.ts`).
- [x] Emails: the fallback address is a real link (verify + reset); signup names are HTML-escaped (`greetingFor`), so a name can't add its own link to an email we send; the staff PIN email is escaped too.
- [ ] Operator decision (deliverability): Resend click tracking is ON for prionation.io (every link goes through a shared tracker domain), and the From domain (prionation.io) doesn't match the brand or the link domain (epidom.fr, which has no SPF/DMARC at all). Options: turn click tracking off (prionation.io is shared with the PRIONATION finance and transport apps), or send from epidom.fr (needs a paid Resend plan or a second Resend account, plus DNS records on epidom.fr).

## 3.35.0 — Build Your Own menu (shipped 2026-10-24)

- [x] `buildYourOwn` switch (default off) on `Product` and `MenuItem` (migration `20261024090000_build_your_own`; items in the importer's "Build Your Own" category are backfilled on). An item is BYO when its own flag or its product's is on (`isBuildYourOwnItem`).
- [x] Data → Products (Add/Edit): switch above the options; on = options edited as numbered steps, each choice can link a raw material + quantity (stock deducted per sale, existing `ProductOption.materialId`). Turning it on moves a counted product to made to order (asks first if stock is counted). Linked materials must belong to the store (checked on save).
- [x] Storefront → Menu: same switch for hand-made items (price-only choices); linked items point to the product. BYO badge in the item list.
- [x] Cashier: BYO chip on tiles; options dialog shows numbered steps, pick limits, a running total; a full BYO step refuses extra picks; a skipped required step is highlighted.
- [x] Storefront (menu drawer + item page): one shared picker (`storefront-option-picker.tsx`) with steps, progress bar, total on the Add button, "From" prices; the `alert()` on a skipped option is gone.
- [x] Security: public orders rebuild options from the menu (`resolveSelectedOptions`, strict: unknown/over-limit/missing-required → 422); the till reprices matched options (lenient, keeps held/offline lines); stock deduction only looks up materials in the order's store; the public menu no longer exposes option material ids/quantities.
- [x] Fixed: a public order with the same item on two lines was refused as "unavailable" (id list wasn't deduped).
- [ ] Not browser-tested yet: try a BYO product end to end (Data → Products, till, storefront, order, then check the material moved in the Movements log).
- [ ] Dev branch: run `prisma migrate deploy` for `20261024090000_build_your_own` (the operator runs it).

## 3.29.0 — Sales page lead capture (shipped 2026-10-20)

✅ `SalesLead` DB model · ✅ `/api/public/sales-pages/leads` route · ✅ `lead-capture.js` (VSL 4-min timer + exit intent) · ✅ All 12 sales-page HTML files updated · ✅ Resend newsletter integration (graceful degradation)

### Operator to-do (3.29.0)

- [ ] **Resend newsletter audience (operator):** create an audience in Resend → copy its ID → set `RESEND_NEWSLETTER_AUDIENCE_ID` in Vercel env vars. Leads will then be auto-added as contacts. Until this is set, leads are saved to `sales_leads` only (no newsletter sync, no breakage).
- [ ] Dev branch: run `prisma migrate deploy` (the `20261019211747_add_sales_leads` migration).

## 3.28.0 — Infra consolidation (shipped 2026-10-19)

✅ Fonnte removed (wa.me flow kept) · ✅ `@ai-sdk/google` removed · ✅ SheetJS CDN tarball · ✅ Session location from Vercel geo headers (migration `20261019145420_add_session_location`) · ✅ CloudflareR2Adapter + storage factory wired · ✅ `isOwnUploadUrl` centralised across 7 callers · ✅ Blob→R2 migration script · ✅ `docs/OPERATIONS.md` secrets inventory · ✅ 6 ops GitHub Actions workflows · ✅ AGENTS.md Operations section

### Operator to-do (3.28.0)

- [ ] **Cloudflare Worker for media.epidom.fr** — create a Worker in the Cloudflare dashboard, bind it to the `epidom` R2 bucket as `EPIDOM_BUCKET`, paste the script from `docs/OPERATIONS.md`, and set the custom domain `media.epidom.fr`. This is the public URL for user-uploaded images.
- [ ] Add `R2_MEDIA_PUBLIC_URL=https://media.epidom.fr` to Vercel env vars (no separate bucket needed — `R2_MEDIA_BUCKET` can be omitted; uploads use the existing `epidom` bucket under the `media/` prefix).
- [ ] Set `STORAGE_PROVIDER=cloudflare-r2` in Vercel env to switch new uploads to R2.
- [ ] Run `npx tsx scripts/migrate-blob-to-r2.ts` (dry-run first, then `--apply`) to migrate existing Blob URLs.
- [ ] Add `CF_DEPLOY_HOOK` GitHub Actions secret (Vercel deploy hook URL for production).
- [ ] Add `DEV_DATABASE_URL` and `DEV_DIRECT_URL` GitHub Actions secrets for `ops-restore-to-dev.yml`.
- [ ] Rotate last-rotated dates in `docs/OPERATIONS.md` when secrets are first added.

---

## Current focus: SEO and website rework — Phases 0–3 shipped (3.12.1–3.17.2); open: Phase 4 (operator), field Web Vitals decision

_(AI agents: this file tracks the SEO/website phases below. Tick a box the moment an item is done and add the version it shipped in; don't re-describe finished work in prose. Anything that needs the operator goes in "Operator to-do". The previous STATUS.md (v3 dashboard revamp, releases 3.3.0–3.12.0, and their open operator to-dos) is archived unchanged at `docs/status-archive/2026-10-14-v3-revamp-and-releases.md`; its open items are listed at the bottom so they stay visible.)_

**Goal:** rank Epidom for POS / caisse / kasir searches in the markets it sells to — France first, Indonesia second, English long tail (`docs/STRATEGY.md` §3).

**Starting point (live audit, 2026-10-14):** the technical base is sound (hreflang, self-canonicals, crawlers exempt from the language redirect, honest JSON-LD). What holds rankings back: no page targets the words buyers type (no title said "logiciel de caisse" or "aplikasi kasir"), thin content (8 blog posts of ~300 words, none since 3 July), no authority (a search for "epidom" returns epidemiology), and France's `caisse` keywords depend on the NF525 decision.

**Expected timing:** long-tail terms 2–4 months after the pages exist, mid-tail 6–12 months, head terms ("logiciel de caisse", "aplikasi kasir", "pos system") 12–24+ months, and only with links.

### Phase overview

| Phase               | Scope                                                                                                   | Status                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 0 — Hygiene         | Remove junk from the index, retarget titles, fix the H1 and structured data, crawler access             | ✅ live in 3.12.1 (b7b36aec, 2026-10-14)                                                                                   |
| 1 — Speed           | Static marketing pages, one language bundle per visitor, image/favicon weight, Core Web Vitals baseline | ✅ bundle + favicon 3.13.0, static pages 3.16.0, share images 3.17.0, lab baseline + font preloads 3.17.1; field data open |
| 2 — Pages that rank | Free tools, vertical pages, feature pages, more comparison pages, blog cadence                          | ✅ 3.14.0 (tools, 32 landing pages, 10 comparisons) + 3.15.0 (blog); ongoing cadence is the operator's                     |
| 3 — Storefront loop | Server-rendered menus, store-language metadata, LocalBusiness detail, "Powered by" link                 | ✅ 3.13.0                                                                                                                  |
| 4 — Authority       | Search Console, Business Profile, Play Store listing, directories, listicles, data PR                   | ⬜ not started                                                                                                             |

---

## Phase 0 — Hygiene — ✅ live in 3.12.1 (pushed b7b36aec, 2026-10-14)

- [x] **Sitemap stops submitting test and empty storefronts** (3.12.1). One rule, `isStorefrontIndexable` in `src/features/storefront/lib/indexing.ts` (not a test/demo name, at least `MIN_INDEXABLE_MENU_ITEMS` = 3 available menu items), drives both the sitemap and `noindex, follow` on `/@slug`, `/@slug/menu` and item pages. Against the dev DB: 24 → 14 storefronts listed; `@testing`, `@testings`, `@demo-cmsbjfr6`, `@sfa` noindexed; also `@lecomptoir-paris` (fewer than 3 available items — see Decisions).
- [x] **Sales pages are `noindex`** (3.12.1). `X-Robots-Tag: noindex, follow` in `next.config.ts` on `/sales-page-N`, `/{en,id}/sales-page-N` and `/sales-pages/*`; the home page has none.
- [x] **Placeholder pages out of the index** (3.12.1). `noindex: true` on careers/press/partners in `page-metadata.ts`; off the sitemap (a test ties the exclusion list to the flag). Sitemap 113 → 94 URLs.
- [x] **Titles and descriptions retargeted** (3.12.1). Home: "Aplikasi Kasir Cafe & Restoran + Menu QR" (id), "Commande en ligne, menu QR et caisse pour cafés" (fr, interim until NF525), "POS & Online Ordering for Cafés and Restaurants" (en); Pricing titles carry the price; Features, Compare (competitor names), delivery-commission (fr now names Uber Eats/Deliveroo, it named the Indonesian apps), blog. Tests: titles ≤ 60, descriptions ≤ 160, no "warung" in French snippets.
- [x] **Home H1 reads once** (3.12.1). The drawn copy is the h1's only text (`aria-label` for screen readers); built page shows `[Caisse en temps réel]`. Features h1 (still sr-only) is "Caisse, écran cuisine et back-office pour cafés et restaurants" / "POS, kitchen display and back office for cafés and restaurants" / "Aplikasi kasir, layar dapur, dan back office untuk kafe dan restoran".
- [x] **Structured data** (3.12.1). `WebSite`/`SoftwareApplication` no longer carry `logo`/`contactPoint`/`sameAs`; descriptions and `inLanguage` follow the page; Free/POS/Operations `Offer`s at the pricing table's monthly price in the page's currency (id: 0 / 229000 / 459000 IDR); `BreadcrumbList` on blog posts, docs guides, competitor and delivery-commission pages.
- [x] **Crawler access** (3.12.1). Google-InspectionTool, GoogleOther, Chrome-Lighthouse, BingPreview, Pinterest exempt from the language redirect; the redirect is `private, no-store` with `Vary: Cookie, Accept-Language, …`; footer links `/`, `/id`, `/en` with plain `<a hreflang>` (language list + cookie helper moved to `src/components/lang/language-options.ts`).
- [x] **One `<main>` per page** (3.12.1): the marketing layout's; 12 page wrappers are `<div>`s.
- [x] Tests + type check pass (3.12.1): full suite ran once (518 files, the one failure fixed and re-run), then the 32 affected files; `tsc --noEmit` 0 errors; `next build` passed; the built app was checked with curl as Googlebot on port 3100 (titles, h1, robots, JSON-LD, headers, redirect, footer links, sitemap). CHANGELOG 3.12.1 · fix.
- [x] **Deployed and checked on epidom.fr** (2026-10-14): `/id` title, `X-Robots-Tag` on `/sales-page-1`, `noindex` on `/@testing` and `/careers`, sitemap 94 URLs, h1 once. Footer language row checked in headless Chromium at 390 px and 1440 px (40 px tall links, no horizontal overflow, no console errors).
- [ ] Google's Rich Results Test on the live JSON-LD (operator: it needs a Google login).

## Phase 1 — Speed

- [x] **Marketing pages are static** (3.16.0). All marketing routes moved to `src/app/(marketing)/m/[locale]/` (`generateStaticParams` for fr/id/en, `dynamicParams = false`); the proxy rewrites every public marketing URL there (`/pricing` → `/m/fr/pricing`, `/id/pricing` → `/m/id/pricing`) and 308s direct `/m/*` visits to the public URL. Pages read the language from `params` (`src/features/marketing/seo/route-locale.ts`); the root layout no longer calls `headers()` (no `lang` on `<html>`: the marketing layout puts `lang` on its wrapper and sets `<html lang>` with an inline script; storefront/app set it from I18nProvider). Home and changelog revalidate hourly. Built output: every `/m/[locale]/…` route ● SSG; served with `x-nextjs-cache: HIT`, TTFB ~7–23 ms locally (was 350–1,500 ms on prod). Unknown blog/docs slugs now 404 (they were soft-404 200s). Checked in Chromium: `<html lang>` per page, soft navigation, header language switch.
- [x] **Only the visitor's language file** (3.13.0). `SeededI18nProvider` (`src/components/lang/seeded-i18n-provider.tsx`, a client module) lazy-loads one `seeded-i18n-{fr,id,en}.tsx`. Measured on a production build: every page loaded both the fr (318 KB) and id (299 KB) chunks; now only its own. Raw JS per page: `/en` 1948 → 1333 KB, `/` 1948 → 1651 KB, `/id` 1948 → 1632 KB. The same `next/dynamic` calls in a server component did NOT split (all chunks stayed in the script tags). Header language switch and hydration checked in headless Chromium (no console errors).
- [x] **Favicon 581 KB → 8 KB** (3.13.0): the old file's own 16/32/48 px images repacked as PNG entries, same artwork.
- [x] **Per-page share images** (3.17.0): `/og/<landing|blog|compare>/<locale>/<slug>` (`src/app/og/[kind]/[locale]/[slug]/route.tsx`, `next/og`, Geist from the `geist` package, prerendered, `dynamicParams = false`); landing, blog and comparison metadata point at their own image (not file-based `opengraph-image`: that would live under the internal `/m/` path the proxy redirects). Home/pricing keep the site-wide `og-image.png`.
- [x] **Core Web Vitals lab baseline** (2026-10-14, on 3.17.0 in production). The PageSpeed API was still over its daily quota, so measured with Playwright Chromium from Bali: 412×823 phone viewport, 150 ms RTT, 1.6 Mbps down, 4× CPU slowdown (Lighthouse's mobile throttling), fresh browser per run, median of 3. Script: `cwv.cjs` in the session scratchpad. No "before" lab numbers exist; before 3.16.0 only TTFB was measured (350–1,500 ms). CLS was 0 on every page.

  | Page                                           | TTFB   | FCP    | LCP      | LCP element     |
  | ---------------------------------------------- | ------ | ------ | -------- | --------------- |
  | `/`                                            | 177 ms | 1.97 s | 3.04 s   | hero image      |
  | `/id`                                          | 129 ms | 1.88 s | 2.50 s   | hero image      |
  | `/en`                                          | 168 ms | 1.98 s | 2.62 s   | hero image      |
  | `/pricing`                                     | 133 ms | 1.74 s | 2.30 s   | h1              |
  | `/id/pricing`                                  | 140 ms | 1.83 s | 2.53 s   | h1              |
  | `/calcul-cout-de-revient`                      | 262 ms | 2.79 s | 3.99 s   | first paragraph |
  | `/blog/reduire-commission-deliveroo-uber-eats` | 333 ms | 3.06 s | 5.62 s\* | first paragraph |
  | `/compare/zelty`                               | 189 ms | 1.96 s | 3.00 s   | first paragraph |

  \*Network variance: a single traced run of the same page gave FCP 1.9 s / LCP 2.7 s. The trace showed the bottleneck: the 42 KB render-blocking stylesheet finished at ~1.76 s because 7 preloaded font files (~238 KB) were downloading alongside it, two of them never used on a marketing page.

- [x] **Fewer font preloads** (3.17.1): GeistMono (57 KB, monospace, never painted first) is no longer preloaded on any page: `src/lib/fonts.ts` declares it with `preload: false` (same file and fallbacks as `geist/font/mono`) for the root, auth, Back Office and POS layouts, and a test fails if anything imports the package's version again; IM Fell's upright face is dropped (its only user, `.epi-script`, is always italic). Not done: Geist Sans (57 KB) is still preloaded on marketing pages, which never render it. It is the app's and storefronts' font, set on `<html>` so that portaled dialogs inherit it, and moving it out of the root layout is a bigger change.

  **After 3.17.1** (same method, 2026-10-14): the home page preloads 5 font files instead of 7, and the blog post's stylesheet finishes at 1.36 s instead of 1.76 s. Medians: `/` FCP 1.68 s / LCP 1.68 s (was 3.04 s), `/id` 1.69 / 1.69, `/en` 1.70 / 1.70, `/pricing` 1.49 / 1.49, `/id/pricing` 1.51 / 1.51, `/calcul-cout-de-revient` 1.57 / 1.57, blog post 1.56 / 1.56, `/compare/zelty` 1.52 / 1.52; CLS 0 everywhere. Part of the gain is network variance between runs (a single traced home run gave LCP 2.0 s, the hero image), but every page is now under Google's 2.5 s "good" LCP line in this lab setup.

- [ ] **Real-user Web Vitals go nowhere.** `src/lib/web-vitals.ts` beacons LCP/CLS/INP/FCP/TTFB from every production page view to `/api/analytics/web-vitals`, whose handler discards them, so each visit costs function calls and yields no field data. Decision needed (see Decisions).

## Phase 2 — Pages that rank — ✅ 3.14.0 + 3.15.0

Landing system (3.14.0): `src/features/marketing/landing/` — `registry.ts` (slug → language + hreflang group, link labels; imported by the proxy, sitemap and footer), `content/<group>.ts` (one `LandingPage` per language, server-only), `render-landing-page.tsx` + `components/landing-page-view.tsx`, a route folder per slug in `src/app/(marketing)/<slug>/page.tsx`. A page exists in ONE language at its own slug; the proxy 308s the slug under any other prefix to it and never redirects it by browser language. hreflang links the group's siblings at their own slugs. Tests: registry ↔ content ↔ route files, titles ≤ 60 / descriptions ≤ 160, ≥ 550 words, banned claims, own-currency prices, French typography (`landing-content.test.ts`), proxy (`proxy-landing-pages.test.ts`), sitemap. Content written from `FACTS.md` (product facts sheet in the session scratchpad: plans, prices, what each plan includes).

Free tools:

- [x] **Recipe cost / HPP calculator** (3.14.0): `/calcul-cout-de-revient`, `/id/kalkulator-hpp`, `/en/recipe-cost-calculator`. New `RecipeCostCalculator` + `lib/recipe-cost.ts` (ingredients by pack price/size/quantity, portions, packaging, target food cost, optional selling price; tested).
- [x] **Delivery-app commission calculator pages** (3.14.0): `/calcul-commission-uber-eats`, `/id/kalkulator-komisi-gofood`, `/en/delivery-app-commission-calculator`, embedding the home `MarginCalculatorSection`.
- [x] **Free QR menu pages** (3.14.0): `/menu-qr-code-gratuit`, `/id/menu-qr-code-gratis`, `/en/free-qr-code-menu` (viewing is free; ordering is POS).

Vertical and feature pages (3.14.0):

- [x] id: aplikasi-kasir-cafe, aplikasi-kasir-restoran, aplikasi-kasir-toko-roti, aplikasi-kasir-offline; en: cafe-pos-system, bakery-pos-system, offline-pos-system.
- [x] Online ordering: fr commande-en-ligne-restaurant, id pesan-online-tanpa-komisi, en commission-free-online-ordering.
- [x] Feature pages in 3 languages: kitchen display (ecran-cuisine-kds / layar-dapur-kds / kitchen-display-system), stock & recipes (gestion-stock-restaurant / aplikasi-stok-bahan-baku / restaurant-inventory-software), staff scheduling (planning-personnel-restaurant / jadwal-shift-karyawan / restaurant-staff-scheduling), offline (caisse-hors-ligne), receipt printers (imprimante-ticket-caisse / printer-struk-kasir / receipt-printer-pos).
- [ ] fr logiciel-caisse-cafe and logiciel-caisse-boulangerie — **after the NF525 decision**.
- [x] Footer "Guides & tools" column with the language's landing pages (3.14.0). `/services` itself is unchanged (it still links nothing to the feature pages).

Comparison pages (3.14.0):

- [x] fr: L'Addition, Lightspeed, Innovorder, Popina, Zettle (Tiller is the existing SumUp POS Pro page). id: Pawoon, Qasir, Olsera, ESB, Kasir Pintar. Drafted by research agents, then a legal pass: competitor facts only from the competitor's own site/help centre (re-fetched 2026-10-14), feature rows without official evidence deleted ("not mentioned" never stands for "doesn't have"). Lightspeed's draft claimed "no offline mode" — false per its help centre; its official pricing page was unreadable (403), so the page compares no price. Popina's pricing page was unreadable too.
- [x] **The 6 existing comparison pages were wrong** about Epidom: they promised free online ordering and "~5 minutes" setup. Corrected (3.14.0) and pinned by `compare-data-claims.test.ts`.
- [x] Individual comparison pages are linked from the `/compare` hub (all 17); the footer links the hub only (17 links would swamp it).

Content:

- [x] **The 8 existing posts rewritten** (3.15.0): 1,000–1,600 words each, free-ordering / "5 minutes" claims removed, `updated` (→ sitemap lastModified + BlogPosting dateModified) and `related` landing links (rendered under the article). Guarded by `blog-content-claims.test.ts`.
- [x] **5 new posts** (3.15.0): fr fiche-technique-recette-modele-cafe-boulangerie, ouvrir-un-cafe-materiel-outils-de-caisse; id cara-menentukan-harga-jual-menu-kafe, modal-buka-kafe-kecil-peralatan-dan-aplikasi; en how-to-price-a-cafe-menu.
- [ ] Blog cadence going forward: 2 posts/month in fr and id (operator/content owner; the brief used for these is in the session scratchpad `phase2/BLOG_BRIEF.md`).

## Phase 3 — Storefront loop — ✅ 3.13.0

- [x] **Store pages in the store's language** (3.13.0). New `src/app/(public)/[slug]/layout.tsx` wraps every store page in `SeededI18nProvider followVisitorPreference`: the server renders the store's language (`resolveStorefrontLocale`: rupiah → id, euro → fr, else an explicit fr/en business language, else en — `Business.locale` defaults to "id", so a Paris café in euros was stored as Indonesian), then the visitor's saved choice / browser language takes over after hydration (`I18nProvider defaultLocale`). `<div lang>` marks the content (`StoreLanguage`). Checked in Chromium: server `lang=id`, an English browser switches to `en`, no hydration errors.
- [x] **The profile page shows dishes** (3.13.0): "On the menu", up to 6 available items with prices, featured first (`pickMenuHighlights`). The menu page was already server-rendered (items + prices in the HTML); `/@slug/menu` is now in the sitemap for indexable stores.
- [x] **Store-language titles and snippets** (3.13.0, `src/features/storefront/lib/storefront-metadata.ts`): "Ellens Bakery — Menu & Pesan Online, {city}" ("online ordering" only when the store accepts orders); the "Welcome to our store!" default is ignored; the menu page's description names real dishes; og:locale follows the store.
- [x] **JSON-LD** (3.13.0): CafeOrCoffeeShop / Bakery / Restaurant / BarOrPub / FastFoodRestaurant from `Business.businessType`, `priceRange` from the menu, `PostalAddress` only when there is a street or city (a country alone is often the onboarding default). No `geo`: the Store model has no coordinates.
- [x] **"Powered by Epidom"** links to `/`, `/id` or `/en` by the language being read (3.13.0).
- [x] **Merchant prompt** (3.13.0): Storefront → Google Reviews has a "Use this page as your menu on Google Maps" card with the `/@slug/menu` link, a copy button and the 3 Business Profile steps.
- [ ] Not done: a store-language default description in the product itself (new storefronts are still created with the English "Welcome to our store!").

## Phase 4 — Authority

- [ ] Search Console (domain property) + Bing Webmaster verified, sitemap submitted (operator).
- [ ] Google Business Profile for Epidom/Prionation (operator).
- [ ] Play Store listing (the Android TWA) titled with "aplikasi kasir cafe" / "caisse café" (operator).
- [ ] Indonesian listicle outreach (Dealls, IDXChannel-type "aplikasi kasir terbaik" pages).
- [ ] Capterra, GetApp, Appvizer listings — after the NF525 decision (they filter on it).
- [ ] Data PR from the commission calculator ("the real cost of delivery apps in 2026").

---

## Keyword tracker

Demand is an estimate (no Keyword Planner/Ahrefs data yet). Fill "Position" from Search Console once it is connected.

| Market | Keyword                                                    | Target page                                                         | Phase           | Position (baseline → now) |
| ------ | ---------------------------------------------------------- | ------------------------------------------------------------------- | --------------- | ------------------------- |
| fr     | calcul coût de revient recette                             | margin calculator                                                   | 2               | –                         |
| fr     | commission Uber Eats restaurant                            | commission calculator                                               | 2               | –                         |
| fr     | menu QR code gratuit restaurant                            | QR menu page / blog                                                 | 2               | –                         |
| fr     | commande en ligne sans commission                          | /commande-en-ligne-restaurant                                       | 2               | –                         |
| fr     | alternative Zelty / SumUp / Sunday                         | /compare/\*                                                         | 0 ✔ live       | –                         |
| fr     | logiciel caisse café                                       | /logiciel-caisse-cafe                                               | 2 (after NF525) | –                         |
| fr     | logiciel caisse boulangerie                                | /logiciel-caisse-boulangerie                                        | 2 (after NF525) | –                         |
| fr     | logiciel de caisse                                         | home                                                                | 12+ months      | –                         |
| fr     | connecteur Claude caisse / interroger Claude sur ma caisse | /connecteur-claude-caisse, /blog/interroger-claude-sur-votre-caisse | 3.42            | –                         |
| id     | konektor Claude kasir / tanya Claude soal kasir            | /id/konektor-claude-kasir, /id/blog/tanya-claude-soal-kasir-anda    | 3.42            | –                         |
| en     | Claude POS integration / ask Claude about my sales         | /en/claude-connector-pos, /en/blog/ask-claude-about-your-cafe       | 3.42            | –                         |
| id     | kalkulator HPP menu                                        | margin calculator                                                   | 2               | –                         |
| id     | komisi GoFood GrabFood                                     | commission calculator                                               | 2               | –                         |
| id     | aplikasi kasir offline                                     | /id/aplikasi-kasir-offline                                          | 2               | –                         |
| id     | alternatif Moka / Majoo                                    | /id/compare/\*                                                      | 0 ✔ live       | –                         |
| id     | aplikasi kasir cafe                                        | home title + /id/aplikasi-kasir-cafe                                | 0 + 2           | –                         |
| id     | harga aplikasi kasir cafe                                  | /id/pricing                                                         | 0               | –                         |
| id     | aplikasi kasir                                             | home                                                                | 12+ months      | –                         |
| en     | bakery POS system                                          | /en/bakery-pos                                                      | 2               | –                         |
| en     | POS with recipe costing                                    | feature page                                                        | 2               | –                         |
| en     | commission-free online ordering                            | /en/commission-free-online-ordering                                 | 2               | –                         |

## Decisions needed

- [x] **NF525.** Decided 2026-10-30: the attestation route; shipped in 3.39.0 (f8044b37). **Pending: the company's legal data** (see 3.39.0 → "Blocked" at the top). The 2025 finance law removed the publisher's self-attestation; the **2026 finance law (n° 2026-103, art. 125) restored it**. Still open: publisher details + accountant review. Until the attestation is out: French pages lead with online ordering, QR menu and cost tools, not "logiciel de caisse"; Capterra/Appvizer listings wait.
- [ ] **Features H1 visible or not.** 3.11.0 hid it at your request; Phase 0 keeps it hidden but makes its text name the product. A visible H1 is a slightly stronger signal.
- [ ] **Real-user Web Vitals.** Today they are sent from every page view and discarded (Phase 1). Either send them to Google Analytics as events, only for visitors who accepted analytics (field data for every page; recommended), or remove the reporter and its endpoint (saves the calls; rely on Search Console's Core Web Vitals report once the site has enough Chrome traffic).
- [ ] **Storefront index threshold.** Phase 0 noindexes stores with fewer than 3 available menu items (`MIN_INDEXABLE_MENU_ITEMS`). Lower it if real merchants with tiny menus should stay indexed.

## Operator to-do (SEO)

- [ ] Check `https://epidom.fr/` and `/id/pricing` in Search Console's URL Inspection and Google's Rich Results Test (expect SoftwareApplication with 3 offers, FAQPage, BreadcrumbList on blog/compare pages). 3.12.1 is deployed.
- [ ] Verify `epidom.fr` in Google Search Console (domain property) and Bing Webmaster; submit `https://epidom.fr/sitemap.xml`; after Phase 0 deploys, request removal of the test storefront URLs (`/@testing`, `/@testings`, `/@demo-cmsbjfr6`, `/@sfa`) if they show as indexed.
- [ ] Share a Search Console export (top queries, pages, indexed count) so the keyword tracker gets real numbers.
- [ ] Clean up or unpublish the test storefronts in production (`testing`, `testings`, `demo-cmsbjfr6`, `planb-261-1`): Phase 0 hides them from search, it doesn't delete them.

---

## Outside the SEO phases

### Custom date ranges, clean sales-page URLs, video fill, viewer removed — 3.27.0 (2026-10-19)

- [x] Custom date range ("Custom", the app's calendar `DateRangeField`) after the range tabs on /admin/sales-pages, /admin/pixel and the partner page: `range=custom&from=YYYY-MM-DD&to=YYYY-MM-DD`, whole UTC days, both included (`src/lib/report-range.ts`, `src/components/reports/custom-range-picker.tsx`). Those three are the only range toggles in admin.
- [x] Sales pages never show ".html": the report's "open" links are `/sales-page-N?lang=fr` / `/en|id/sales-page-N`; the proxy honours `?lang=` on an unprefixed sales page (nothing stored) and `lang-switch.js` drops it from the address bar; `/sales-pages/sales-page-N[.en|.id].html` redirect (307) to the public URL (next.config `redirects`).
- [x] Sales-page video fills its box (`object-fit: cover` in vsl.js; full screen shows the whole picture).
- [x] Removed the read-only partner-page viewer (Access dialog section, partner admin card, `/api/admin/partners/[id]/viewers*`, `?partner=` switcher). Admins follow partners on Referrals. Accounts that were viewers (Evan?) lose the partner page: tick "Referrals" in their Access dialog if they should keep following Aaron.
- [ ] **Later release:** drop the unused `partner_viewers` table (`PartnerViewer` model + `User.partnerViews` / `Partner.viewers` relations). Kept one release so the deployment serving during the rollout keeps its schema.

### Partner bank details — 3.26.0 (2026-10-19)

- [x] Partners enter where they're paid on their page (holder, bank, IBAN/account number, BIC/SWIFT), encrypted at rest (`src/lib/crypto/field-encryption.ts`, key from BETTER_AUTH_SECRET, migration `20261022090000_partner_bank_details`); full admins see them with copy buttons and in Record payout; scoped admins see only "provided"; viewers never.
- [x] Decision (operator, 2026-10-19): no Stripe refund events. Payments stay on Epidom's Stripe; a refunded customer's commission is voided by hand during the 30-day hold.
- [x] The partner page's "Back to stores" is hidden for partners without a business (meant for 3.25.0, the page change hadn't landed).
- [x] Dev branch: `migrate status` = up to date (2026-10-19, checked from here; endpoint confirmed as the development branch via the Neon API).
- [ ] Privacy (operator): the privacy policy doesn't mention partners' bank details or that partners see their customers' business names.

### Access in one place, partner invitations, video thumbnail — 3.25.0 (2026-10-19)

- [x] `public/vsl-thumbnail.png` (994 KB) → `public/sales-pages/vsl-thumbnail.webp` (64 KB) + `.jpg` (92 KB); the video box's cover on all 12 sales pages (vsl.js; `<link rel=preload>` in each head; tap anywhere plays; poster while loading).
- [x] Users list: one "Access…" (`src/features/admin/components/user-access-dialog.tsx`): full admin, admin pages, referral partner (opens the partner form next), partner-page views. Yellow "Admin" label for non-master admins; Partner label green.
- [x] New referral partner: user picker (`GET /api/admin/partners/candidates`, section partners) or invite by email (Resend; `Partner.inviteEmail`, migration `20261021090000_partner_invites`; `/partner-invite` public page → sign up/in with `?next=` → auto-accept → `/admin/my-referrals`; resend from the partner page). "Link opens" includes the sales pages; code auto-fills from the name.
- [x] Partner-only accounts: /stores sends them to their partner page (gatekeeper `partner-page`); partner page has Sign out, and no "back to stores" without a business.
- [x] Dev branch: up to date (2026-10-19).
- [ ] Not seen in a real browser while signed in (admin dialogs covered by render tests; the session-minting route is classifier-blocked).

### Sales-page video — 3.24.0 (2026-10-19)

- [x] `videos/VSL.mp4` (R2 bucket `epidom`, 96.85 MB, 5 min 27 s, fast-start) on all 4 sales pages × 3 languages: `public/sales-pages/vsl.js` (loads nothing until play is tapped; page 4 gets an injected gold play button), `GET /api/public/sales-pages/video` → 302 to a 6-hour signed GET link for that one key (`src/lib/storage/sales-video.ts`, `@aws-sdk/s3-request-presigner`). The bucket is NOT public: it also holds the DB backups. Captions "[X minutes…]" → 5 minutes (French + translation tables, EN/ID regenerated).
- [x] Checked locally: a signed link to the object answers 206 with `video/mp4` and range support.
- [ ] Prod uses the Vercel `R2_*` credentials: verify after deploy that they can read bucket `epidom` (else set `R2_MEDIA_BUCKET` / give the token read access). Video plays aren't counted in the sales-page report yet.

### Partners, referrals and commissions — Release B: partners, commission, admin access — 3.23.0 (2026-10-19)

- [x] Admin access per page: `src/config/admin-sections.config.ts` (one registry for nav, guards, grant dialog), `User.adminSections`, `getAdminAccess()` / `requireAdminSection()` / `getActingAdmin({ section })` / `withAdminApiHandler(h, { section })` (no section = full admin only). Users list + activity log stay full-admin. Shared `admin/layout.tsx` nav (hidden for partner-only accounts). "Admin pages…" in the users list (audited `admin.user.set_admin_sections`, reversible), `SECTION_GRANT` grant source. Fixed: a DB-flag admin could reset/temp-password/delete/wipe a hardcoded admin.
- [x] Referrals (`/admin/partners`, label "Referrals"): `Partner`, `PartnerSalesPage` (one owner per page, credit-from date + backfill), deal copied onto `SignupAttribution` at sign-up (referral link vs sales page = last opened), self-referral refused (normalized email) or flagged (same IP as a partner session). "Make referral partner…" in the users list Manage menu, with sales pages in the same step.
- [x] Discount: one-time coupon per % (`epidom-ref-once-10`), on the Checkout Session without a trial; with the POS trial, put on the subscription by `checkout.session.completed` (after the $0 invoice). Referral links only, capped at 50%.
- [x] Commission ledger from `invoice.payment_succeeded` (re-reads the invoice; window from the first paid invoice's period; yearly 3/12), refunds from `refund.created` / `refund.updated`, 30-day hold computed on read, payouts per currency (full admin), void. Math in `src/lib/partners/commission-math.ts`.
- [x] Partner page viewers (`PartnerViewer`): "Can view this partner's page" on the partner's admin page; the viewer opens Partner dashboard, read-only (landing switch disabled), commission stays the partner's. For Evan Cao (ecao.inquiries@gmail.com) on Aaron's page. **Removed in 3.27.0.**
- [x] Partner page `/admin/my-referrals` (fr/en/id): sales-page report of their own pages (same figures as the admin report, range tabs) + commission details + customers (no emails) + payouts; referral link with per-channel links for link partners. Banner "Bob's referral: 10% off" on /register and the home page.
- [x] ~~Stripe refund events~~: decided not needed (3.26.0 section): refunds are voided by hand.
- [x] Dev branch migrated (up to date on 2026-10-19).
- [ ] **Set up Aaron (operator, after the deploy):** Admin → users list → Aaron's Manage menu → Make referral partner…: no referral code, 30% for 3 months, tick his sales page, "count sign-ups from" 2026-10-20. He then sees only Partner dashboard. (Which page is his wasn't specified.)
- [x] ~~Then Evan: add him as a viewer of Aaron's page~~: viewers removed in 3.27.0; give Evan the Referrals page in his Access dialog instead, if wanted.
- [ ] Not built: a "10% off" note on the plan cards (Stripe Checkout shows the discount itself); a partner can't see visits to their referral link (only sign-ups).
- [x] Verified on the Stripe sandbox with test clocks (real API, in-memory DB): POS trial → the $0 trial invoice has no discount, the first paid invoice after 14 days is EUR 12.59 (10% off 13.99), window starts at the trial's end, commission 3.77, month 2 full price → 4.19, a replayed webhook adds nothing; no trial → first invoice 12.59, commission linked to its payment intent. Not run in a browser Checkout (same coupon mechanism).
- [ ] **Privacy (operator):** partners see their customers' business name and plan; the privacy policy doesn't say so yet.

### Partners, referrals and commissions — Release A: sign-up tracking — 3.22.0 (2026-10-19, pushed 0a1b902c, verified live on epidom.fr + www, CI green)

Plan: partners (Aaron = owner of a sales page, referral-link partners with a 10% first-invoice discount), 30% for the customer's first 3 months, manual payouts, per-page admin access. Release A ships the tracking before the sales-page ads start (2026-10-20); Release B (3.23.0) adds partners, admin access per page, the discount, commissions and the partner page.

- [x] Proxy cookies (`src/lib/attribution/cookies.ts`, called next to `applyConsentModeCookie`; page responses only, never redirects/API/bots; `.epidom.fr` on apex+www via `sharedCookieDomainForHost`): `epidom_source` = last referral link (`?ref=` only on `/`, `/register`, `/pricing`, any language) or sales page; `epidom_touch` = last utm\_\* tags + ad-click flag (fbclid/gclid/ttclid — the flag only, never the id) + landing path + outside referrer host; `epidom_sales_page` now also set server-side (Safari ITP caps the tracker.js copy at 7 days / 24 h after an ad click). `ref` added to the proxy's intent params.
- [x] `SignupAttribution` table (migration `20261019090000_signup_attributions`), one row per browser sign-up, written once by `recordSignupAttribution` from the Better Auth create hook (email POST and Google callback both carry the cookies); `fbc` from Meta's `_fbc` only (marketing consent).
- [x] `/admin/sales-pages`: "Tracked sign-ups" — by campaign (sign-ups, trials, paying) and each sign-up (came from, ad, utm, plan + status, store). No emails.
- [x] Cookie policy s4.item5 + privacy s2.item12 in en/fr/id, dates → 19 Oct 2026.
- [x] Tests: `attribution-cookies.test.ts`, `proxy-attribution-cookies.test.ts`, sales-page service (plan status, campaign summary, tracked rows).
- [ ] Dev branch: run `prisma migrate deploy` (operator; the build applies it to prod).
- [ ] Use `https://epidom.fr/sales-page-N?utm_source=…&utm_campaign=…&utm_content=…` in every ad so each ad shows up in the campaign summary (Meta adds fbclid itself; `{{campaign.name}}`/`{{ad.name}}` URL parameters work for utm_campaign/utm_content).
- [ ] **Legal check (operator):** are `epidom_source`/`epidom_touch` (tied to the account at sign-up) "functional" under the French rules? Listed as functional in the cookie policy, like `epidom_sales_page`.

### Changelog underscores + report language — 3.21.1 (2026-10-17, pushed f9c92750)

- [x] Found by the production verification of 3.21.0: the changelog's inline-Markdown parser (`src/components/shared/rich-text.tsx`, used only by the three changelog views) read `_…_` inside a word as emphasis, so epidom*consent_mode / epidom_sales_page rendered as "epidom*consent*mode". `*` emphasis now needs word edges on both sides (CommonMark), checked in code (no regex lookbehind: Safari < 16.4 can't parse it).
- [x] `currentTrackingLocale()` falls back to `?lang=` then `getLanguagePreference()` when `<html lang>` isn't set yet (app routes set it in an effect after the bridge's first PageView / AUTO beacon), so those rows carry a locale.

### Cookie banner by country — 3.21.0 (2026-10-17, pushed baf52255, verified live)

- [x] The proxy sets `epidom_consent_mode` (`opt-in` / `opt-out`) on every page response from Vercel's `x-vercel-ip-country` (`src/lib/consent-region.ts`, `applyConsentModeCookie`, only when it changes). Opt-in = EU 27 + EU outermost regions (GF GP MQ RE YT MF) + EEA (IS LI NO) + UK, Crown dependencies, Gibraltar + CH; no/unknown country = opt-in.
- [x] `CONSENT_BOOT_SCRIPT` (root layout `<head>`, before the pixel stub/bridges): opt-out + no record → automatic record (`auto: true`, analytics + marketing on, language = what `getLanguagePreference` would have returned, so the app's language doesn't change); opt-in + automatic record → removed (bar shows). Never on `/@…` storefronts or `/r/…` receipts (merchants' customers). A visitor's own choice is never touched; a language change keeps `auto`, any choice drops it.
- [x] `public/sales-pages/pixel.js`: same rules from the same cookie. "Manage cookies" still turns everything off in every country.
- [x] `/admin/pixel`: AUTO counted as "On by default (no consent needed)" (`CONSENT_CHOICES` gains `AUTO`, logged once by `MetaPixelConsentBridge` / pixel.js).
- [x] Cookie policy (s2, s3 + `epidom_consent_mode`, s5, s6), privacy s3.item6 and GDPR item3 rewritten in en/fr/id; privacy + GDPR dates → 17 Oct 2026.
- [ ] **Legal check (operator):** if the company running Epidom is established in France, GDPR applies to its processing of every visitor's data, wherever they are, and Indonesia's PDP Law (UU 27/2022) also covers Indonesian visitors. Confirm with whoever handles legal that "on by default outside Europe" is acceptable; adding a country back to the banner is one line in `CONSENT_REQUIRED_COUNTRIES`.

### Meta Pixel ready for ads — 3.20.0 (2026-10-17, pushed 619b7fb5)

- [x] Audit first (same day): pixel `1821676715464709` loaded only inside the Next.js app and only after marketing consent, but the cookie bar lived only in the marketing layout, and the 12 sales-page files (`public/sales-pages/`, the ad landing pages) had no pixel and no bar at all (checked on the live site: no stub on any `/sales-page-N`). So a visitor from an ad → sales page → `/register` could never consent and their CompleteRegistration never reached Meta.
- [x] `public/sales-pages/pixel.js` on every sales page (French originals + regenerated EN/ID copies): the cookie bar in the page's language (shadow DOM, the site's `cookie.*` strings), saving the site's own record (`cookie-consent-preferences` v1.0.0) so one answer covers both; with marketing consent PageView + ViewContent + custom `SignUpClick` per `[data-cta]`; with analytics consent GA4. Forwards `fbclid` + `utm_*` to `/register`. Disabled off `epidom.fr`/localhost (same rule as `TRACKING_ENABLED`).
- [x] `CookieConsentBar` mounted in the `(auth)` layout (login, register, forgot/reset password, verify email).
- [x] InitiateCheckout / StartTrial / Subscribe carry `value` + `currency` (`planChargeAmount`: one month, or the whole year for yearly; a trial = first charge after it). The default Checkout success URL adds `billing`, `currency` and `session_id={CHECKOUT_SESSION_ID}`; the session id is Meta's `eventID` and keys a once-per-tab guard, so a reload doesn't count twice. `Contact` on customer WhatsApp buttons (contact page, home final CTA + hero support, pricing + billing Enterprise); not on press/careers/partners.
- [x] `/admin/pixel` (button on `/admin`): first-party copy of every pixel event and every cookie-bar answer (`TrackingEvent` table, migration `20261017090000_tracking_events`, `POST /api/public/tracking-events`), anonymous (no user, IP or cookie stored). Totals with values, per page, per day (UTC), consent split site vs sales pages, and CompleteRegistration ÷ accounts created.
- [x] Review fixes before shipping: "Manage cookies" button added to each sales page's footer (reopens the bar on its settings; withdrawal = `fbq('consent','revoke')` + GA opt-out flag + `_fbp/_fbc/_ga*` deleted, as on the site); the checkout API flags its billing-portal answer (`portal: true`) so /pricing and the setup wizard don't record a checkout for a plan change; a trial's value is on GA `trial_started` only; tracking-events rate limit 240/min/IP (shared mobile IPs).
- [x] Tests: new suites for pixel.js (jsdom), the API, the service, `tracking-events`, the auth layout; updated checkout, cookie bar, contact, landing, pricing, onboarding, sales-pages suites. Real-browser pass (Chromium + WebKit, built app on :3100, Meta/Google requests aborted, logging intercepted): sales page → Accept → button → /register end to end, Reject sends nothing, no horizontal scroll at 360/390/1440px. Not seen in Meta's Events Manager.
- [ ] Known limits: a returning Stripe customer whose existing currency differs from the page's is charged in their old currency while the success URL keeps the page's (value labelled in the wrong currency, rare); `/checkout/success` can be opened by hand and send a valued conversion (as before, now with a value); `tracking_events` has no retention job yet; localhost sends to the production pixel, like the site always has.

**Operator to-do (3.20.0):**

- [ ] **Pixel ownership.** The Meta account connected for this audit (ad accounts PRIONATION.io and 552765451879779) can't see pixel `1821676715464709`: it only owns "PRIONATION Web Pixel" (prionation.io traffic) and an unused "Conversion Pixel". Make sure the ad account that will run the Epidom ads owns this pixel or has it shared (Business Settings → Data sources → Datasets), or it can't optimise on sign-ups.
- [ ] **Test Events before launch.** Events Manager → the pixel → Test Events, open `https://epidom.fr/sales-page-1` in a private window, accept the cookies, click the button, sign up: expect PageView, ViewContent, SignUpClick, then CompleteRegistration on `/register`. The same events should appear on `/admin/pixel`. Check that InitiateCheckout arrives too (it fires right before the redirect to Stripe).
- [ ] **Automatic advanced matching:** turn it on in Events Manager → the pixel → Settings (no code).
- [ ] **One host in ad links:** `www.epidom.fr` serves the site without redirecting to `epidom.fr`, and a cookie answer saved on one isn't seen on the other. Use `https://epidom.fr/…` in every ad, or add the www → apex redirect in Vercel's domain settings.
- [ ] Custom conversion: `SignUpClick` is a custom event; create a custom conversion / audience from it in Events Manager if you want to optimise or retarget on it.
- [ ] **Decision:** a conversion made while the cookie bar is still unanswered is dropped, never sent after a later Accept (deliberate rule in `src/lib/analytics.ts`). Sending it once the visitor accepts on the same page would count more sign-ups (Google's "wait for update" pattern); say if you want that.
- [ ] The migration applies to production on deploy; the dev branch needs `prisma migrate deploy` (or wait for the nightly reset after prod has it) before `/admin/pixel` works on dev.

### Sales page 4 — 3.19.0 (2026-10-17, pushed to main)

- [x] The operator's new French page (`epidom-landing-page.html`) is `/sales-page-4`: `public/sales-pages/sales-page-4.html`, wired like pages 1–3 (button → `/register` + `data-cta="hero"`, tracker + switcher `<script>`s, hreflang links). Two other changes to the design: the footer logo (`epidom-logo.png`, not supplied) is now `/sales-pages/epidom-logo.png`, the same cream wordmark page 3 embeds, by absolute path so it loads under `/en/` and `/id/`; and the phone top padding went 35px → 60px, because the language switcher covered the headline's first line at 320–430px (measured in Chromium).
- [x] EN/ID copies generated by `scripts/build-sales-pages.ts` from `translations/sales-page-4.{en,id}.ts`. The engine now also translates `data-suffix` (the unit the counter script writes after a number, " heures" → " hours" / " jam"); pages 1–3 have none, so their copies are byte-identical.
- [x] `SALES_PAGES` gains `sales-page-4`, so the events API accepts it, the signup cookie credits it, and `/admin/sales-pages` shows it (grid now 2 columns on tablets, 4 from `xl`; card rows measured to fit at 248px). Rewrites, proxy and `noindex` already matched any N. Cookie policy lists the page (fr/en/id, date 17 Oct 2026).
- [x] Checked in headless Chromium and WebKit at 320–1440px in all three languages: no overlap, no horizontal scroll, counters end at 500+ / 100 heures·hours·jam / 50%, logo loads, the button carries `?lang=`, the cookie is `sales-page-4.<lang>`, no script errors. Not seen on a real phone.
- [x] Release checks: full vitest (533 files, 8093 tests), `tsc --noEmit`, `next build`; then `next start` + curl and Playwright (Chromium, WebKit): the three URLs 200 with `X-Robots-Tag: noindex, follow`, `/sales-page-5` 404, en/id phones redirected from `/sales-page-4` with `utm_*` kept, Googlebot not redirected, switcher FR → ID, button → `/register?lang=id` in Indonesian, tracker events credited to `sales-page-4` (intercepted, nothing written). The admin report was rendered with page-4 data in a throwaway test (no admin login available).

**Operator to-do (3.19.0):**

- [ ] The figures (500+ users in 27 countries, 100 hours saved a month, +50% revenue) are the design's own. Before paying for traffic to this page, make sure each one can be backed up, or soften it; the translations repeat them as written.
- [ ] The video box is an empty placeholder (as designed). When the video exists, it goes inside `.video` in the French page; then re-run `tsx scripts/build-sales-pages.ts`.
- [ ] The design names the `Inter` font but doesn't load it, so visitors see Arial/Helvetica. Fine as is; add a Google Fonts link to the French page if Inter was intended.
- [ ] Have a native speaker read `/en/sales-page-4` and `/id/sales-page-4`; fix wording in the tables, then re-run the build script.

### Overtime approval — 3.18.0 (2026-10-16, not pushed)

- [x] Owner switch "Overtime needs approval before it's paid" (`Store.overtimeRequiresApproval`, default off = paid automatically as before). Per staff-day Approve / Reject / Undo and "Approve all" on Schedule → Hours (`POST`/`DELETE /api/stores/[id]/attendance/overtime`, `OvertimeApproval` table). Rule in one pure function, `resolveDayOvertime` (`src/lib/attendance/overtime-approval.ts`); payroll prices only paid minutes.
- [x] Managers can decide anyone's overtime but their own; only the owner flips the switch (a manager could otherwise switch it off to get their own overtime paid). Days still on the clock or missing a clock-out can't be decided. Each row stores minutes decided + minutes approved; minutes a later clock-out correction adds wait for their own decision, and deciding them leaves the earlier minutes alone (`nextOvertimeDecision`, so a day can be "partly approved"). To change a decision: Undo, then decide again (the API refuses a day with nothing waiting).
- [x] Finance → Labour now reads `fetchPayroll` (same number as the Salary tab: base + allowances + paid overtime), replacing the separate `estimateLabourCost`. This adds allowances and commission to the labour cost (commission keeps 3.7.0's over-attribution caveat). Waiting overtime is shown, not costed. P&L net profit is unchanged: wages still reach it only as Salaries expenses.
- Known limits: no partial approval (approve all of a day or none); switching approval on puts ALL recorded overtime, earlier periods included, back to waiting until approved ("Approve all" over a range restores it); no period close, so undoing a decision on a month already paid changes that month's numbers.

**Operator to-do (3.18.0):**

- [ ] Run `prisma migrate deploy` on the Neon **development** branch for `20261016090000_overtime_approvals` (the agent is blocked from it). Until then the Hours/Salary/Labour routes read a missing column there. Production applies it on deploy.
- [ ] Browser check on a phone and desktop: switch on, approve/reject/undo a day, Approve all, a manager persona's own row, then the Salary tab, POS My Pay and Finance → Labour showing the same overtime.

---

## Carried over from the previous STATUS.md (still open)

Full text, context and line numbers: `docs/status-archive/2026-10-14-v3-revamp-and-releases.md`. Close an item here when it's done.

**Operator to-dos:** retake 3 screenshots on realistic data (3.12.0, L12) · sales pages in three languages (3.10.0, L15) and sales pages (3.9.0, L17) · ship the offline apps (3.3.7, L24) · hero photo resolution (L31) · homepage launch blockers (3.4.0, L32; NF525 moved to 3.39.0 → Blocked) · 3.8.0 checks (L37) · schedule payroll (3.7.0, L42) · turn PayPal on (3.3.4, L43) · phone/iPad checks (3.3.2, L46) · onboarding live checks (3.3.0, L50) · Enterprise price signal (L60) · before promising SLAs (L61) · All outlets on a real multi-store account (L62) · Customer portal plan switching (L63) · finish the Stripe move (L65) · POS Operational on the real till (L69) · customer display on the real till (L71) · platform commission rates are estimates (L77) · URGENT at deploy (L81) · legal and compliance (L82) · content that unlocks the redesign (L83) · config and infrastructure (L84) · zoom on a real phone and iPad (L87) · publish the Google consent screen (L94) · L95 · Preview test-mode Stripe keys (L96) · nightly dev-DB reset fix (L98).

**Decisions:** offline beyond one device (L25) · unpaid storefront orders (3.8.0, L39) · billing behaviour the audit confirmed (L66) · follow-ups that need a decision (L85) · L162, L172, L222.

**Suspected bugs / known risks:** last adversarial review not done (L19) · `PAYMENT_FEE_DEFAULTS` flat fee (L20) + card fees in euro stores (L33) — NOT fixed on 2026-10-14 because another session was actively editing `pos-order-settlement.ts` / finance code where the fix lands; fix = currency-aware defaults (IDR 2.9% + Rp 2.000, EUR 1.5% + 0,25 €, USD 2.9% + $0.30, transfers flat only in IDR) passed through `computeProcessingFee`/`resolvePaymentFeeRate`, plus a decision on already-recorded EUR fees · known risks (L97, L99). ~~Select heights ignored app-wide (L27)~~ fixed in 3.17.0 (`SelectTrigger` default height is a plain `h-9`/`h-8` class; not seen on the POS dialogs in a browser).

**Not verified live (browser/iPad/printer):** L38, L164, L174, L184, L197, L207, L219, L310–311, L367–368.
