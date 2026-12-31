"use client";

import { memo } from "react";
import Link from "next/link";
import { useI18n } from "@/components/lang/i18n-provider";
import { MarketFlag } from "@/components/market-flag";
import { LANGUAGE_OPTIONS, rememberLocaleChoice } from "@/components/lang/language-options";
import { landingLinksFor } from "@/features/marketing/landing/registry";
import { trackEvent } from "@/lib/analytics";
import {
  PRIONATION_BOOKING_URL,
  SUPPORT_EMAIL_DISPLAY,
  SUPPORT_MAILTO,
  getWhatsAppOptions,
  whatsappHref,
} from "@/lib/constants/contact";
import { openCookieSettings } from "@/lib/cookie-consent";
import { getLocalizedPath } from "@/lib/i18n-routing";
import { APP_VERSION } from "@/lib/version";
import { MailIcon, WhatsAppIcon } from "./contact-icons";
import { Container } from "./container";
import { FooterDownloads } from "./footer-downloads";
import { FooterScene } from "./footer-scene";
import { EpidomLogo } from "./epidom-logo";
import { NewsletterSignup } from "./newsletter-signup";

// Instagram only — no other social accounts are actively maintained.
const SOCIAL = [
  {
    label: "Instagram",
    href: "https://instagram.com/epidom.fr",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
] as const;

export const SiteFooter = memo(function SiteFooter() {
  const { t, locale } = useI18n();
  const waOptions = getWhatsAppOptions(locale);

  return (
    <footer
      role="contentinfo"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.07)",
        padding: "0 0 40px",
        background: "linear-gradient(180deg, var(--epi-navy-900) 0%, var(--epi-navy-950) 100%)",
        position: "relative",
        overflow: "hidden",
        fontFamily: "var(--epi-font-body)",
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          left: "50%",
          bottom: "-600px",
          transform: "translateX(-50%)",
          background: "radial-gradient(circle, rgba(217,174,59,0.12), transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="relative z-10">
        <NewsletterSignup />
      </div>

      <Container maxWidth="7xl" className="relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Top grid */}
        <div
          className="grid grid-cols-2 gap-8 pb-16 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)]"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            paddingTop: 56,
          }}
        >
          {/* Brand */}
          <div>
            <EpidomLogo size={34} />
            <p
              style={{
                color: "rgba(251,249,228,0.52)",
                fontSize: 14,
                maxWidth: 240,
                lineHeight: 1.65,
                marginTop: 18,
                marginBottom: 28,
              }}
            >
              {t("footer.tagline")}
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {SOCIAL.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    display: "flex",
                    width: 36,
                    height: 36,
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.10)",
                    color: "rgba(251,249,228,0.42)",
                    transition: "all 0.15s ease",
                    textDecoration: "none",
                  }}
                  className="hover:border-white/25 hover:bg-white/5 hover:text-white/80"
                >
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Product */}
          <FooterCol
            heading={t("footer.colProduct")}
            links={[
              { label: t("footer.linkHome"), href: getLocalizedPath("/", locale) },
              { label: t("footer.linkProducts"), href: getLocalizedPath("/products", locale) },
              { label: t("footer.linkPricing"), href: getLocalizedPath("/pricing", locale) },
              { label: t("footer.linkCompare"), href: getLocalizedPath("/compare", locale) },
              { label: t("footer.linkContact"), href: getLocalizedPath("/contact", locale) },
              { label: t("footer.linkDocs"), href: getLocalizedPath("/docs", locale) },
              { label: t("footer.linkChangelog"), href: getLocalizedPath("/changelog", locale) },
            ]}
          />

          {/* Guides & tools: this language's search landing pages (calculators,
              POS by business type, features). Labels come from the light
              registry, not the pages' content. */}
          <FooterCol
            heading={t("landing.view.tools")}
            links={landingLinksFor(locale).map((link) => ({
              label: link.label,
              href: getLocalizedPath(`/${link.slug}`, locale),
            }))}
          />

          {/* Company */}
          <FooterCol
            heading={t("footer.colCompany")}
            links={[
              { label: t("footer.linkAbout"), href: getLocalizedPath("/about", locale) },
              { label: t("footer.linkBlog"), href: getLocalizedPath("/blog", locale) },
              { label: t("footer.linkCareers"), href: getLocalizedPath("/careers", locale) },
              { label: t("footer.linkPress"), href: getLocalizedPath("/press", locale) },
              { label: t("footer.linkPartners"), href: getLocalizedPath("/partners", locale) },
              {
                label: t("footer.linkBuildWithUs"),
                href: getLocalizedPath("/build-with-us", locale),
              },
            ]}
          />

          {/* Legal */}
          <FooterCol
            heading={t("footer.colLegal")}
            links={[
              { label: t("footer.linkTerms"), href: getLocalizedPath("/terms", locale) },
              { label: t("footer.linkPrivacy"), href: getLocalizedPath("/privacy", locale) },
              { label: t("footer.linkRefunds"), href: getLocalizedPath("/refund-policy", locale) },
              { label: t("footer.linkCookies"), href: getLocalizedPath("/cookie-policy", locale) },
              { label: t("footer.linkGdpr"), href: getLocalizedPath("/gdpr", locale) },
            ]}
            extra={
              // Withdrawing consent has to be as easy as giving it: this reopens
              // the consent bar on the visitor's saved choice, from any page.
              // min-h-11 (44px) is the touch target; -my-2 keeps the column rhythm.
              <button
                type="button"
                onClick={openCookieSettings}
                style={linkStyle}
                className="-my-2 inline-flex min-h-11 cursor-pointer items-center text-left hover:text-[rgba(251,249,228,0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--epi-gold-500)]"
              >
                {t("footer.manageCookies")}
              </button>
            }
          />

          {/* Contact */}
          <div>
            <h4
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--epi-gold-500)",
                fontWeight: 700,
                marginBottom: 20,
              }}
            >
              {t("footer.contact")}
            </h4>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <li>
                <ContactRow icon={<MailIcon className="size-3.5" />}>
                  <Link
                    href={SUPPORT_MAILTO}
                    style={linkStyle}
                    className="hover:text-[rgba(251,249,228,0.9)]"
                  >
                    {SUPPORT_EMAIL_DISPLAY}
                  </Link>
                </ContactRow>
              </li>
              {waOptions.map((opt) => (
                <li key={opt.number}>
                  <ContactRow icon={<WhatsAppIcon className="size-3.5" />}>
                    <Link
                      href={whatsappHref(opt.number)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={linkStyle}
                      className="hover:text-[rgba(251,249,228,0.9)]"
                    >
                      WhatsApp
                      {waOptions.length > 1 ? (
                        <>
                          {" "}
                          <MarketFlag market={opt.market} />
                        </>
                      ) : null}
                    </Link>
                  </ContactRow>
                </li>
              ))}
              <li>
                <ContactRow icon={<PinIcon />}>
                  <span style={{ fontSize: 14, color: "rgba(251,249,228,0.5)" }}>
                    {t("footer.address")}
                  </span>
                </ContactRow>
              </li>
              <li>
                <ContactRow icon={<CalendarIcon />}>
                  <Link
                    href={PRIONATION_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("cta_click", {
                        event_category: "engagement",
                        event_label: "footer_meet_us",
                      })
                    }
                    style={linkStyle}
                    className="hover:text-[rgba(251,249,228,0.9)]"
                  >
                    {t("footer.meetUs")}
                  </Link>
                </ContactRow>
              </li>
            </ul>
          </div>
        </div>

        {/* Downloads: one way, the web app (PWA), from any device. */}
        <FooterDownloads />
      </Container>

      {/* The illustration and the large wordmark run edge to edge, outside the container. */}
      <FooterScene tagline={t("footer.sceneTagline")} />

      <Container maxWidth="7xl" className="relative z-10 px-4 sm:px-6 lg:px-8">
        {/* PRIONATION credit */}
        <div className="my-4 md:mb-7" style={{ display: "flex", justifyContent: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.03)",
              padding: "8px 16px",
            }}
          >
            <span style={{ fontSize: 11, letterSpacing: "0.1em", color: "rgba(255,255,255,0.32)" }}>
              {t("footer.infrastructuredBy")}
            </span>
            <Link
              href={`https://www.prionation.io/${locale === "fr" || locale === "id" ? locale : "en"}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "var(--epi-gold-400)",
                textDecoration: "none",
              }}
              className="transition-opacity hover:opacity-75"
            >
              <span>PRIONATION.io</span>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px 24px",
            borderTop: "1px solid rgba(255,255,255,0.07)",
            paddingTop: 20,
            fontSize: 12,
            letterSpacing: "0.04em",
            color: "rgba(255,255,255,0.28)",
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
            {t("footer.rights")}
            <Link
              href={getLocalizedPath("/changelog", locale)}
              style={{ ...linkStyle, fontSize: 12 }}
              className="hover:text-[rgba(251,249,228,0.9)]"
            >
              {`v${APP_VERSION}`}
            </Link>
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px" }}>
            {[
              { label: t("footer.linkTerms"), href: getLocalizedPath("/terms", locale) },
              { label: t("footer.linkPrivacy"), href: getLocalizedPath("/privacy", locale) },
              { label: t("footer.linkRefunds"), href: getLocalizedPath("/refund-policy", locale) },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{ color: "inherit", textDecoration: "none" }}
                className="hover:text-white/55"
              >
                {l.label}
              </Link>
            ))}
            <span>epidom.fr</span>
          </div>
          {/* Plain links to each language's home page. The header switcher is a
              button that only renders its options once opened, so without these
              a crawler finds /id and /en through hreflang alone. A full page
              load, after remembering the pick like the switcher does, so the
              proxy doesn't send the visitor straight back. */}
          <nav aria-label={t("footer.languages")} style={{ display: "flex", gap: "0 14px" }}>
            {LANGUAGE_OPTIONS.map((opt) => (
              <a
                key={opt.value}
                href={getLocalizedPath("/", opt.value)}
                hrefLang={opt.value}
                lang={opt.value}
                aria-current={opt.value === locale ? "true" : undefined}
                onClick={() => rememberLocaleChoice(opt.value)}
                style={{ color: "inherit", textDecoration: "none" }}
                className="inline-flex min-h-10 items-center hover:text-white/55 aria-[current=true]:text-white/55"
              >
                {opt.label}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
});

const linkStyle: React.CSSProperties = {
  fontSize: 14,
  color: "rgba(251,249,228,0.5)",
  textDecoration: "none",
  transition: "color 0.12s",
};

function FooterCol({
  heading,
  links,
  extra,
}: {
  heading: string;
  links: { label: string; href: string }[];
  /** A last list item that is an action rather than a link. */
  extra?: React.ReactNode;
}) {
  return (
    <div>
      <h4
        style={{
          fontSize: 10,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--epi-gold-500)",
          fontWeight: 700,
          marginBottom: 20,
        }}
      >
        {heading}
      </h4>
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} style={linkStyle} className="hover:text-[rgba(251,249,228,0.9)]">
              {l.label}
            </Link>
          </li>
        ))}
        {extra && <li>{extra}</li>}
      </ul>
    </div>
  );
}

function ContactRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
      <span style={{ marginTop: 2, color: "rgba(217,174,59,0.65)", flexShrink: 0 }}>{icon}</span>
      {children}
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
