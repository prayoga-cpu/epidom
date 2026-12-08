import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/features/marketing/shared/components/site-header";
import { SiteFooter } from "@/features/marketing/shared/components/site-footer";
import { Suspense } from "react";
import Script from "next/script";
import type { Locale } from "@/components/lang/i18n-provider";
import { MarketingI18nProvider } from "@/components/lang/marketing-i18n-provider";
import { CookieConsentBar } from "@/features/marketing/shared/components/cookie-consent-bar";
import { ReferralBanner } from "@/features/referrals/components/referral-banner";
import { RevealRoot } from "@/features/marketing/shared/components/reveal-root";
import { ErrorBoundary } from "@/components/error-boundary";
import { LoadingPage } from "@/features/loading/loading-page";
import {
  WebsiteStructuredData,
  OrganizationStructuredData,
} from "@/components/seo/structured-data";
import { LOCALES, DEFAULT_LOCALE } from "@/lib/i18n-routing";
import { Inter, Instrument_Serif } from "next/font/google";

/**
 * The marketing site's two typefaces (the type rules are in globals.css,
 * "Marketing typography"): Inter for everything, headings included;
 * Instrument Serif for the few warm accent words (.epi-script, the hero
 * tagline). The app and the storefronts keep their own fonts: these are scoped
 * to .epidom-dark-page.
 *
 * `subsets` is the list of files to PRELOAD, not the list the page can use:
 * the stylesheet carries every subset's @font-face, and a browser fetches
 * latin-ext by unicode-range the moment a page shows one of its letters (œ, Œ).
 * Preloading it on every page cost two extra font requests that competed with
 * the stylesheet. Instrument Serif is only ever set in italic, so its upright
 * face is not declared at all. 8 preloads per page became 4.
 *
 * Inter is the weight axis only. Its optical-size axis (`axes: ["opsz"]`, a
 * display cut for large headings) made the one preloaded file 134 KB instead
 * of ~48 KB; preloaded at high priority next to the hero photo, the fonts held
 * the photo back on a slow phone (Lighthouse 2026-12: 383 KB of fonts before a
 * 19 KB photo). Headings keep Inter's text cut.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

/**
 * The marketing site lets people zoom. The root layout locks the viewport
 * (`maximumScale: 1, userScalable: false`) for the app's till and dashboard;
 * on a public website that blocks anyone who needs to enlarge the text, and
 * Lighthouse fails the page for it (accessibility). Every other viewport field
 * (width, initial scale, safe-area fit, theme colour) still comes from the root.
 * Every marketing input is 16 px on a phone, or iOS would zoom into it on focus.
 */
export const viewport: Viewport = {
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  title: "Epidom",
  description:
    "Epidom — a menu page, online orders and a POS cashier for F&B businesses. Storefront free forever; POS with a 14-day free trial.",
  generator: "Next.js",
};

/**
 * The three site languages, prerendered. The proxy rewrites every public
 * marketing URL to this segment (`/pricing` → `/m/fr/pricing`, `/id/pricing`
 * → `/m/id/pricing`), so the language comes from the path, not a request
 * header, and every marketing page can be static (served from the CDN)
 * instead of rendered on each request. `/m/*` itself is never a public URL:
 * the proxy sends direct visits to the real address.
 */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const dynamicParams = false;

function toLocale(value: string): Locale {
  return (LOCALES as readonly string[]).includes(value) ? (value as Locale) : DEFAULT_LOCALE;
}

export default async function LandingLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const initialLocale = toLocale((await params).locale);

  return (
    <div
      lang={initialLocale}
      className={`${inter.variable} ${instrumentSerif.variable} epidom-dark-page overflow-x-clip`}
      style={{ fontFamily: "var(--epi-font-body)" }}
    >
      {/* Sets <html lang> (the root layout can't). next/script, not a raw <script>:
          React 19 warns on a script tag rendered in a client component. The
          wrapper div above already carries lang for the content itself. */}
      <Script id="set-html-lang" strategy="afterInteractive">
        {`document.documentElement.lang=${JSON.stringify(initialLocale)}`}
      </Script>
      <ErrorBoundary>
        <Suspense fallback={<LoadingPage />}>
          <MarketingI18nProvider locale={initialLocale}>
            <SiteHeader />
            {/* The one <main> landmark of every marketing page: pages wrap their own
                content in a <div>, never a second <main>. */}
            <main>{children}</main>
            <SiteFooter />
            <CookieConsentBar />
            {/* "Bob's referral: 10% off" for a visitor who came through a partner's link. */}
            <ReferralBanner />
            {/* Scroll reveal for every [data-reveal] element (see reveal-root.tsx). */}
            <RevealRoot />
          </MarketingI18nProvider>
        </Suspense>
      </ErrorBoundary>
      {/* After the content: search engines read JSON-LD anywhere in the page,
          and before the header these 1.4 KB sat between the browser and the
          hero photo on every page (Lighthouse 2026-12). */}
      <WebsiteStructuredData locale={initialLocale} />
      <OrganizationStructuredData locale={initialLocale} />
    </div>
  );
}
