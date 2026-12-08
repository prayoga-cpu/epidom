"use client";

import type React from "react";
import { frMarketing } from "@/locales/marketing/fr";
import { seedLocale } from "@/locales/registry";
// The base provider, not app-i18n-provider: that one seeds the full English
// dictionary, which the marketing site must not download.
import { I18nProvider } from "./i18n-provider";

// Seeded at module scope so the slice is resident before the first render, on
// the server too (see marketing-i18n-provider.tsx). Partial: it never replaces
// a full dictionary, and the app still loads the full one when it needs it.
seedLocale("fr", frMarketing, { partial: true });

export function FrenchMarketingI18nProvider({ children }: { children: React.ReactNode }) {
  return <I18nProvider initialLocale="fr">{children}</I18nProvider>;
}
