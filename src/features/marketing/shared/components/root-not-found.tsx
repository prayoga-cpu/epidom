"use client";

import dynamic from "next/dynamic";

/**
 * The root not-found page is the root layout's not-found boundary, so Next
 * puts it, and every client chunk it imports, into the payload and the script
 * tags of EVERY page, marketing pages included. Imported statically, its
 * I18nProvider brought the full English dictionary (~150 KB compressed) to
 * every French, Indonesian and Thai marketing page. Loaded through next/dynamic
 * from this client module, that chunk is fetched only when a 404 is actually
 * shown (and rendered on the server as before). The split must happen in a
 * client module: next/dynamic in a server component did not split (see
 * seeded-i18n-provider.tsx).
 */
const RootNotFoundScreen = dynamic(() =>
  import("./root-not-found-screen").then((m) => m.RootNotFoundScreen)
);

export function RootNotFound() {
  return <RootNotFoundScreen />;
}
