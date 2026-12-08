"use client";

import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { INTL_LOCALES, useI18n } from "@/components/lang/i18n-provider";
import { MarketFlag } from "@/components/market-flag";
import { trackEvent, trackMetaPixelEvent } from "@/lib/analytics";
import { getLocalizedPath } from "@/lib/i18n-routing";
import { cn } from "@/lib/utils";
import { APP_RELEASE_DATE } from "@/lib/version";
import { PRODUCT_SCREENS } from "@/features/marketing/shared/content/product-screens";
import { HERO_PHOTO } from "../data/media";
import { NF525_SETTLED } from "../lib/migration";
import { usePosTrialHref } from "../lib/use-pos-trial-href";
import {
  OnlineDot,
  WhatsAppSupportMenu,
} from "@/features/marketing/shared/components/whatsapp-support-menu";
import { HeroStoreSearch } from "./hero-store-search";
import { SECONDARY_BUTTON, TEXT_LINK } from "./landing-ui";

/**
 * The letter drawn as a lightning bolt: the "i" of "realtime" ("REALT⚡ME
 * POS", "KASIR REALT⚡ME") and the "s" of "temps réel" ("CAISSE EN TEMP⚡
 * RÉEL", in French's tagline). The group is the text before that letter. No
 * lookbehind: older iOS Safari throws on it when the module loads.
 */
const BOLT_LETTER = /(realt)i(?=me)|(temp)s(?=\s+r[ée]el)/i;

/** Where the bolt goes in a line of text, or -1 when the line has no "realtime". */
function boltIndex(line: string) {
  const match = BOLT_LETTER.exec(line);
  return match ? match.index + (match[1] ?? match[2] ?? "").length : -1;
}

/**
 * The lightning bolt. Drawn to the display face's cap height (0.7em) and sat
 * on the baseline, so it reads as a letter at any headline size; a lighter
 * face passes its own cap height.
 */
function Bolt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 38 70"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "text-epi-gold-400 mx-[0.03em] inline-block h-[0.7em] w-[0.38em] fill-current align-baseline",
        className
      )}
    >
      <path d="M14 0H34L24 26H34L10 70L16 36H4Z" />
    </svg>
  );
}

/**
 * A hero line as drawn: "\n" breaks it, and the "realtime" letter is the
 * bolt. The replaced letter stays in the text, undrawn, and a space sits
 * before each break, so the element's text is the string exactly once
 * ("REALTIME", not "REALTME"; "simple de", not "simplede").
 */
function DrawnText({ text, boltClassName }: { text: string; boltClassName?: string }) {
  return text.split("\n").map((line, i) => {
    const at = boltIndex(line);
    return (
      <Fragment key={i}>
        {i > 0 ? (
          <>
            {" "}
            <br />
          </>
        ) : null}
        {at >= 0 ? (
          <>
            {line.slice(0, at)}
            <Bolt className={boltClassName} />
            <span className="sr-only">{line[at]}</span>
            {line.slice(at + 1)}
          </>
        ) : (
          line
        )}
      </Fragment>
    );
  });
}

/** The text as read aloud: its lines joined by a space. */
const plainText = (text: string) => text.replace(/\n/g, " ");

/**
 * The width of a text in em (its longest line, when "\n" breaks it), for
 * sizing it to a container in CSS (`calc(100cqi / em)`). Estimated from the
 * length for the server render and the first paint, then measured once the
 * line is laid out and again once the web fonts have loaded. offsetWidth and
 * the computed font size are both CSS px before any page zoom (the app's zoom
 * setting), so the ratio holds under it.
 */
function useEmWidth(text: string, emPerChar: number) {
  const ref = useRef<HTMLSpanElement>(null);
  const [em, setEm] = useState(
    () => Math.max(...text.split("\n").map((line) => line.length)) * emPerChar
  );
  useLayoutEffect(() => {
    let live = true;
    const measure = () => {
      const el = ref.current;
      if (!live || !el) return;
      const size = parseFloat(getComputedStyle(el).fontSize);
      if (size > 0 && el.offsetWidth > 0) setEm(Math.round((el.offsetWidth / size) * 1000) / 1000);
    };
    measure();
    void document.fonts?.ready.then(measure);
    return () => {
      live = false;
    };
  }, [text]);
  return [ref, em] as const;
}

/**
 * Average width of one character, in em of the set size (tracking included),
 * for the first paint before the real width is measured: the h1's Inter 600
 * (scaled by font-size-adjust, see "Marketing typography" in globals.css) and
 * the tagline's Instrument Serif italic. Measured 2026-12 on the four titles:
 * 0.317–0.369 in Inter, 0.308–0.359 in its fallback; taglines 0.353–0.378 and
 * 0.335–0.371. The old 0.43 painted the title ~20% too small, and it grew when
 * the page hydrated (a layout shift Lighthouse counts).
 */
const TITLE_EM_PER_CHAR = 0.345;
const TAGLINE_EM_PER_CHAR = 0.37;

/** Tailwind's `sm`: below it a phone gets its own hero photo. */
const PHONE_MEDIA = "(max-width: 639.98px)";
const WIDE_MEDIA = "(min-width: 640px)";

/**
 * The hero photo, art-directed: phones get hero-phone.jpeg (the middle of the
 * photo, grey and contrasted in the file itself), wider screens the colour
 * photo. One <img>, so one download; each variant is preloaded for its own
 * screen width only (a preload's `media` keeps the other one from loading).
 * No blur placeholder: getImageProps can't remove it once the photo loads, and
 * the card is navy underneath anyway.
 *
 * Why not CSS filters on one photo, as before: a filtered photo animating
 * under the blurred floating nav cost a 2–10 s first-frame stall in Lighthouse
 * and PageSpeed (software GPU), the bulk of the home page's blocking time.
 */
function HeroPhoto({ photo, alt }: { photo: NonNullable<typeof HERO_PHOTO>; alt: string }) {
  const common = { alt, fill: true, sizes: "100vw" } as const;
  const { props: wide } = getImageProps({ ...common, src: photo.src });
  const { props: phone } = getImageProps({
    ...common,
    src: photo.phoneSrc,
    loading: "eager",
    fetchPriority: "high",
  });
  for (const [variant, media] of [
    [phone, PHONE_MEDIA],
    [wide, WIDE_MEDIA],
  ] as const) {
    preload(variant.src, {
      as: "image",
      imageSrcSet: variant.srcSet,
      imageSizes: variant.sizes,
      fetchPriority: "high",
      media,
    });
  }
  return (
    <picture>
      <source media={WIDE_MEDIA} srcSet={wide.srcSet} sizes={wide.sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element -- getImageProps output (alt included), art-directed by the <source> above */}
      <img {...phone} className="epi-hero-photo object-cover object-[50%_40%]" />
    </picture>
  );
}

/**
 * A fact's value that opens something: plain text until hovered, then gold. The
 * pseudo-element is its tap area, 44px tall on a phone (the rows are 25px
 * apart there, so neighbours never overlap) and 38px on desktop, where the
 * rows sit 16px apart, without moving the text.
 */
const FACT_LINK =
  "relative text-epi-cream-50 hover:text-epi-gold-300 focus-visible:outline-epi-gold-300 rounded-sm underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-epi-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 before:absolute before:inset-x-0 before:-inset-y-[11px] before:content-[''] lg:before:-inset-y-2";

/**
 * The hero. Its layout follows the NestJS homepage: a full-bleed rounded card
 * over the café photo with the floating site header sitting inside it (see the
 * `[data-hero-card]` rule in globals.css), a large centred headline and lede,
 * the POS trial (filled) and the margin calculator (text) side by side, and at
 * the bottom the way in for people who already have a till (left) and two
 * facts (right), each a way in: support opens the WhatsApp numbers, the last
 * update opens the changelog. The type is Epidom's own: the display face in capitals
 * with a gold lightning bolt for one letter, its light companion for the
 * tagline, Jost for the lede and facts, the brand's gold pill button.
 *
 * Nothing animates on entry: the photo and the headline are the LCP candidates
 * and have to paint straight away. The facts are product facts, not usage
 * numbers; the update line is the running build's own version and date.
 *
 * Vertical spacing and the headline size follow the viewport height as well as
 * its width, and tighten further on short screens (the `short:` variant, max
 * 800px tall: a laptop browser window, a phone held sideways), so the whole
 * card, facts included, fits the first screen as in the reference.
 */
export function HeroSection({ onOpenMigration }: { onOpenMigration: () => void }) {
  const { t, locale } = useI18n();
  const trialHref = usePosTrialHref();
  // One letter of the "realtime" word is drawn as a gold lightning bolt (see
  // BOLT_LETTER), in the h1 or, in French, in the tagline. The drawn copy keeps
  // the replaced letter in its text, undrawn, so the h1's text is the title
  // exactly once ("REALTIME", not "REALTME", and not the title twice, as when a
  // second sr-only copy sat beside it). Screen readers get the plain title from
  // the h1's aria-label, so they never read the word in pieces around the
  // drawing.
  const title = t("redesign.landing.hero.title");
  const titleHasBolt = boltIndex(title) >= 0;
  // French's headline is a sentence on two lines (a "\n" in the string).
  const titleLines = title.split("\n").length;
  const [titleRef, titleEm] = useEmWidth(title, TITLE_EM_PER_CHAR);
  const tagline = t("redesign.landing.hero.tagline");
  const [taglineRef, taglineEm] = useEmWidth(tagline, TAGLINE_EM_PER_CHAR);

  // The release day is a calendar date: read and print it in UTC so it never
  // slips to the day before for a visitor west of Greenwich.
  const releaseDay = new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${APP_RELEASE_DATE}T00:00:00Z`));

  const facts = [
    {
      key: "support",
      label: t("redesign.landing.hero.supportLabel"),
      value: (
        <WhatsAppSupportMenu
          onPick={(market) => {
            trackEvent("hero_support_click", { market });
            trackMetaPixelEvent("Contact", { content_name: "hero_support" });
          }}
        >
          <button
            type="button"
            className={cn(
              FACT_LINK,
              "inline-flex cursor-pointer items-center gap-1.5 no-underline"
            )}
          >
            <MarketFlag market="fr" /> <MarketFlag market="id" />{" "}
            {t("redesign.landing.hero.supportValue")}
          </button>
        </WhatsAppSupportMenu>
      ),
    },
    {
      key: "release",
      label: t("redesign.landing.hero.releaseLabel"),
      value: (
        <Link href={getLocalizedPath("/changelog", locale)} className={FACT_LINK}>
          {releaseDay}
        </Link>
      ),
    },
    // The till's anti-fraud VAT compliance, on the French site only (it is a
    // French law) and only once the attestation can actually be issued.
    ...(locale === "fr" && NF525_SETTLED
      ? [
          {
            key: "compliance",
            label: t("redesign.landing.hero.complianceLabel"),
            value: (
              <a href="#conformite" className={FACT_LINK}>
                <MarketFlag market="fr" /> {t("redesign.landing.hero.complianceValue")}
              </a>
            ),
          },
        ]
      : []),
  ];

  return (
    <section aria-labelledby="hero-title" className="p-2 sm:p-3 lg:p-4">
      <div
        data-hero-card
        className="bg-epi-navy-850 relative isolate flex min-h-[calc(100svh/var(--app-zoom,1)_-_1rem)] flex-col overflow-hidden rounded-[24px] ring-1 ring-white/10 sm:min-h-[calc(100svh/var(--app-zoom,1)_-_1.5rem)] sm:rounded-[32px] lg:min-h-[calc(100svh/var(--app-zoom,1)_-_2rem)]"
      >
        {HERO_PHOTO ? (
          // Two layers so the two motions never fight over one transform: the
          // outer one sinks a little as the hero scrolls away (scroll-driven,
          // where supported), the photo drifts very slowly (globals.css). The
          // photo never fades in: it is the LCP and paints straight away.
          <div className="epi-hero-parallax absolute inset-0 -z-20 overflow-hidden">
            <HeroPhoto photo={HERO_PHOTO} alt={HERO_PHOTO.alt[locale]} />
          </div>
        ) : null}
        {/* Navy wash, a darker pool behind the headline (the photo's white wall
            sits right there), a gold glow in the corner, and a dark foot for the
            facts: cream text stays at WCAG AA over any part of the photo. */}
        <div aria-hidden="true" className="bg-epi-navy-950/35 absolute inset-0 -z-10" />
        {/* Phone only: the text sits on faces, so the whole card is washed navy, deepest
            at the foot where the facts and the phone are. */}
        <div
          aria-hidden="true"
          className="from-epi-navy-950/50 via-epi-navy-950/58 to-epi-navy-950/88 absolute inset-0 -z-10 bg-gradient-to-b sm:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_62%_58%_at_50%_44%,rgba(4,8,15,0.74),rgba(4,8,15,0.22)_70%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_-10%,rgba(217,174,59,0.28),transparent_42%)]"
        />
        <div
          aria-hidden="true"
          className="from-epi-navy-950/95 absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t to-transparent"
        />

        <div className="sm:short:pb-5 lg:short:pb-4 flex flex-1 flex-col px-5 pt-28 pb-6 sm:px-10 sm:pt-[clamp(6rem,14svh,9rem)] sm:pb-8 lg:px-14 lg:pt-[clamp(6.5rem,15svh,10rem)] lg:pb-[clamp(1.5rem,4svh,3rem)]">
          <div className="[container-type:inline-size] flex flex-1 flex-col items-center justify-center text-center">
            {/* The h1 is only the product ("REALTIME POS"); under it, the promise
                in the display face's light companion, one colour, on one line
                exactly as wide as the h1. French leads with the benefit instead
                (a sentence on two lines), and its tagline carries the product.
                - The h1 keeps its lines: where its usual size would not fit the
                  column (French on a phone), it shrinks to the column's width
                  (100cqi over its width in em, --title-em).
                - The wrapper takes the h1's width; the tagline's box fills it
                  without adding to it (w-0 min-w-full) and is a size container,
                  so the tagline is sized to exactly that width (--tagline-em).
                Without container units (older Safari) both keep their plain
                sizes and may wrap, as before.
                The no-wrap is !important: `.epidom-dark-page .epi-display`
                (globals.css) sets `text-wrap: balance`, which also switches
                wrapping back on and outranks a utility, so the h1 wrapped
                anyway: measured as two lines with some fonts and one with
                others, it jumped after the first paint (2026-12). */}
            <div className="flex max-w-full flex-col">
              <h1
                id="hero-title"
                aria-label={titleHasBolt ? plainText(title) : undefined}
                style={{ "--title-em": titleEm } as React.CSSProperties}
                className="epi-display text-epi-cream-50 sm:short:[--title-size:clamp(36px,min(7vw,9svh),88px)] m-0 max-w-[8.2em] text-[length:var(--title-size)] text-balance [--title-size:clamp(40px,min(8vw,11svh),96px)] supports-[width:1cqi]:max-w-none supports-[width:1cqi]:text-[length:min(var(--title-size),calc(100cqi/var(--title-em)))] supports-[width:1cqi]:text-nowrap!"
              >
                {/* A two-line title is measured as a block, its longest line. */}
                <span ref={titleRef} className={titleLines > 1 ? "inline-block" : undefined}>
                  <DrawnText text={title} />
                </span>
              </h1>
              <div className="[container-type:inline-size] w-0 min-w-full">
                <p
                  style={{ "--tagline-em": taglineEm } as React.CSSProperties}
                  className="epi-display-light text-epi-cream-50/85 max-sm:text-epi-cream-50 mt-3 text-[length:clamp(14px,2vw,28px)] supports-[width:1cqi]:text-[length:calc(100cqi/var(--tagline-em))] supports-[width:1cqi]:whitespace-nowrap max-sm:[text-shadow:0_1px_16px_rgba(4,8,15,0.85)] sm:mt-[clamp(0.5rem,1.5svh,1rem)]"
                >
                  {/* A gold light passes across the tagline once (not the h1: the h1 paints as is). */}
                  <span ref={taglineRef} className="epi-sweep">
                    <DrawnText text={tagline} />
                  </span>
                </p>
              </div>
            </div>
            {/* A modest headline, its tagline, then the owner's two ways in: claim
                a link (the search card) or start the POS trial, with "no card"
                said right there rather than buried in the FAQ. The lede follows. */}
            <div className="epi-rise flex w-full justify-center">
              <HeroStoreSearch registerHref="/register" />
            </div>
            {/* Phone only: what the "@ your-cafe" field is, in one line. */}
            <p className="epi-rise text-epi-cream-50/85 m-0 mt-3 text-sm sm:hidden">
              {t("redesign.landing.hero.claimHint")}
            </p>
            <div className="epi-rise mt-4 flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
              <Link
                href={trialHref}
                onClick={() =>
                  trackEvent("cta_click", {
                    event_category: "engagement",
                    event_label: "hero_trial",
                  })
                }
                // On a phone the claim field is the one button; the trial is a quiet text link.
                className={cn(
                  SECONDARY_BUTTON,
                  "min-h-11 px-5 text-sm backdrop-blur max-sm:border-0 max-sm:bg-transparent max-sm:px-2 max-sm:underline max-sm:decoration-white/35 max-sm:underline-offset-4 max-sm:backdrop-blur-none"
                )}
              >
                {t("redesign.landing.hero.trialCta")}
              </Link>
              <span className="text-epi-cream-50/80 inline-flex items-center gap-1.5 text-sm">
                <Check aria-hidden="true" className="text-epi-gold-300 size-4 shrink-0" />
                {t("redesign.landing.hero.noCard")}
              </span>
            </div>

            <p className="epi-rise-late text-epi-cream-50/75 mt-6 max-w-xl text-sm leading-snug text-balance">
              <span className="sm:hidden">{t("redesign.landing.hero.subShort")}</span>
              <span className="max-sm:hidden">{t("redesign.landing.hero.sub")}</span>
            </p>
          </div>

          {/* On desktop the bottom row takes the floating nav pill's width, so the
              link starts under the logo and the facts end under the header's
              button, as in the reference (see .epi-floating-nav in globals.css). */}
          <div className="epi-rise-late lg:short:mt-4 mt-12 flex flex-col gap-8 lg:mx-auto lg:mt-[clamp(1.5rem,4svh,2.5rem)] lg:w-full lg:max-w-[min(max(72vw,920px),1080px)] lg:flex-row lg:items-end lg:justify-between">
            <button
              type="button"
              onClick={onOpenMigration}
              // lg:items-end: a one-line link sits on the 44px box's bottom edge, on the
              // same baseline as the last fact, instead of floating 10px above it.
              className={cn(TEXT_LINK, "max-w-sm cursor-pointer text-left leading-6 lg:items-end")}
            >
              {t("redesign.landing.hero.migrationLink")}
            </button>

            <dl className="lg:short:gap-2 m-0 flex flex-col gap-3 lg:gap-4">
              {facts.map((fact) => (
                <div
                  key={fact.key}
                  className={cn(
                    "flex items-baseline justify-between gap-6 border-t border-white/10 pt-3 lg:justify-end lg:border-0 lg:pt-0",
                    // The build date is footer material, not a first-screen fact, on a phone.
                    fact.key === "release" && "max-sm:hidden"
                  )}
                >
                  <dt className="text-epi-cream-50/55 text-[11px] tracking-[0.16em] uppercase">
                    {fact.key === "support" ? <OnlineDot className="mr-2" /> : null}
                    {fact.label}
                  </dt>
                  <dd className="text-epi-cream-50 m-0 text-right text-[15px]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Phone only: the real Phone Orders page rising from the foot of the card, the
              product the headline sells. Bleeds into the card's bottom padding. */}
          <div aria-hidden="true" className="mt-10 -mb-6 flex justify-center sm:hidden">
            <div className="relative h-[190px] w-[200px] overflow-hidden rounded-t-[22px] border border-b-0 border-white/25 shadow-[0_-12px_50px_rgba(0,0,0,0.5)]">
              <Image
                src={PRODUCT_SCREENS.storefrontMenu.src}
                alt=""
                fill
                sizes="200px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
