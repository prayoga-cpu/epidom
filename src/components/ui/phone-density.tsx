"use client";

import { createContext, useContext, type ReactNode } from "react";

/**
 * The phone standard (~/.claude/MOBILE-UI.md: 16 px form fields, 16 px dialog
 * titles, 12 px labels, nothing tappable under 32 px) is opted into by a shell,
 * not applied to every primitive everywhere: POS Mode, the public storefront and
 * its checkout keep their own scales and must not move when a primitive does.
 *
 * The Store Dashboard (PageShell) provides it. React context crosses portals, so
 * a dialog, select or sheet opened from a dashboard page is dense too, although
 * Radix mounts it under <body>, outside the shell. Every class a primitive adds
 * for it is `max-sm:` only: from 640 px nothing changes, in any shell.
 */
const PhoneDensityContext = createContext(false);

export function PhoneDensityProvider({ children }: { children: ReactNode }) {
  return <PhoneDensityContext.Provider value={true}>{children}</PhoneDensityContext.Provider>;
}

/** True inside a shell that follows the phone standard (see PhoneDensityProvider). */
export function usePhoneDensity(): boolean {
  return useContext(PhoneDensityContext);
}

/** An unprefixed padding utility (`p-0`, `px-4`, `!pt-2`), not `sm:p-4`. */
export const OWN_PADDING = /(?:^|\s)!?p[xytrblse]?-/;
/** An unprefixed gap utility (`gap-2`, `gap-x-1`). */
export const OWN_GAP = /(?:^|\s)!?gap-/;
/** An unprefixed font size (`text-xs` … `text-9xl`, `text-[11px]`), not a colour. */
export const OWN_FONT_SIZE = /(?:^|\s)!?text-(?:xs|sm|base|lg|xl|[2-9]xl|\[\d)/;
/** An unprefixed flex direction (`flex-col`, `flex-row-reverse`). */
export const OWN_DIRECTION = /(?:^|\s)!?flex-(?:col|row)/;

/**
 * Whether a caller's className already decides `family` itself. A primitive's
 * phone class replaces its own default only: a caller that set its own padding,
 * gap or size keeps it (tailwind-merge cannot drop a `max-sm:` class for an
 * unprefixed one, so the check has to be made here).
 */
export function callerSets(className: string | undefined, family: RegExp): boolean {
  return !!className && family.test(className);
}

/**
 * A tab that may wrap its label onto two lines below sm, for a tab list whose
 * labels are long in some language (« Heures et heures supplémentaires »).
 * `TabsTrigger` is `whitespace-nowrap` with a fixed-height box; a list that
 * must fit a 360 px phone in fr / th lets its triggers grow instead.
 */
export const PHONE_WRAPPING_TAB =
  "max-sm:h-auto max-sm:min-h-8 max-sm:py-1.5 max-sm:leading-tight max-sm:whitespace-normal";
