export type Lang = "en" | "fr" | "id" | "th";

/**
 * The dictionaries the running page has, by language. This module imports no
 * dictionary itself, so anything that only needs to READ translations (the
 * I18nProvider, server-message lookup) can import it without pulling a 500 KB
 * dictionary into its bundle.
 *
 * Two kinds of entry:
 *
 * - full: a whole dictionary (`src/locales/{en,fr,id,th}.ts`). The app, the
 *   storefront and anything that calls loadLocale() work with these.
 * - partial: a generated slice holding only the keys the marketing site uses
 *   (`src/locales/marketing/*.ts`, see scripts/build-marketing-dictionaries.ts).
 *   A partial entry is never "loaded" for isLocaleLoaded(): the app keeps
 *   loading the full dictionary even after a visit to the marketing site put a
 *   slice here, and a full dictionary always replaces a slice, never the
 *   reverse. Only a provider seeded with that slice (initialLocale/defaultLocale)
 *   renders from it.
 *
 * `src/locales/index.ts` seeds the full English dictionary, synchronously: the
 * app's providers (`app-i18n-provider.tsx`) import it, the marketing site does
 * not.
 */
type Entry = { messages: unknown; partial: boolean };

const registry = new Map<Lang, Entry>();

/**
 * Registers a dictionary that was imported eagerly (marketing slices, the
 * storefront's seeded language, English). `partial: true` for a slice; a slice
 * never replaces a full dictionary already there.
 */
export function seedLocale(locale: Lang, messages: unknown, options?: { partial?: boolean }): void {
  const partial = options?.partial === true;
  const existing = registry.get(locale);
  if (partial && existing && !existing.partial) return;
  registry.set(locale, { messages, partial });
}

/** The dictionary for `locale` (the full one when it is there, else a slice), or undefined. */
export function getLocaleMessages(locale: Lang): unknown {
  return registry.get(locale)?.messages;
}

/** True once the FULL dictionary for `locale` is resident. A slice does not count. */
export function isLocaleLoaded(locale: Lang): boolean {
  const entry = registry.get(locale);
  return Boolean(entry && !entry.partial);
}

/** True when `locale` has any dictionary here, full or a slice. */
export function hasLocaleMessages(locale: Lang): boolean {
  return registry.has(locale);
}

// Explicit per-locale loaders, not `import(\`./${locale}\`)`: a template literal
// makes the bundler emit a context module containing every file in the
// directory, which would defeat the whole point. A Record keyed by every Lang
// makes adding a language without a loader a compile error.
const LOADERS: Record<Lang, () => Promise<unknown>> = {
  en: () => import("./en").then((m) => m.en),
  fr: () => import("./fr").then((m) => m.fr),
  id: () => import("./id").then((m) => m.id),
  th: () => import("./th").then((m) => m.th),
};

/** In-flight loads, so N components asking at once share one network request. */
const pending = new Map<Lang, Promise<unknown>>();

/**
 * Loads `locale`'s FULL dictionary into the registry. Resolves immediately if
 * it is already there (a slice does not count). Never rejects: a chunk that
 * fails to load leaves the caller on what it had (a slice, or the English
 * fallback) rather than taking the page down with it.
 */
export function loadLocale(locale: Lang): Promise<unknown> {
  if (isLocaleLoaded(locale)) return Promise.resolve(getLocaleMessages(locale));

  const inFlight = pending.get(locale);
  if (inFlight) return inFlight;

  const load = LOADERS[locale]()
    .then((messages) => {
      seedLocale(locale, messages);
      pending.delete(locale);
      return messages;
    })
    .catch(() => {
      // Leave it unregistered so a later attempt can retry.
      pending.delete(locale);
      return undefined;
    });

  pending.set(locale, load);
  return load;
}
