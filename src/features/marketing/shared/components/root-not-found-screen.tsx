"use client";

import { I18nProvider } from "@/components/lang/app-i18n-provider";
import { NotFoundContent } from "./not-found-content";

/**
 * The root 404 screen: the app's I18nProvider (full dictionaries, the visitor's
 * own language) around the shared not-found content. Only ever loaded through
 * root-not-found.tsx, never imported directly from a server component.
 */
export function RootNotFoundScreen() {
  return (
    <I18nProvider>
      {/* NotFoundContent paints the navy surface and fills the viewport itself; the
          navy here only covers an overscroll bounce. */}
      <main className="bg-epi-navy-900">
        <NotFoundContent showDashboardButton={true} />
      </main>
    </I18nProvider>
  );
}
