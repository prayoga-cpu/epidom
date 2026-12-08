"use client";

import type React from "react";
import dynamic from "next/dynamic";
import type { Locale } from "./i18n-provider";

/**
 * The marketing site's i18n provider. The URL fixes the language (`/`, `/en/*`,
 * `/id/*`, `/th/*`), and the page ships only that language's generated slice
 * (src/locales/marketing/*.ts): the ~1,300 keys the marketing code can read,
 * not the 10,000-key app dictionary, and no English fallback (every key exists
 * in all four languages, see locale-parity.test.ts).
 *
 * Each language is its own client module, imported lazily from THIS client
 * module so a page loads only its own slice (see seeded-i18n-provider.tsx for
 * why the split has to happen in a client module). A key the slice lacks is
 * logged outside production and loads the full dictionary once
 * (i18n-provider.tsx), so a stale slice shows a raw key for a moment, never
 * for good. `pnpm i18n:marketing` regenerates the slices; a test fails while
 * they are stale.
 */
const FrenchMarketingI18nProvider = dynamic(() =>
  import("./marketing-i18n-fr").then((m) => m.FrenchMarketingI18nProvider)
);
const IndonesianMarketingI18nProvider = dynamic(() =>
  import("./marketing-i18n-id").then((m) => m.IndonesianMarketingI18nProvider)
);
const ThaiMarketingI18nProvider = dynamic(() =>
  import("./marketing-i18n-th").then((m) => m.ThaiMarketingI18nProvider)
);
const EnglishMarketingI18nProvider = dynamic(() =>
  import("./marketing-i18n-en").then((m) => m.EnglishMarketingI18nProvider)
);

export function MarketingI18nProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const Provider =
    locale === "fr"
      ? FrenchMarketingI18nProvider
      : locale === "id"
        ? IndonesianMarketingI18nProvider
        : locale === "th"
          ? ThaiMarketingI18nProvider
          : EnglishMarketingI18nProvider;
  return <Provider>{children}</Provider>;
}
