"use client";

import type React from "react";
import { en, seedLocale } from "@/locales";
import { I18nProvider as BaseI18nProvider } from "./i18n-provider";

// The full English dictionary, resident before the first render (on the
// server too): the app, the storefront and the auth screens start in English
// and fall back to it. Seeding it here, not in i18n-provider.tsx, keeps it off
// the marketing site, which renders from generated slices
// (marketing-i18n-provider.tsx). Importing "@/locales" already seeds it; the
// explicit call keeps that from depending on module side effects.
seedLocale("en", en);

/**
 * The I18nProvider for every surface except the marketing site: the app,
 * the storefront, the auth screens, the demo and the 404 pages. Same props as
 * the provider itself.
 */
export function I18nProvider(props: React.ComponentProps<typeof BaseI18nProvider>) {
  return <BaseI18nProvider {...props} />;
}
