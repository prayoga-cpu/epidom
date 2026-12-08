import { en } from "./en";
import { seedLocale } from "./registry";

export type { Lang } from "./registry";
export {
  seedLocale,
  getLocaleMessages,
  isLocaleLoaded,
  hasLocaleMessages,
  loadLocale,
} from "./registry";

/**
 * Locale dictionaries are ~600 KB of source EACH. Importing all of them from
 * one module put them all into a single client chunk that every page pulled
 * in, to render text in exactly ONE of them. So `fr`, `id` and `th` are
 * code-split behind `loadLocale()` (src/locales/registry.ts) and fetched only
 * by a visitor who actually reads them.
 *
 * Importing THIS module seeds the full English dictionary, synchronously. It
 * is the baseline the app, the storefront and the auth screens render with
 * (their providers start at "en" and switch after hydration) and the target of
 * t()'s missing-key fallback there, so on those surfaces it must never be
 * async. Their providers import it through `src/components/lang/app-i18n-provider.tsx`.
 *
 * The marketing site does NOT import this module: its language comes from the
 * URL, and it renders from generated slices holding only the keys it uses
 * (`src/locales/marketing/*.ts`, `marketing-i18n-provider.tsx`). Shipping the
 * whole English dictionary there as a fallback cost every French, Indonesian
 * and Thai visitor ~500 KB of JavaScript that the parity test makes useless
 * (every key exists in all four languages).
 */
seedLocale("en", en);

export { en };
