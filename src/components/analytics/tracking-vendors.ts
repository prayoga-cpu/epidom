/**
 * Consent-gated loading of the Google Analytics and Meta Pixel scripts.
 *
 * Nothing here runs on the server. The inline stubs in the two *-script.tsx
 * components define window.gtag / window.fbq without any network request; the
 * vendor scripts themselves (gtag.js, fbevents.js) are only inserted by
 * enable*() below, which the consent bridges call once the matching consent
 * exists: at page load when it is already saved, or the moment it is granted.
 * disable*() is the withdrawal path.
 *
 * Every function is idempotent, so calling sync on every consent event (and on
 * mount) is safe.
 */

import { hasAnalyticsConsent, hasMarketingConsent } from "@/lib/cookie-consent";
import { sendTrackingEvent, sitePageContext } from "@/lib/tracking-events";

// Not secrets: both IDs are visible in every page's network requests. Hardcoded
// fallbacks keep tracking working when the env var is missing on the host (.env
// is gitignored and never deploys); the env vars override them.
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-S7DYSLM84X";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1821676715464709";

const GTAG_SCRIPT_SRC = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
const FBEVENTS_SCRIPT_SRC = "https://connect.facebook.net/en_US/fbevents.js";
const GTAG_SCRIPT_ID = "epidom-gtag-js";
const FBEVENTS_SCRIPT_ID = "epidom-fbevents-js";

/** Google Analytics (GA4): the measurement cookies it sets on this site's domain. */
const GA_COOKIE = /^(_ga|_ga_.+|_gid|_gat|_gat_.+)$/;
/** Meta Pixel: the first-party cookies it sets on this site's domain. */
const META_COOKIE = /^(_fbp|_fbc)$/;

// The stubs are typed loosely on purpose: analytics.ts already declares a narrower
// `Window.gtag` for its own call sites, and these need `gtag("js", new Date())`.
type LooseFn = (...args: unknown[]) => void;
type Fbq = LooseFn & { callMethod?: LooseFn; queue: unknown[]; loaded?: boolean; push?: unknown };
type TrackingWindow = {
  dataLayer?: unknown[];
  gtag?: LooseFn;
  fbq?: Fbq;
  _fbq?: unknown;
  // `ga-disable-<id>` flags
  [key: string]: unknown;
};

const w = (): TrackingWindow => window as unknown as TrackingWindow;

// Module state, not persisted: a reload starts from "not configured" and the
// scripts are looked up in the DOM, so they are still never inserted twice.
let gaConfigured = false;
let metaInitialised = false;
let metaRevoked = false;

/** Test hook: forget what this module has done in the current page. */
export function resetTrackingVendorState(): void {
  pendingScripts.clear();
  gaConfigured = false;
  metaInitialised = false;
  metaRevoked = false;
  resetEngagement();
}

/** Scripts waiting for the visitor (by id), so two calls before then insert one. */
const pendingScripts = new Set<string>();

/**
 * How long after the page's `load` event the vendor scripts wait for a visitor
 * who has not touched the page yet. A visitor who leaves sooner without a tap,
 * a key or a scroll is not counted by Google Analytics or the Meta Pixel (the
 * site's own log, tracking-events.ts, still is): accepted by the owner
 * 2026-12-08 for a faster first screen.
 */
export const ENGAGEMENT_FALLBACK_MS = 5000;

/**
 * What counts as the visitor using the page (a click on the consent bar is
 * one). Taps, keys and the wheel are caught anywhere (capture); `scroll` only
 * when the page itself scrolls (it bubbles to window from the document, not
 * from an element): a carousel or tab strip that scrolls itself on mount is
 * not a visitor.
 */
const ENGAGEMENT_EVENTS: ReadonlyArray<[string, AddEventListenerOptions]> = [
  ["pointerdown", { capture: true, passive: true }],
  ["keydown", { capture: true, passive: true }],
  ["touchstart", { capture: true, passive: true }],
  ["wheel", { capture: true, passive: true }],
  ["scroll", { passive: true }],
];

let engaged = false;
let waiting: Array<() => void> = [];
let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
let stopListening: (() => void) | undefined;

function runWaiting(): void {
  engaged = true;
  stopListening?.();
  stopListening = undefined;
  if (fallbackTimer !== undefined) clearTimeout(fallbackTimer);
  fallbackTimer = undefined;
  const tasks = waiting;
  waiting = [];
  if (tasks.length === 0) return;
  const run = () => tasks.forEach((task) => task());
  // At the next idle moment, so the ~390 KB of vendor JavaScript does not land
  // in the middle of the tap or scroll that released it. Safari has no
  // requestIdleCallback: it runs at once.
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(run, { timeout: 2000 });
  } else {
    run();
  }
}

/** Listens from the moment this module runs (hydration), so an early tap still counts. */
function listenForEngagement(): void {
  if (typeof window === "undefined" || engaged || stopListening) return;
  const onEngage = () => runWaiting();
  for (const [type, options] of ENGAGEMENT_EVENTS) window.addEventListener(type, onEngage, options);
  stopListening = () => {
    for (const [type, options] of ENGAGEMENT_EVENTS) window.removeEventListener(type, onEngage, options);
  };
}

function resetEngagement(): void {
  stopListening?.();
  stopListening = undefined;
  if (fallbackTimer !== undefined) clearTimeout(fallbackTimer);
  fallbackTimer = undefined;
  engaged = false;
  waiting = [];
  listenForEngagement();
}

listenForEngagement();

/** Starts the fallback clock: ENGAGEMENT_FALLBACK_MS after `load` (now, if it already fired). */
function startFallback(): void {
  if (fallbackTimer !== undefined) return;
  const arm = () => {
    if (engaged || fallbackTimer !== undefined) return;
    const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
    const sinceLoad = nav && nav.loadEventEnd > 0 ? performance.now() - nav.loadEventEnd : 0;
    fallbackTimer = setTimeout(runWaiting, Math.max(0, ENGAGEMENT_FALLBACK_MS - sinceLoad));
  };
  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm, { once: true });
}

/**
 * Runs `task` once the visitor has used the page (a tap, a key, a scroll) or
 * ENGAGEMENT_FALLBACK_MS after the page loaded, whichever comes first; at once
 * when that already happened. The vendor scripts are ~390 KB of JavaScript
 * (gtag.js, fbevents.js and Meta's config) plus a facebook.com cookie: loaded
 * with the page they slowed the first screen and cost Lighthouse's Best
 * Practices the third-party-cookie check (2026-12). The stubs queue every call
 * meanwhile, so nothing is lost for a visitor who stays: the config, the
 * PageView and any event fire when the script arrives.
 */
function whenVisitorEngages(task: () => void): void {
  if (engaged) {
    task();
    return;
  }
  waiting.push(task);
  listenForEngagement();
  startFallback();
}

/**
 * Inserts a vendor script once, when the visitor engages (whenVisitorEngages),
 * and only if the consent it needs (`stillWanted`) is still there by then: a
 * choice withdrawn in the meantime requests nothing.
 */
function injectScriptOnce(id: string, src: string, stillWanted: () => boolean): void {
  const present = () =>
    Boolean(document.getElementById(id) || document.querySelector(`script[src="${src}"]`));
  if (present() || pendingScripts.has(id)) return;
  pendingScripts.add(id);
  whenVisitorEngages(() => {
    pendingScripts.delete(id);
    if (present() || !stillWanted()) return;
    const script = document.createElement("script");
    script.id = id;
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  });
}

/** Same shape as the inline stub: queues calls, makes no network request. */
function ensureGtagStub(): void {
  const win = w();
  win.dataLayer = win.dataLayer || [];
  if (typeof win.gtag === "function") return;
  win.gtag = function gtag() {
    // gtag.js reads `arguments` objects off the dataLayer, not arrays.
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer!.push(arguments);
  };
  win.gtag("js", new Date());
}

/** Same shape as Meta's own stub, minus the script insertion. */
function ensureFbqStub(): void {
  const win = w();
  if (win.fbq) return;
  const n = function () {
    // eslint-disable-next-line prefer-rest-params
    if (n.callMethod) n.callMethod.apply(n, arguments as unknown as unknown[]);
    // eslint-disable-next-line prefer-rest-params
    else n.queue.push(arguments);
  } as unknown as Fbq;
  if (!win._fbq) win._fbq = n;
  n.push = n;
  n.loaded = true;
  n.queue = [];
  win.fbq = n;
}

/**
 * Best-effort delete of first-party cookies by name. A cookie is only removed by
 * a Set-Cookie that names the same domain and path it was created with, and GA
 * scopes its cookies to the registrable domain (.epidom.fr), so every parent
 * domain of the host is tried, plus the host-only form. Cookies a vendor sets on
 * its own domain (Meta's `fr`, Google's) are out of reach for the site.
 */
export function deleteCookiesMatching(
  matcher: RegExp,
  hostname: string = window.location.hostname
): void {
  const names = document.cookie
    .split(";")
    .map((pair) => pair.split("=")[0].trim())
    .filter((name) => name && matcher.test(name));
  if (names.length === 0) return;

  const labels = hostname.split(".");
  const domains: Array<string | null> = [null, hostname];
  // Stop before the last label so a bare TLD is never attempted.
  for (let i = 0; i < labels.length - 1; i++) domains.push(`.${labels.slice(i).join(".")}`);

  for (const name of names) {
    for (const domain of domains) {
      document.cookie =
        `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; path=/` +
        (domain ? `; domain=${domain}` : "");
    }
  }
}

export function enableGoogleAnalytics(): void {
  if (typeof window === "undefined") return;
  ensureGtagStub();
  w()[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  injectScriptOnce(GTAG_SCRIPT_ID, GTAG_SCRIPT_SRC, hasAnalyticsConsent);
  if (!gaConfigured) {
    w().gtag!("config", GA_MEASUREMENT_ID);
    gaConfigured = true;
  }
}

export function disableGoogleAnalytics(): void {
  if (typeof window === "undefined") return;
  // Google's documented opt-out switch: honoured by gtag.js from the next hit on,
  // including its automatic ones (scroll, outbound clicks), which do not go
  // through trackEvent() and so are not covered by its consent check.
  w()[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  deleteCookiesMatching(GA_COOKIE);
}

export function enableMetaPixel(): void {
  if (typeof window === "undefined") return;
  ensureFbqStub();
  const fbq = w().fbq!;
  if (metaRevoked) {
    fbq("consent", "grant");
    metaRevoked = false;
  }
  if (!metaInitialised) {
    fbq("init", META_PIXEL_ID);
    fbq("track", "PageView");
    metaInitialised = true;
    // The first-party copy for /admin/pixel. Only this first PageView: the ones
    // fbevents.js sends by itself on client-side navigation don't pass here.
    sendTrackingEvent({ kind: "PIXEL", name: "PageView", ...sitePageContext() });
  }
  injectScriptOnce(FBEVENTS_SCRIPT_ID, FBEVENTS_SCRIPT_SRC, hasMarketingConsent);
}

export function disableMetaPixel(): void {
  if (typeof window === "undefined") return;
  if (typeof w().fbq === "function") {
    w().fbq!("consent", "revoke");
    metaRevoked = true;
  }
  deleteCookiesMatching(META_COOKIE);
}

/** Make Google Analytics match the saved analytics consent. */
export function syncGoogleAnalytics(): void {
  if (hasAnalyticsConsent()) enableGoogleAnalytics();
  else disableGoogleAnalytics();
}

/** Make the Meta Pixel match the saved marketing consent. */
export function syncMetaPixel(): void {
  if (hasMarketingConsent()) enableMetaPixel();
  else disableMetaPixel();
}
