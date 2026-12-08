"use client";

import type React from "react";
import { enMarketing } from "@/locales/marketing/en";
import { seedLocale } from "@/locales/registry";
// The base provider, not app-i18n-provider: that one seeds the full English
// dictionary, which the marketing site must not download.
import { I18nProvider } from "./i18n-provider";

// Seeded at module scope so the slice is resident before the first render, on
// the server too (see marketing-i18n-provider.tsx). Partial: it never replaces
// a full dictionary, and the app still loads the full one when it needs it.
seedLocale("en", enMarketing, { partial: true });

export function EnglishMarketingI18nProvider({ children }: { children: React.ReactNode }) {
  return <I18nProvider initialLocale="en">{children}</I18nProvider>;
}
