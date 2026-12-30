import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { setRequestId } from "./lib/request-context";
import { expireSessionCookies, sessionCookieNames } from "./lib/auth/cookies";
import { DEMO_READ_ONLY, DEMO_TOKEN_PREFIX, DEMO_WRITE_ALLOWLIST } from "./lib/demo/demo-constants";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_HEADER,
  LOCALE_PREF_COOKIE,
  stripLocalePrefix,
  getLocalizedPath,
  detectLocaleFromAcceptLanguage,
  isLikelyBot,
} from "./lib/i18n-routing";
import { LAST_VISITED_COOKIE, REMEMBER_PREF_COOKIE, isResumableAppPath } from "./lib/last-visited";
import { isSalesPagePath } from "./lib/sales-pages";
import { applyConsentModeCookie } from "./lib/consent-region";
import { applyAttributionCookies } from "./lib/attribution/cookies";
import { landingLocaleFor } from "./features/marketing/landing/registry";
import type { Locale } from "./components/lang/i18n-provider";

// Next 16's App Router marks a client-side navigation with the `rsc: 1`
// request header, adds `next-router-prefetch: 1` when it's only warming the
// cache, and appends a `_rsc=<hash>` cache-busting search param. Mirrored
// here as plain string literals rather than imported from
// next/dist/client/components/app-router-headers — that module is internal
// and not part of the public export surface.
const RSC_PREFETCH_HEADER = "next-router-prefetch";
const RSC_UNION_QUERY = "_rsc";

/**
 * Next 16 has NO special way for middleware to answer an RSC navigation with
 * a redirect: `x-nextjs-redirect` (see next/dist/server/web/adapter) is only
 * emitted for Pages-Router data requests, and App Router redirects travel as
 * an ordinary 3xx + `Location`. The router's own fetch() follows it, and
 * soft-navigates *only* if the followed response is a 2xx Flight payload —
 * otherwise it falls back to a full browser reload, which is exactly the
 * "had to reload the page" symptom being chased here. Two things therefore
 * have to hold for every redirect this proxy emits:
 *
 *  1. the destination must be a real App Router route (so the retry produces
 *     a Flight payload rather than a 404), and
 *  2. the response must never be cached anywhere — its destination depends
 *     entirely on the request's cookies, so a CDN or browser replaying it
 *     for a different session, or for the HTML request after the RSC one,
 *     sends someone to another user's page.
 *
 * `Vary` names the request dimensions that actually change the answer, so an
 * intermediary that ignores `no-store` still can't cross the wires.
 */
/** The internal route a public marketing URL is served from: src/app/(marketing)/m/[locale]/. */
function marketingRewriteUrl(req: NextRequest, locale: Locale, basePath: string): URL {
  const url = req.nextUrl.clone();
  url.pathname = `/m/${locale}${basePath === "/" ? "" : basePath}`;
  return url;
}

function markRedirectUncacheable(response: NextResponse): NextResponse {
  response.headers.set("Cache-Control", "private, no-store, max-age=0, must-revalidate");
  response.headers.set(
    "Vary",
    "Cookie, Accept-Language, RSC, Next-Router-Prefetch, Next-Router-State-Tree, Next-Url"
  );
  return response;
}

// Marketing base paths (unprefixed) eligible for /id and /en locale
// rewriting — see src/lib/i18n-routing.ts. /compare/* is prefix-matched
// since it's an open-ended set of comparison pages.
const LOCALIZED_MARKETING_PATHS = new Set([
  "/",
  "/pricing",
  "/about",
  "/products",
  "/contact",
  "/partners",
  "/careers",
  "/press",
  "/blog",
  "/docs",
  "/build-with-us",
  "/changelog",
  "/terms",
  "/privacy",
  "/gdpr",
  "/cookie-policy",
  "/refund-policy",
]);

/**
 * Deleted marketing pages, mapped to the page that took over their job (both
 * unprefixed base paths). Answered with a permanent redirect before anything
 * else in the proxy runs, so a bookmark, an old email or a search result lands
 * somewhere useful — not on a 404, and not on the login wall (a path this file
 * doesn't recognise is treated as a protected one).
 *
 * `/payments` was a second, orphaned checkout page that nothing linked to. The
 * real purchase flow is /pricing -> plan confirm dialog, so that is where old
 * links go. The old `?plan=` query described a form that no longer exists and
 * is dropped.
 *
 * `/status` was a hand-updated "all systems operational" board with no monitor
 * behind it. Its only actionable part was "report an issue", which is the
 * Contact page's job, so that is where old links go.
 *
 * Why here and not `redirects()` in next.config.ts: a config redirect passes
 * the request's query string through to the destination and cannot strip it
 * (see prepareDestination in next/dist/shared/lib/router/utils/prepare-
 * destination.js), and this file already owns the /id and /en prefix handling,
 * so all three locales come out of one rule.
 *
 * A loop is impossible as long as no target is itself a key here; the test in
 * src/__tests__/proxy-retired-paths.test.ts follows the redirect chain.
 */
const RETIRED_MARKETING_PATHS: ReadonlyMap<string, string> = new Map([
  ["/payments", "/pricing"],
  ["/status", "/contact"],
]);

/**
 * Marketing pages that moved to a new address (both unprefixed base paths):
 * the same page, so unlike a retired one above the query string carries over
 * (an old ad link keeps its utm_ tags, which the attribution cookies read on
 * the page the redirect lands on). Permanent, path-only, answered before the
 * resume-redirect, exactly like the retired ones.
 *
 * `/services` (the "Features" page) became `/products` on 2026-11-06.
 */
const RENAMED_MARKETING_PATHS: ReadonlyMap<string, string> = new Map([["/services", "/products"]]);

/**
 * Marketing pages the resume-redirect must never fire on, because the app
 * itself sends signed-in users to them on purpose.
 *
 * `/pricing` is the dangerous one, and it is a hard infinite loop rather than
 * a cosmetic annoyance. `upgradeHrefFor` (src/lib/plans/entitlements.ts) points
 * every plan gate at `/pricing`, so: a merchant whose plan lapsed opens the app
 * -> resume redirects to their remembered `/store/{id}/finance` -> that route's
 * `requirePlan` redirects to `/pricing?upgrade=true` -> `/pricing` is a
 * marketing path, so resume fires again and sends them back to `/finance` ->
 * `requirePlan` bounces them to `/pricing` again. The browser gives up with
 * ERR_TOO_MANY_REDIRECTS, and the one page that could sell them the upgrade
 * is the exact page they can never reach.
 *
 * `/checkout` is exempt for the same structural reason: it is a destination
 * the app navigates to deliberately, mid-flow, with money involved.
 */
const RESUME_EXEMPT_PATHS = new Set(["/pricing", "/checkout"]);

/**
 * Query params that mark a marketing URL as somewhere the app sent the user
 * on purpose. Belt-and-braces alongside RESUME_EXEMPT_PATHS: a future upgrade
 * destination that isn't `/pricing` still won't become a redirect trap.
 */
// `ref` too: a signed-in partner opening their own referral link to check it
// sees the page, instead of being resumed into the app.
const INTENT_QUERY_PARAMS = ["upgrade", "trial", "required", "callbackUrl", "checkout", "ref"];

/**
 * Whether the resume-redirect should stand down for this request. Deliberate
 * arrivals — an upgrade prompt, a checkout hand-off, anything carrying intent
 * in its query string — must win over "put me back where I was".
 */
function isResumeExemptPath(basePath: string, req: NextRequest): boolean {
  if (RESUME_EXEMPT_PATHS.has(basePath)) return true;
  for (const path of RESUME_EXEMPT_PATHS) {
    if (basePath.startsWith(`${path}/`)) return true;
  }
  return INTENT_QUERY_PARAMS.some((param) => req.nextUrl.searchParams.has(param));
}

/**
 * Pages that only a signed-out visitor ever sees: both send a live session
 * straight to /stores (see their page.tsx).
 */
const SIGNED_OUT_ONLY_PATHS = new Set(["/login", "/register"]);

/**
 * Whether this request was navigated to from /login or /register — which
 * proves the session cookie it carries is dead (revoked, expired, or its row
 * wiped by the nightly dev-DB reset), since a live one would never have been
 * shown those pages. Resuming such a visitor can only land back on /login:
 * the auth page's logo went "/" -> last app page -> /login, and the homepage
 * was unreachable. Same-origin requests carry the full Referer
 * (Referrer-Policy is strict-origin-when-cross-origin, next.config.ts), both
 * for a plain link and for the App Router's own RSC fetch.
 */
function isFromSignedOutOnlyPage(req: NextRequest): boolean {
  const referer = req.headers.get("referer");
  if (!referer) return false;
  try {
    return SIGNED_OUT_ONLY_PATHS.has(stripLocalePrefix(new URL(referer).pathname).basePath);
  } catch {
    return false;
  }
}

/**
 * The language an unprefixed (fr) marketing URL is shown in for this visitor;
 * anything but fr means "redirect to the prefixed URL". Shared by the
 * marketing pages and the /sales-page-N landing pages.
 *
 * A visitor who has explicitly picked a language via LangSwitcher outranks
 * everything: their own choice keeps winning on every future unprefixed visit
 * (bookmark, logo click, bare domain), not just the page it was made on. An
 * explicit fr pick stays, and skips the Accept-Language guess entirely, which
 * would otherwise second-guess a deliberate pick for a browser whose language
 * isn't French.
 *
 * With no explicit pick recorded yet: always follow the browser's device
 * language, on every visit (not just the first), so a visitor whose
 * OS/browser language changes, or who simply never opened LangSwitcher, keeps
 * landing on the language their device currently reports. This stops the
 * moment they pick a language via LangSwitcher, which records that choice in
 * LOCALE_PREF_COOKIE and takes over permanently.
 *
 * Never for crawlers: they must always see the canonical fr content (Google's
 * own guidance against language/geo auto-redirects breaking crawlability, see
 * isLikelyBot).
 */
function preferredLocaleForUnprefixedVisit(req: NextRequest): Locale {
  if (isLikelyBot(req.headers.get("user-agent"))) return DEFAULT_LOCALE;
  const explicitChoice = req.cookies.get(LOCALE_PREF_COOKIE)?.value;
  const chosen = LOCALES.find((l) => l === explicitChoice);
  if (chosen) return chosen;
  return detectLocaleFromAcceptLanguage(req.headers.get("accept-language"));
}

/**
 * Authentication & Subscription Middleware
 *
 * Protects routes defined in matcher configuration.
 * - Redirects unauthenticated users to /login ONLY for protected routes
 * - Checks subscription status for dashboard access
 * - Redirects users with inactive subscriptions to /pricing
 * - Marketing pages (/, /products, /pricing, /contact, etc.) are ALWAYS accessible without authentication
 *
 * Protected routes are configured below in the matcher array.
 */
export default async function proxy(req: NextRequest) {
  const response = await routeRequest(req);
  // Every page response says whether the visitor's country needs the cookie
  // bar (src/lib/consent-region.ts), so the page knows before it loads. Not on
  // a redirect: some are permanent and cacheable, and must carry no cookie;
  // the page they lead to sets it.
  const isRedirect = response.status >= 300 && response.status < 400;
  // 204: a demo session's fetch bounced by demoExit, not a page either.
  if (!req.nextUrl.pathname.startsWith("/api/") && !isRedirect && response.status !== 204) {
    applyConsentModeCookie(req, response);
    // Where a sign-up comes from: the last referral link or sales page, and
    // the last ad's campaign tags (src/lib/attribution/cookies.ts).
    applyAttributionCookies(req, response, stripLocalePrefix(req.nextUrl.pathname));
  }
  return response;
}

/**
 * The public demo account is read-only. A demo session is recognisable by its
 * token prefix (the cookie IS the session, so a visitor cannot drop it and keep
 * the account), and every write it attempts (an API call, or a server action,
 * which posts to a page) is refused here before any handler runs.
 */
function hasDemoSession(req: NextRequest): boolean {
  const [plain, secure] = sessionCookieNames(process.env.VERCEL_ENV);
  const raw = req.cookies.get(plain)?.value ?? req.cookies.get(secure)?.value;
  if (!raw) return false;
  let token = raw;
  try {
    token = decodeURIComponent(raw);
  } catch {
    // Keep the raw value: it just will not match.
  }
  return token.startsWith(DEMO_TOKEN_PREFIX);
}

function isDemoWrite(req: NextRequest, path: string): boolean {
  if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") return false;
  if (!path.startsWith("/api/") && !req.headers.has("next-action")) return false;
  if (DEMO_WRITE_ALLOWLIST.includes(path)) return false;
  return hasDemoSession(req);
}

/** Where a demo session lives: the demo café's till and dashboard, its storefront, receipts, and the API. */
const DEMO_SCOPE = ["/store/", "/@", "/api/", "/demo", "/go/", "/r/"];

/**
 * A demo session that navigates anywhere else (register, login, the store list,
 * the website) is over: the cookie is dropped and the same URL is served signed
 * out, so "Start free" or a typed /register shows the real sign-up, never the
 * demo account.
 *
 * Only a page load ends it ("end"): the browser says `Sec-Fetch-Mode: navigate`,
 * or sends no fetch metadata at all (an old browser: ended as before). A request
 * the page makes itself with fetch() (`Sec-Fetch-Dest: empty`) gets "bounce":
 * those are the App Router's prefetches and client-side navigations, and Next 16
 * deletes `next-router-prefetch` (with the other flight headers) before this
 * proxy runs, so a prefetch cannot be told from a click. A prefetch must not end
 * the visit: on a desktop the rail's upgrade links (/pricing) are prefetched on
 * the first page, which signed every desktop demo out. So both get an empty 204,
 * which is not a Flight payload: the router drops the prefetch, and turns a click
 * into a full page load, which comes back here as "end". Anything else (an image,
 * a font) is left alone.
 */
function demoExit(req: NextRequest, path: string): "end" | "bounce" | null {
  if (req.method !== "GET") return null;
  if (DEMO_SCOPE.some((prefix) => path === prefix.replace(/\/$/, "") || path.startsWith(prefix))) {
    return null;
  }
  if (!hasDemoSession(req)) return null;
  const prefetch = req.headers.get(RSC_PREFETCH_HEADER) === "1";
  const mode = req.headers.get("sec-fetch-mode");
  if (!prefetch && (mode === null || mode === "navigate")) return "end";
  if (prefetch || req.headers.get("sec-fetch-dest") === "empty") return "bounce";
  return null;
}

async function routeRequest(req: NextRequest): Promise<NextResponse> {
  const path = req.nextUrl.pathname;

  if (isDemoWrite(req, path)) {
    return NextResponse.json({ error: DEMO_READ_ONLY.message, ...DEMO_READ_ONLY }, { status: 403 });
  }

  const exit = demoExit(req, path);
  if (exit === "bounce") {
    return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  }
  if (exit === "end") {
    const out = NextResponse.redirect(req.nextUrl, 307);
    expireSessionCookies(out.cookies, {
      vercelEnv: process.env.VERCEL_ENV,
      appUrl: process.env.NEXT_PUBLIC_APP_URL,
      nodeEnv: process.env.NODE_ENV,
    });
    out.headers.set("Cache-Control", "no-store");
    return out;
  }

  // Generate unique request ID for logging and tracing
  const requestId = crypto.randomUUID();

  // Skip entirely for API routes - they handle authentication internally
  if (path.startsWith("/api/")) {
    const apiResponse = NextResponse.next();
    apiResponse.headers.set("x-request-id", requestId);
    setRequestId(requestId);
    return apiResponse;
  }

  // Resolve locale from the URL (/, /id/*, /en/* — fr is the default/
  // unprefixed market, see docs/STRATEGY.md §3) up front, so the public-route
  // check below matches on the unprefixed path regardless of locale prefix.
  const { locale, basePath } = stripLocalePrefix(path);

  // A deleted marketing page goes to its replacement first — ahead of the
  // resume-redirect below, which would otherwise bounce a signed-in returning
  // visitor to their last app page instead. The answer depends only on the
  // path (never on a cookie), so unlike the redirects below it is safe for a
  // browser or CDN to keep, and it is answered for prefetches too.
  const trimmedBasePath = basePath.length > 1 ? basePath.replace(/\/+$/, "") : basePath;
  const replacement = RETIRED_MARKETING_PATHS.get(trimmedBasePath);
  if (replacement) {
    // Built from scratch (not cloned from req.nextUrl) so nothing of the old
    // URL — its query string, a trailing slash — carries over.
    return NextResponse.redirect(new URL(getLocalizedPath(replacement, locale), req.url), 308);
  }
  const renamed = RENAMED_MARKETING_PATHS.get(trimmedBasePath);
  if (renamed) {
    const target = new URL(getLocalizedPath(renamed, locale), req.url);
    target.search = req.nextUrl.search;
    return NextResponse.redirect(target, 308);
  }

  // Marketing pages are served from src/app/(marketing)/m/[locale]/ (static,
  // the language in the path). That internal address is never a public one:
  // a direct visit goes to the page's real URL.
  const internal = new RegExp(`^/m/(${LOCALES.join("|")})(/.*)?$`).exec(path);
  if (internal) {
    const target = getLocalizedPath(internal[2] || "/", internal[1] as Locale);
    return NextResponse.redirect(new URL(target, req.url), 308);
  }

  // A search landing page exists in ONE language at its own slug
  // (features/marketing/landing/registry.ts): /id/kalkulator-hpp is the page,
  // so the same slug under another prefix (or none) goes there for good. Like
  // the retired paths above, the answer depends only on the path.
  const landingLocale = landingLocaleFor(basePath);
  if (landingLocale && locale !== landingLocale) {
    return NextResponse.redirect(new URL(getLocalizedPath(basePath, landingLocale), req.url), 308);
  }

  // /compare/*, /blog/*, /docs/* are open-ended sets of pages (comparison
  // pages, blog posts, docs guides) — prefix-matched so a new one doesn't
  // require a proxy change, unlike the fixed single-page routes above.
  const isLocalizedMarketingPath =
    landingLocale !== undefined ||
    LOCALIZED_MARKETING_PATHS.has(basePath) ||
    basePath.startsWith("/compare") ||
    basePath.startsWith("/blog/") ||
    basePath.startsWith("/docs");

  // Resolved once, up front: whether this browser presents a Better Auth
  // session cookie at all. In production Better Auth uses the __Secure-
  // prefix. This only ever checks presence (the Edge runtime can't verify a
  // session against the DB) — used below to gate the resume-redirect, and
  // further down to gate protected-route access.
  const [plainSessionCookieName, secureSessionCookieName] = sessionCookieNames(
    process.env.VERCEL_ENV
  );
  const sessionCookie =
    req.cookies.get(plainSessionCookieName) || req.cookies.get(secureSessionCookieName);

  // Resume a signed-in returning visitor straight to their last app page
  // instead of showing marketing content — checked here, before any
  // locale-routing logic below, so it fires on every marketing page (not
  // just "/") and never renders a page only to redirect away from it a
  // moment later (see LastVisitedTracker, which is what keeps these two
  // cookies current; this proxy only ever reads them).
  //
  // Requires an actual session cookie, not just the remember/last-visited
  // preference cookies: those live for 400 days and outlast any real
  // session, so once a session expires (or is revoked) a returning visitor
  // would otherwise get bounced off the marketing homepage into a protected
  // app path they can no longer access, landing on /login instead of ever
  // seeing the page they asked for. Without a live session, resuming can
  // only ever end at /login anyway, so falling through to render the
  // marketing page normally is strictly better.
  //
  // Skipped for prefetches: the App Router warms marketing links (the logo,
  // the footer) from inside the dashboard, and answering a prefetch of "/"
  // with a redirect would quietly fill the router cache for the marketing URL
  // with app content the visitor never asked to navigate to.
  const isPrefetchRequest = req.headers.get(RSC_PREFETCH_HEADER) === "1";
  if (
    isLocalizedMarketingPath &&
    !isPrefetchRequest &&
    !!sessionCookie &&
    !isResumeExemptPath(basePath, req) &&
    !isFromSignedOutOnlyPage(req)
  ) {
    const remember = req.cookies.get(REMEMBER_PREF_COOKIE)?.value;
    const rawLastVisited = req.cookies.get(LAST_VISITED_COOKIE)?.value;
    if (remember === "true" && rawLastVisited) {
      let lastVisited: string | null = null;
      try {
        lastVisited = decodeURIComponent(rawLastVisited);
      } catch {
        lastVisited = null;
      }
      // isResumableAppPath, not just isSafeRedirectTarget: "starts with /" is
      // satisfied just as happily by a store that was sold last month or a
      // section deleted in a refactor, and either one turns "open the app"
      // into a 404. Cookies outlive routes — the shape has to be re-checked
      // against the routes that exist today, every time.
      if (lastVisited && isResumableAppPath(lastVisited)) {
        return markRedirectUncacheable(NextResponse.redirect(new URL(lastVisited, req.url)));
      }
    }
  }

  // Create a response object to modify headers later if needed
  const response = NextResponse.next();

  // Set request ID in response headers (works in Edge Runtime)
  // This allows request ID to be accessed in API routes and other handlers
  response.headers.set("x-request-id", requestId);

  // Try to set in global context (only works in Node.js runtime, not Edge Runtime)
  // This is safe - setRequestId checks if global is available
  setRequestId(requestId);

  // PUBLIC ROUTES - Always accessible without authentication
  // Marketing pages and auth pages should never be blocked
  const publicRoutes = [
    "/", // Home page
    "/products",
    "/pricing",
    "/contact",
    "/demo", // the no-login demo's entry (src/app/demo/[target]/route.ts)
    "/about",
    "/partners",
    "/careers",
    "/press",
    "/blog", // /blog/* posts too, via startsWith
    "/docs", // /docs/* guides too, via startsWith
    "/build-with-us",
    "/changelog",
    "/compare", // /compare/* comparison pages
    "/og/", // share images for marketing pages, src/app/og/
    "/terms",
    "/privacy",
    "/gdpr",
    "/cookie-policy",
    "/refund-policy",
    "/login",
    "/register",
    "/checkout/success",
    "/checkout/failed",
    // The setup wizard. The proxy lets it through, and the page does its own
    // session check: src/app/(app)/onboarding/page.tsx sends a signed-out
    // visitor to /login?callbackUrl=/onboarding itself.
    "/onboarding",
    // "Check your email" after an email signup. The new account has no session
    // until the verification link is clicked, so this page has to be public or
    // the visitor is bounced to /login instead of being told to check their
    // inbox. It only shows the address from its own ?email= and a resend button.
    "/verify-email-sent",
    "/forgot-password",
    "/reset-password",
    // Emailed store-ownership invite. Public on purpose: a recipient with no
    // account (or not signed in) must SEE what they're being handed and get
    // sign-in / sign-up options with the link preserved, rather than being
    // bounced to a bare /login. The token in the URL is the credential; the
    // page and its API routes enforce everything else themselves.
    "/transfer-ownership",
    // Emailed staff sign-in invite — same reasoning as above: the invitee has
    // no session yet, and the page/API routes verify the token themselves.
    "/staff-invite",
    // Emailed referral-partner invitation: same again (sign up, then accept).
    "/partner-invite",
    // A newsletter's footer link. Readers have no account at all (sign-ups,
    // leads) or aren't signed in; the signed token in the URL is the only gate.
    "/newsletter/unsubscribe",
  ];

  // Check if current path is a public route — matched against basePath so
  // /id/about and /en/pricing are recognized the same as /about and /pricing.
  const isPublicRoute =
    landingLocale !== undefined ||
    publicRoutes.some((route) => {
      if (route === "/") {
        return basePath === "/";
      }
      return basePath.startsWith(route);
    });

  // Also allow public storefront routes which start with /@
  const isStorefrontRoute = basePath.startsWith("/@");

  // Public digital receipt page (/r/[orderId]) — same trust model as
  // storefront routes: an unguessable cuid is the only gate, no session
  // required. This is the page the customer-facing WhatsApp receipt link
  // and the POS/storefront "View Receipt" actions point to.
  const isReceiptRoute = basePath.startsWith("/r/");

  // The /sales-page-N landing pages (static HTML, see src/lib/sales-pages.ts)
  // are public and come in the marketing site's languages: an unprefixed
  // visit goes to the visitor's language exactly like a marketing page, and
  // /en/… and /id/… stay put. The rewrites in next.config.ts then serve each
  // URL from its file. Never resumed into the app (they are not in
  // LOCALIZED_MARKETING_PATHS), so a signed-in team member checking an ad
  // sees the page.
  if (isSalesPagePath(basePath)) {
    if (locale === DEFAULT_LOCALE) {
      // ?lang= names the language outright (the admin report's "open" links,
      // the old file URLs' redirect). Nothing is stored: a one-off look, like
      // a sign-up button's ?lang=. The page drops it from the address bar.
      const asked = req.nextUrl.searchParams.get("lang");
      const preferred = LOCALES.find((l) => l === asked) ?? preferredLocaleForUnprefixedVisit(req);
      if (preferred !== DEFAULT_LOCALE) {
        const redirectUrl = req.nextUrl.clone();
        redirectUrl.pathname = getLocalizedPath(basePath, preferred);
        redirectUrl.searchParams.delete("lang");
        return markRedirectUncacheable(NextResponse.redirect(redirectUrl));
      }
    }
    return response;
  }

  // If it's a public route, storefront route, or receipt route, allow access
  // without authentication — attaching/rewriting for locale first.
  if (isPublicRoute || isStorefrontRoute || isReceiptRoute) {
    if (!isLocalizedMarketingPath) {
      return response;
    }
    // The pages take their language from the rewritten path (below); the
    // header still travels with the request for any server code that reads it.
    const localizedRequestHeaders = new Headers(req.headers);
    localizedRequestHeaders.set(LOCALE_HEADER, locale);
    localizedRequestHeaders.set("x-request-id", requestId);

    if (locale === DEFAULT_LOCALE) {
      // A French landing page has no other language to send anyone to.
      const preferred = landingLocale ? DEFAULT_LOCALE : preferredLocaleForUnprefixedVisit(req);
      if (preferred !== DEFAULT_LOCALE) {
        const redirectUrl = req.nextUrl.clone();
        redirectUrl.pathname = getLocalizedPath(basePath, preferred);
        // Decided per visitor (language cookie, then Accept-Language), so no
        // shared cache may hand one visitor's redirect to the next.
        return markRedirectUncacheable(NextResponse.redirect(redirectUrl));
      }
    }
    // Every language is rewritten to the internal locale segment the pages
    // live in (`/pricing` → `/m/fr/pricing`, `/id/pricing` → `/m/id/pricing`):
    // the browser keeps the public URL, and the page reads its language from
    // the route, so it can be prerendered.
    return NextResponse.rewrite(marketingRewriteUrl(req, locale, basePath), {
      request: { headers: localizedRequestHeaders },
    });
  }

  // PROTECTED ROUTES - Require authentication
  // If no token and trying to access protected route, redirect to login
  if (!sessionCookie) {
    const loginUrl = new URL("/login", req.url);
    // Preserve the original URL as callbackUrl so user can return after login.
    // The real query string travels with it (a deep link into a filtered view
    // is worth keeping) minus `_rsc` — that value is a hash of the RSC request
    // that happened to trip this redirect, and echoing it back into a URL the
    // browser will later navigate to as HTML makes Next treat a page request
    // as a stale Flight request.
    const callbackParams = new URLSearchParams(req.nextUrl.search);
    callbackParams.delete(RSC_UNION_QUERY);
    const callbackQuery = callbackParams.toString();
    loginUrl.searchParams.set("callbackUrl", callbackQuery ? `${path}?${callbackQuery}` : path);

    // An RSC navigation needs nothing else from us: it re-requests /login with
    // the RSC header still attached (fetch keeps headers across a same-origin
    // redirect), /login is a real App Router page, so a Flight payload comes
    // back and the navigation stays soft. What breaks that is a cached or
    // dirty redirect, both handled above — see markRedirectUncacheable for why
    // there is no RSC-specific redirect header to set in Next 16.
    return markRedirectUncacheable(NextResponse.redirect(loginUrl));
  }
  return response;
}

/**
 * Middleware matcher configuration
 *
 * List all routes that should be checked by middleware.
 * - Public routes (marketing pages) are handled in middleware logic above
 * - Protected routes require authentication
 * - API routes are excluded (they handle auth internally)
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - sw.js (service worker — must be fetchable by anonymous storefront
     *   visitors too, or registration fails for anyone without a session
     *   cookie, breaking PWA installability and push notifications)
     * - manifest.webmanifest (PWA manifest, same reasoning)
     * - offline.html (public/offline.html, the service worker's offline
     *   fallback page). It MUST stay anonymously fetchable: the SW precaches
     *   it at install time, and install runs on the storefront too, where
     *   there is no session cookie. Auth-redirect it and every install would
     *   cache the /login page under the name "offline.html" and show a login
     *   screen the moment the wifi drops mid-shift)
     * - sitemap.xml, robots.txt (Next.js-generated from src/app/sitemap.ts
     *   and robots.ts — crawlers don't carry a session cookie, so these
     *   must never hit the auth-redirect below)
     * - llms.txt (public/llms.txt, same crawler-facing reasoning)
     * - .well-known (assetlinks.json for the Android app — Android's verifier
     *   fetches it anonymously; a login redirect breaks the app association)
     * - sales-pages/ (the files behind the /sales-page-N landing pages:
     *   their HTML, tracker.js and lang-switch.js, fetched by anonymous
     *   visitors from ads; see src/lib/sales-pages.ts. The /sales-page-N
     *   URLs themselves do come through here, for their language redirect.)
     * - templates/ (public/templates: the free workbooks and forms of the
     *   search landing pages, downloaded without an account)
     * - public files (images, etc.)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sw.js|offline.html|manifest.webmanifest|sitemap.xml|robots.txt|llms.txt|\\.well-known|sales-pages/|templates/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|txt|xml)$).*)",
    /*
     * API calls are skipped above, EXCEPT those carrying a public-demo session
     * (its token starts with "demo_", see src/lib/demo/): those come through
     * so isDemoWrite() can refuse every write. One entry per cookie name the
     * session can have (plain / __Secure-, production / preview prefix);
     * matcher entries must be literals, so they cannot be generated.
     */
    {
      source: "/api/:path*",
      has: [{ type: "cookie", key: "better-auth.session_token", value: "demo_.*" }],
    },
    {
      source: "/api/:path*",
      has: [{ type: "cookie", key: "__Secure-better-auth.session_token", value: "demo_.*" }],
    },
    {
      source: "/api/:path*",
      has: [{ type: "cookie", key: "epidom-preview.session_token", value: "demo_.*" }],
    },
    {
      source: "/api/:path*",
      has: [{ type: "cookie", key: "__Secure-epidom-preview.session_token", value: "demo_.*" }],
    },
  ],
};
