"use client";

import type React from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { enUS, fr, id as idLocale, th as thLocale, type Locale as DateFnsLocale } from "date-fns/locale";
// The registry, not "@/locales": this module must not import a dictionary. The
// marketing site renders from generated slices and never ships the full ones;
// the app's providers seed full English through app-i18n-provider.tsx.
import { getLocaleMessages, hasLocaleMessages, isLocaleLoaded, loadLocale } from "@/locales/registry";
import { getLanguagePreference, setLanguagePreference } from "@/lib/cookie-consent";
import { UI_LOCALE_COOKIE } from "@/lib/i18n-routing";
import {
  formatDate as formatDateWithLocale,
  formatDateTime as formatDateTimeWithLocale,
  formatDateOnly as formatDateOnlyWithLocale,
  formatTimeOnly as formatTimeOnlyWithLocale,
  formatRelativeTime as formatRelativeTimeWithLocale,
  formatDayDate as formatDayDateWithLocale,
  formatDateTimeWithTimezone as formatDateTimeWithTimezoneWithLocale,
} from "@/lib/utils/formatting";

export type Locale = "en" | "fr" | "id" | "th";

/** date-fns `Locale` object for the given app locale — for call sites that
 * need to invoke `date-fns`'s `format()`/`formatDistanceToNow()` directly
 * (e.g. building a custom format string) rather than through the bound
 * helpers below. */
export const DATE_FNS_LOCALES: Record<Locale, DateFnsLocale> = { en: enUS, fr, id: idLocale, th: thLocale };

/** `Intl` locale tag for the given app locale — for `Intl.DateTimeFormat`/
 * `Intl.NumberFormat` call sites. */
/** Thai pins the Gregorian calendar: a bare `th-TH` makes `Intl` print Buddhist
 * Era years (2569), while date-fns's `th` locale prints Gregorian (2026), so one
 * screen would mix two years. Gregorian everywhere keeps every path consistent. */
export const INTL_LOCALES: Record<Locale, string> = {
  en: "en-US",
  fr: "fr-FR",
  id: "id-ID",
  th: "th-TH-u-ca-gregory",
};

type I18nContextType = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
  /** Locale-bound date formatters — always use these (or the raw exports
   * from `date-fns`/`Intl` seeded with `dateLocale`/`intlLocale` below) over
   * `@/lib/utils/format-date` or a bare `.toLocaleDateString()`, which
   * either hardcode English or silently default to it. */
  formatDate: (date: Date | string | null | undefined, formatStr?: string) => string;
  formatDateTime: (date: Date | string | null | undefined) => string;
  formatDateOnly: (date: Date | string | null | undefined) => string;
  formatTimeOnly: (date: Date | string | null | undefined) => string;
  formatRelativeTime: (date: Date | string | null | undefined) => string;
  /** "<weekday>, <day> <month>" with no year — for a scannable table
   * column (see formatDateTimeWithTimezone for the exact-precision
   * counterpart used in detail views). */
  formatDayDate: (date: Date | string | null | undefined) => string;
  /** Exact date + year + time, plus the viewer's timezone abbreviation —
   * for a detail view (e.g. an order's detail dialog) where the list row's
   * formatDateTime alone would leave the reader guessing the timezone. */
  formatDateTimeWithTimezone: (date: Date | string | null | undefined) => string;
  /** The current locale's `date-fns` `Locale` object, for call sites that
   * need to call `date-fns`'s `format()` themselves with a custom pattern. */
  dateLocale: DateFnsLocale;
  /** The current locale's `Intl` tag (e.g. "id-ID"), for `Intl.DateTimeFormat`. */
  intlLocale: string;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

type TranslationValue = string | number | ((arg: number) => string);
type TranslationObject = { [key: string]: TranslationValue | TranslationObject };

function get(obj: TranslationObject, path: string): TranslationValue | undefined {
  return path
    .split(".")
    .reduce(
      (acc: TranslationObject | TranslationValue | undefined, key) =>
        acc && typeof acc === "object" && !Array.isArray(acc) ? acc[key] : undefined,
      obj
    ) as TranslationValue | undefined;
}

export function I18nProvider({
  children,
  initialLocale,
  defaultLocale,
}: {
  children: React.ReactNode;
  /**
   * Server-resolved locale (from the URL, via middleware — see
   * src/lib/i18n-routing.ts). When set, the URL is the source of truth for
   * language: skip the client-side cookie/browser-language detection that
   * would otherwise flash-override it after hydration. Marketing layout
   * passes this; the authenticated app and public storefront don't, and
   * keep the original client-preference-driven behavior.
   */
  initialLocale?: Locale;
  /**
   * The language the server renders (and the first client render repeats,
   * so hydration matches) when the URL doesn't fix one: the public
   * storefront passes its store's language. Unlike `initialLocale`, the
   * visitor's saved choice or browser language still takes over after
   * hydration. Its dictionary must already be resident (SeededI18nProvider).
   */
  defaultLocale?: Locale;
}) {
  const startLocale = initialLocale ?? defaultLocale ?? "en";
  /**
   * The language this provider was seeded with (the URL's on the marketing
   * site, the store's on the storefront). Only it may render from a generated
   * slice (a partial dictionary, see src/locales/registry.ts); any other
   * language waits for its full dictionary.
   */
  const seededLocale = initialLocale ?? defaultLocale;
  const renderable = useCallback(
    (l: Locale) => isLocaleLoaded(l) || (l === seededLocale && hasLocaleMessages(l)),
    [seededLocale]
  );
  const [locale, setLocaleState] = useState<Locale>(startLocale);
  /**
   * The locale whose dictionary is loaded and therefore renderable. Lags
   * `locale` only while a non-English chunk is downloading; everything reads
   * through this so a half-applied switch can never render raw keys.
   */
  const [loadedLocale, setLoadedLocale] = useState<Locale>(() =>
    renderable(startLocale) ? startLocale : "en"
  );
  /** Bumped when a full dictionary arrives after a slice missed a key, so t() re-reads. */
  const [dictionaryVersion, setDictionaryVersion] = useState(0);
  const fullRequested = useRef(new Set<Locale>());

  // No English at all (an app surface rendered without app-i18n-provider):
  // fetch it rather than show raw keys for good.
  useEffect(() => {
    if (hasLocaleMessages("en") || loadedLocale !== "en") return;
    if (process.env.NODE_ENV !== "production") {
      console.error(
        "[i18n] No English dictionary: render this I18nProvider through @/components/lang/app-i18n-provider."
      );
    }
    void loadLocale("en").then(() => setDictionaryVersion((v) => v + 1));
  }, [loadedLocale]);

  // Pull in the active locale's chunk whenever it isn't resident yet (English
  // is seeded synchronously on the app, and the seeded language on marketing
  // and storefront pages, so for those this does nothing).
  useEffect(() => {
    if (renderable(locale)) {
      setLoadedLocale(locale);
      return;
    }
    let cancelled = false;
    void loadLocale(locale).then(() => {
      // A second switch may have landed while this was in flight — the last
      // one wins, so don't apply a stale result.
      if (!cancelled) setLoadedLocale(locale);
    });
    return () => {
      cancelled = true;
    };
  }, [locale, renderable]);

  useEffect(() => {
    if (initialLocale) {
      if (typeof document !== "undefined") document.documentElement.lang = initialLocale;
      return;
    }
    // Get language preference from cookie consent system (with fallback to legacy storage)
    const preferredLanguage = getLanguagePreference();
    setLocaleState(preferredLanguage);

    if (typeof document !== "undefined") {
      document.documentElement.lang = preferredLanguage;
    }

    // Listen for language changes from cookie consent
    const handleConsentUpdate = (event: Event) => {
      const customEvent = event as CustomEvent;
      if (customEvent.detail?.language) {
        setLocaleState(customEvent.detail.language);
        if (typeof document !== "undefined") {
          document.documentElement.lang = customEvent.detail.language;
        }
      }
    };

    window.addEventListener("cookie-consent-updated", handleConsentUpdate);

    return () => {
      window.removeEventListener("cookie-consent-updated", handleConsentUpdate);
    };
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);

    // Save to cookie consent system
    setLanguagePreference(l);

    // Also update legacy storage for backward compatibility
    try {
      window.localStorage.setItem("locale", l);
      window.localStorage.setItem("lang", l);
    } catch {}

    if (typeof document !== "undefined") {
      document.documentElement.lang = l;
      // Mirror the choice for the server (see UI_LOCALE_COOKIE): e-mails it sends
      // before it knows the account's language follow the screen's.
      try {
        document.cookie = `${UI_LOCALE_COOKIE}=${l}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
      } catch {}
    }
  }, []);

  const t = useCallback(
    (key: string) => {
      // `loadedLocale` (not `locale`) is what's actually renderable right now.
      // They differ only in the brief window after a switch while the new
      // locale's chunk is in flight, during which English is rendered — the
      // same thing that already happened before hydration.
      const active = getLocaleMessages(loadedLocale) as TranslationObject | undefined;
      let value = active ? get(active, key) : undefined;

      // A slice without this key (the marketing slices are generated from the
      // code that reads them: scripts/build-marketing-dictionaries.ts). Fetch
      // the full dictionary once and re-render, so a miss costs a moment of
      // raw key, never a page that stays broken.
      if (value === undefined && !isLocaleLoaded(loadedLocale) && hasLocaleMessages(loadedLocale)) {
        if (process.env.NODE_ENV !== "production") {
          console.error(
            `[i18n] "${key}" is not in the ${loadedLocale} marketing dictionary: run \`pnpm i18n:marketing\`.`
          );
        }
        if (typeof window !== "undefined" && !fullRequested.current.has(loadedLocale)) {
          const missing = loadedLocale;
          fullRequested.current.add(missing);
          queueMicrotask(() => {
            void loadLocale(missing).then(() => setDictionaryVersion((v) => v + 1));
          });
        }
      }

      // Fallback to English if the key is missing. On the app and the
      // storefront English is seeded synchronously; the marketing site has
      // none (every key exists in all four languages: locale-parity.test.ts).
      if (value === undefined && loadedLocale !== "en") {
        const english = getLocaleMessages("en") as TranslationObject | undefined;
        value = english ? get(english, key) : undefined;
      }

      // Support function values like footer.rights(year)
      if (typeof value === "function") {
        return value(new Date().getFullYear());
      }
      // Only return strings or numbers, not objects
      if (typeof value === "string" || typeof value === "number") {
        return String(value);
      }
      // If value is still undefined, return the key so it never crashes!
      return key;
    },
    // dictionaryVersion: a new t (and so a re-render) once a full dictionary lands.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [loadedLocale, dictionaryVersion]
  );

  const formatDate = useCallback(
    (date: Date | string | null | undefined, formatStr?: string) =>
      formatDateWithLocale(date, formatStr, loadedLocale),
    [loadedLocale]
  );
  const formatDateTime = useCallback(
    (date: Date | string | null | undefined) => formatDateTimeWithLocale(date, loadedLocale),
    [loadedLocale]
  );
  const formatDateOnly = useCallback(
    (date: Date | string | null | undefined) => formatDateOnlyWithLocale(date, loadedLocale),
    [loadedLocale]
  );
  const formatTimeOnly = useCallback(
    (date: Date | string | null | undefined) => formatTimeOnlyWithLocale(date, loadedLocale),
    [loadedLocale]
  );
  const formatRelativeTime = useCallback(
    (date: Date | string | null | undefined) => formatRelativeTimeWithLocale(date, loadedLocale),
    [loadedLocale]
  );
  const formatDayDate = useCallback(
    (date: Date | string | null | undefined) => formatDayDateWithLocale(date, loadedLocale),
    [loadedLocale]
  );
  const formatDateTimeWithTimezone = useCallback(
    (date: Date | string | null | undefined) => formatDateTimeWithTimezoneWithLocale(date, loadedLocale),
    [loadedLocale]
  );
  const dateLocale = DATE_FNS_LOCALES[loadedLocale];
  const intlLocale = INTL_LOCALES[loadedLocale];

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t,
      formatDate,
      formatDateTime,
      formatDateOnly,
      formatTimeOnly,
      formatRelativeTime,
      formatDayDate,
      formatDateTimeWithTimezone,
      dateLocale,
      intlLocale,
    }),
    [
      locale,
      setLocale,
      t,
      formatDate,
      formatDateTime,
      formatDateOnly,
      formatTimeOnly,
      formatRelativeTime,
      formatDayDate,
      formatDateTimeWithTimezone,
      dateLocale,
      intlLocale,
    ]
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

/**
 * useI18n() that returns null outside an I18nProvider instead of throwing.
 * Only for error fallbacks, which can render above the provider that failed
 * (see src/components/shared/status-copy.ts). Everything else uses useI18n().
 */
export function useI18nContextOrNull() {
  return useContext(I18nContext) ?? null;
}
