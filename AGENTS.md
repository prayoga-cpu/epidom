# AGENTS.md

Guidance for AI coding agents (Claude Code, Cursor, Aider, Codex) working in this repo. Keep this file short and link out. Long context goes in `/docs`.

---

## 0. Navigate with graphify first (save tokens)

This repo has a prebuilt knowledge graph at `graphify-out/`. For **any** question about the codebase — "how does X work", "what calls Y", "where is Z", architecture, or data flow — query the graph **before** grepping or opening many files. It returns a small scoped subgraph, far cheaper than raw search, and it already knows the structure (3.6k nodes, 194 communities).

```bash
graphify query "<question>"      # broad context — BFS over the graph
graphify explain "<symbol>"      # plain-language explanation of one node + its edges
graphify path "<A>" "<B>"        # shortest relationship path between two concepts
```

- Read `graphify-out/GRAPH_REPORT.md` for the architecture overview (god nodes = core abstractions like `useI18n()`, `cn()`, `getSession()`; community map).
- After changing code, run `graphify update .` to keep the graph current (AST-only, no API cost). A post-commit hook does this automatically.
- Fall back to reading source directly only when the graph doesn't surface enough.

---

## 1. What Epidom is, in one paragraph

Epidom is a free, all-in-one operating system for small Indonesian food & beverage businesses (warung, café, restaurant, cookie bar, home kitchen). The wedge is a customizable public storefront page (replaces Linktree + Google Drive menu + WhatsApp ordering). The ladder upsells to POS, operations (shift, KDS, inventory), and finance reports. **We do not compete with full POS suites head-on. We coexist with existing tools and replace them gradually.**

Full strategic context: see `/docs/STRATEGY.md`.

---

## 2. Project status

| Dimension            | Current state                                                       |
| -------------------- | ------------------------------------------------------------------- |
| Phase                | **Phase 5, Aggregator + Finance**                                   |
| Primary market       | France (primary, re-prioritized 2026-08-10), Indonesia (secondary), Worldwide |
| Primary language     | `fr`, then `id`, then `en` (`th` added 2026-11-22: everything the other three languages have, including landing, comparison and sales pages). `fr` was deprecated, reactivated and promoted to primary 2026-08-10 — new French strings are expected now. |
| Active strategic doc | `/docs/roadmap.md` (Phase 5 section)                                |
| Next phase           | None — Phase 5 is the final planned phase.                          |

If a task is not aligned with Phase 5, ask the operator before proceeding.

---

## 3. Stack at a glance

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Database**: PostgreSQL + Prisma ORM v7
- **Auth**: Better Auth (email/password + Google OAuth)
- **UI**: shadcn/ui (New York), Tailwind CSS 4, Radix, Lucide
- **State**: TanStack Query v5
- **Forms**: react-hook-form + Zod
- **Payments**:
  - **Stripe** for SaaS subscription billing (restaurants paying Epidom) AND as an option for end-customer payments (Worldwide)
  - **Xendit** for end-customer payments (Indonesia via QRIS, GoPay, OVO, DANA)
- **Notifications**: Fonnte for WhatsApp v1, migrating to WhatsApp Business API later
- **Background jobs**: Inngest (introduced in Phase 2)
- **Email**: Resend
- **Storage**: Vercel Blob for uploads (`src/lib/storage/`). Cloudflare R2 holds the nightly database backup (`src/lib/backup/`, `R2_*` vars) and the sales-page video (`src/lib/storage/sales-video.ts`, served by short-lived signed links: the bucket must stay private, it holds the backups)

---

## 4. Commands you can run

```bash
pnpm dev              # start dev server with Turbopack
pnpm build            # production build
pnpm lint             # ESLint
pnpm type-check       # tsc --noEmit
pnpm test             # Vitest, run once
pnpm test:watch       # Vitest watch mode

pnpm prisma migrate dev --name describe_change  # create + apply migration
pnpm prisma studio                              # DB GUI
pnpm prisma generate                            # regen client after schema edit
```

Always run `pnpm type-check && pnpm lint` before committing.

---

## 5. Directory map

```
src/
├── app/
│   ├── (app)/         # authenticated app surface
│   ├── (marketing)/   # public marketing site: pages under m/[locale]/ (static; the proxy rewrites /x, /id/x, /en/x there)
│   ├── (public)/      # [Phase 1] public storefronts at /@slug
│   └── api/
├── features/          # FDA: one folder per feature, contains its own components/hooks
├── components/        # SHARED UI only (shadcn primitives, providers)
├── lib/               # core logic (auth, prisma, services, validation)
├── config/            # static config: nav, staff permissions, Stripe, rate limits, payment fees
├── hooks/             # shared client hooks (debounce, network status, realtime channel, ...)
├── locales/           # fr.ts (primary), id.ts, th.ts, en.ts
└── types/
prisma/
└── schema.prisma
docs/                  # READ THIS for context before non-trivial work
```

---

## 6. Coding rules (non-negotiable)

**Architecture**

- Pages stay thin. `page.tsx` fetches data on the server and imports a feature root component.
- Domain components live under `src/features/<feature>/`, not in `src/components/`.
- `src/components/ui/` is for generic shadcn primitives only.

**Database**

- All data queries scope to `storeId`. Never write a query that crosses tenants.
- Use Prisma `Decimal` for money and quantities, never `Float`.
- New tables get `@@map("snake_case_table_name")`.
- Every schema change goes through a migration. Never use `db push` against any branch other than your local.
- Local `.env` and Vercel Preview point at a separate Neon `dev` branch (`br-withered-mouse-b3cr8mc4` on the Neon project `epidom-prod-db`, cut from `main` on 2026-11-21), never at production — safe to experiment against, reset nightly from prod (`main`). Production uses the Neon `main` branch; the OLD Neon project `epidom-southeast-asia` (`square-sound-94138774`, formerly on the prayoga-development Vercel team; production ran there until 2026-11-21) still holds the writes made between the 2026-11-20 02:01 UTC backup and 2026-11-21 01:10 UTC that were never copied across: never delete, reset or write to it until they are merged into production. Migrations you commit auto-apply to production via `prisma migrate deploy` in the build script; never run migrations by hand against prod. Details: `docs/DATABASE.md`.

**Validation**

- All API inputs validated with Zod schemas from `src/lib/validation/`.
- Use `react-hook-form` + `zodResolver` for forms. Legacy `FormData` flows are being phased out, don't add new ones.

**Auth**

- Server: `await getSession()` from `src/lib/auth.ts`
- Client: `useUser()` from `src/lib/auth-client.ts`
- Plan-gated routes use `await requirePlan(storeId, "OPERATIONS")` in their layout (added in Phase 4).

**Styling**

- Tailwind utility classes only. No inline styles, no CSS modules.
- Colors come from CSS variables, not raw hex.
- **All UI must be fully responsive for both mobile and desktop.** Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`) starting from the smallest breakpoint and scaling up. Every component, page, table, dialog, and form must render correctly from 375 px (mobile) through 1920 px (desktop).
- Write mobile-first: the base (no prefix) class covers mobile, then override at larger breakpoints. Never write desktop-first or unguarded fixed widths that break on mobile.
- Data tables are wide by nature — wrap them in `-mx-2 overflow-x-auto sm:mx-0` (the dashboard's page gutter is 8 px: `-mx-4` bleeds 8 px past it and slides the whole page sideways) and give the inner container `min-w-[Xpx]` so they scroll horizontally rather than overflow.
- Tab bars with multiple items must handle narrow viewports: use `overflow-x-auto` on the `TabsList`, or collapse into a 2-column grid at mobile (see management-client.tsx for the pattern).
- Most Indonesian merchants open the dashboard on Android phones; the storefront is also primarily accessed on mobile. Desktop usability for managers on larger screens is equally important — test both before marking a task done.

**Touch & tablet safety (iPad is the primary cashier device — treat this as priority, not an afterthought)**

These five bug classes have each caused real, shipped breakage on iPad Safari. Check for all of them on any new or touched button/modal/panel, especially in `src/features/pos/`:

- **`touch-action: manipulation` is applied globally already** (see `globals.css`) — don't remove it from the global rule, and don't need to add it per-component, but do add it explicitly to any new custom clickable `<div>`/`<span>` that isn't a real `<button>`/`<a>`/`.cursor-pointer` (the global selector only covers those).
- **Touch targets must be ≥40px (ideally 44px), never below ~32px**, for anything actually tappable — icon buttons, steppers, small dismiss/remove controls. `size-3`/`size-3.5` icons are fine; the _clickable area_ around them is what must hit the minimum, via padding or an explicit `h-*/w-*`.
- **Never gate a functional element behind `:hover` alone** (`opacity-0 ... group-hover:opacity-100`, `invisible ... group-hover:visible`). Touch devices have no persistent hover state, so this makes the control permanently unreachable, not just harder to find. Default to a visible-but-subtle state (e.g. `opacity-70`) and enhance on hover, or just always show it.
- **Use `dvh`, never `vh`, for any dialog/sheet/drawer height** (`max-h-[90dvh]`, not `max-h-[90vh]`). iOS Safari's `vh` is sized as if the address bar/toolbar were hidden, so a `vh`-capped sheet can render taller than what's actually visible, pushing footer action buttons off-screen with no way to reach them. `min-h-[calc(100vh-Npx)]` on normal in-flow page content is lower-risk and not covered by this rule — the danger is specifically `position: fixed` sheets/dialogs.
- **Every link in a nested flex `flex-1`/`overflow-y-auto` scroll chain needs `min-h-0` (or `min-w-0` for a row) on each intermediate flex item.** A flex item's browser default is to refuse to shrink below its own content's size; skip this and content quietly overflows/is clipped by an ancestor's `overflow-hidden` instead of scrolling, with no scrollbar ever appearing.
- **In a flex row with more than one button, give the one that should fill remaining space `flex-1`, never `w-full`.** `width: 100%` doesn't know about sibling elements and claims the _entire_ row on top of them, overflowing by exactly the sibling's width — regardless of screen size or device, but it's easiest to notice on a cramped tablet panel.

**Images**

- Every image upload — current or new — MUST go through `/api/upload`, which auto-compresses server-side via `compressImageServer` (`src/lib/utils/server-image-compression.ts`, sharp): resized to ≤1600px on the longest edge, re-encoded until it's ≤2MB by default (`IMAGE_DEFAULT_TARGET_MB` in `src/lib/constants/image.ts`). This is the authoritative guarantee — never rely on the client alone.
- Client-side, call `compressImage()` (`src/lib/utils/image-compression.ts`) before uploading — it's a bandwidth/UX optimization, not a substitute for server compression. Prefer the shared `<ImageUpload>` component (`src/components/shared/image-upload.tsx`), which already wires this up; only hand-roll an upload zone if the UX genuinely can't use it (see `selfie-capture.tsx`), and still compress before the `fetch("/api/upload")` call.
- A feature needing a larger guaranteed size (e.g. a hero/cover banner) passes its own `maxSize` (MB) to `<ImageUpload>` / `compressImage()` and appends it as the `maxSizeMB` form field sent to `/api/upload` — the server clamps it to `[IMAGE_MIN_TARGET_MB, IMAGE_MAX_TARGET_MB]`. Don't invent a new upload route or a separate size rule per feature.
- Never gate on raw file size against the compression target (that rejects a normal phone photo before compression gets a chance to shrink it) — raw files are only checked against `IMAGE_RAW_UPLOAD_MAX_MB` (5MB), a processing-cost ceiling, not the promised output size.

**i18n**

- Every user-facing string goes through `useI18n()`.
- Add the string to all four locale files: `src/locales/fr.ts`, `src/locales/id.ts`, `src/locales/th.ts` and `src/locales/en.ts`, with real French in `fr.ts` (see §7.2) and real Thai in `th.ts`.
- `src/locales/__tests__/locale-parity.test.ts` fails when ANY of the four dictionaries lacks a key another one has, or a translation drops a `{placeholder}`. `th-parity.test.ts` adds Thai-only checks (numbers kept, no sentence left in English). A new key in one file without the other three breaks the build.
- No hardcoded user-visible text: JSX text, `placeholder`/`aria-label`/`title`/`alt`, toasts, zod messages built in components (use a `createXSchema(t)` factory) all go through `t()`. A component that can render outside `I18nProvider` (shared `ui/` primitives, error boundaries) uses `useOptionalI18n()` with an English fallback.
- Server error text is translated on the CLIENT: the server keeps throwing English, and anything shown to a person goes through `localizeServerMessage()` (`src/lib/i18n/server-messages.ts`; the shared API client, `unwrapApiError`, form field errors and `FormMessage` already do). A new server message a user can see needs a `serverMessages.<slug>` key in all four dictionaries, where the slug is `serverMessageKey(englishText)`; a message with a value in it needs a pattern in that file.
- Customer-facing e-mails are per-locale copy records in `email.service.ts` (en/fr/id/th, English when the language is unknown). Before an account has a business, the language comes from the request (`localeFromRequest`: the `epidom_ui_locale` cookie the app writes on a language switch, else the marketing choice, else the browser).
- Error, 404 and offline screens share one look: `StatusScreen` (`src/components/shared/status-screen.tsx`), navy/cream/gold, four languages, responsive. `global-error.tsx`, `public/offline.html`, `desktop/offline.html` and the inline HTML in `public/sw.js` repeat it by hand (no providers, no network) and must be edited together.
- Thai specifics: no spaces between words, Arabic digits, polite neutral register (no ครับ/ค่ะ). Dates and numbers use `th-TH-u-ca-gregory` (never bare `th-TH`: it prints Buddhist-era years next to date-fns's Gregorian ones). Thai visitors are quoted USD prices (`LOCALE_PRICE_CURRENCY`). Thermal printers get English labels for Thai stores (`printerLocale()`; CP437 cannot print Thai) — the on-screen, PDF, e-mail and WhatsApp receipt are Thai.
- Landing pages (`landing/registry.ts`), competitor comparisons and the static sales pages exist in Thai too (translated from the English page; slugs are the English one plus `-th`, since a slug may exist in one language only). A new landing page or comparison needs its Thai version, a registry entry, a label and a route folder; sales pages are generated (`scripts/build-sales-pages.ts`) from the translation tables in `src/features/marketing/sales-pages/translations/`.
- Thai on thermal paper is opt-in per printer (`rasterNonAscii` in the printer settings): non-ASCII lines are drawn to a canvas and sent as `GS v 0` images (`src/lib/pwa/escpos-raster.ts`, `text-raster.ts`). Off, or with no canvas, the output must stay byte-identical to the text path. It has not been confirmed on real hardware.
- Server-side text a person reads without the client (stock alerts, new-order notification, partner deal summary, e-mails) is a per-locale record next to the code, chosen by `Business.locale`, English when unknown.

**Changelog & versioning**

- Every user-facing change MUST add an entry to `CHANGELOG.md` under a new or the most-recent version header, formatted `## [x.y.z] - YYYY-MM-DD · tag`, where `tag` ∈ `feat | fix | infra | ux`.
- Bump the version in `package.json` AND `src/lib/version.ts` (`APP_VERSION`, and `APP_RELEASE_DATE` to the header's date) so both match that header. `src/lib/__tests__/version.test.ts` fails when they drift.
- The build syncs `CHANGELOG.md` → the `Release` table automatically via `scripts/sync-changelog.ts`; never edit that table by hand.

**Graceful Degradation (Dummy Data)**

- If an environment/setup has not been implemented by the operator (e.g., missing API keys), keep the feature working gracefully by using state/static/dummy data.
- Document any use of dummy features in `STATUS.md`.

---

## 7. Things you must not do

1. Do not reintroduce cookie-bar-only language in marketing copy.
2. ~~Do not add new French (`fr`) strings.~~ Reversed 2026-08-10 — France is reactivated (see §2, `docs/STRATEGY.md` §3/§12). New French strings in `fr.ts` are expected; keep them real translations, not machine-flavored placeholders.
3. `management`, `data`, and `alerts` under `src/app/(app)/store/[storeId]/(dashboard)/` are active, maintained, monetized (OPERATIONS-plan) features — treat them like any other live surface, not as paused code. (Historical note: a `tracking` page/nav item used to exist alongside these; as of 2026-08-05 it was consolidated into `management` — its unique Movements ledger became a Management tab, its redundant Stock Levels view was dropped in favor of the Data page. There is no separate `tracking` route anymore.)
4. Do not couple the public storefront to internal inventory. `MenuItem.productId` is optional on purpose.
5. Do not put Stripe and Xendit logic in the same module. They serve different flows (SaaS billing vs customer payments).
6. Do not commit any `.env*` file other than `.env.example`.
7. Do not introduce maps libraries (`leaflet`, `maplibre-gl`). These were removed in Phase 0.
8. Do not skip writing a Zod schema for a new API input.

---

## 8. When you finish a task

- Run `pnpm type-check && pnpm lint`. Fix anything they flag.
- Add or update tests for the changed surface. Critical paths must have coverage.
- Write a one-paragraph PR description that includes: what changed, why, what to test manually.
- If you touched the schema, commit the migration file alongside.
- **Update the phase checklist in `STATUS.md`**.
- If any outside-codebase tasks are required (e.g., setting up an env var, updating Stripe), add them to the "Developer / Operator To-Do" list in `STATUS.md`.

---

## 9. Operations

All production operations have a GitHub Actions `workflow_dispatch` workflow. Run them from **Actions → [name] → Run workflow** — never run commands directly against production unless GitHub is unreachable. Full secrets inventory and runbooks are in `docs/OPERATIONS.md`.

| Task | Workflow | Notes |
|------|----------|-------|
| Trigger a production deploy | `ops-deploy.yml` | Requires `CF_DEPLOY_HOOK` secret |
| Check pending DB migrations | `ops-migrate-status.yml` | Shows unapplied `prisma/migrations/` files |
| Take an immediate DB backup | `ops-backup-now.yml` | Fires the Inngest `backup/database` event |
| Restore a backup to dev branch | `ops-restore-to-dev.yml` | Requires `backup_key` input, e.g. `backups/2026-10-19.dump` |
| Audit Vercel env vars vs .env.example | `ops-env-audit.yml` | Flags missing keys |
| Audit npm deps for vulnerabilities | `ops-deps-audit.yml` | Opens a GitHub issue on HIGH/CRITICAL |
| Nightly Neon dev branch reset | `reset-dev-db.yml` | Scheduled; can also be run manually |

---

## 10. Where to find more

| You need to understand...                       | Read                    |
| ----------------------------------------------- | ----------------------- |
| Why we pivoted, target market, competitors      | `/docs/STRATEGY.md`     |
| Phase plan, dependencies between phases         | `/docs/roadmap.md`      |
| Architecture decisions, route groups, providers | `/docs/ARCHITECTURE.md` |
| Tier-by-tier feature list                       | `/docs/FEATURES.md`     |
| Pricing tiers, Stripe products                  | `/docs/BILLING.md`      |
| Env variables and required services             | `/docs/ENVIRONMENT.md`  |
| Schema, models, migrations                      | `/docs/DATABASE.md`     |
| Production secrets, ops runbooks                | `/docs/OPERATIONS.md`   |

If a doc and this file disagree, this file wins. Flag the inconsistency to the operator.
