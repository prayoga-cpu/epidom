"use client";

import { useSyncExternalStore } from "react";

/** The phone breakpoint of the mobile standard: below Tailwind's `sm` (640 px). */
export const PHONE_QUERY = "(max-width: 639.98px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(PHONE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * True below `sm`. For a screen that needs a different *structure* on a phone
 * (a list of rows instead of a sideways-scrolling table) rather than different
 * classes: rendering both and hiding one with CSS doubles every text node, which
 * breaks anything that looks one up. False on the server and on the first paint,
 * so data that loads after mount (every list here) never mismatches hydration.
 */
export function usePhone(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false
  );
}
