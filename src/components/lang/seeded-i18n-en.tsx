"use client";

import type React from "react";
// The app entry: the storefront needs full English (fallback, and the visitor
// may switch to it). The marketing site uses marketing-i18n-provider.tsx instead.
import { I18nProvider } from "./app-i18n-provider";

// English needs no seeding of its own: app-i18n-provider seeds it.

export function EnglishSeededI18nProvider({
  children,
  followVisitorPreference = false,
}: {
  children: React.ReactNode;
  followVisitorPreference?: boolean;
}) {
  return followVisitorPreference ? (
    <I18nProvider defaultLocale="en">{children}</I18nProvider>
  ) : (
    <I18nProvider initialLocale="en">{children}</I18nProvider>
  );
}
