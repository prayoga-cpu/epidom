"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import { usePathname } from "next/navigation";

/**
 * The phone's top bar gives way to the page (owner, 2026-12-03: « auto hide the
 * top bar when scrolling down, bring it back on the smallest scroll up » — the
 * pattern of a feed app).
 *
 * PHONES ONLY, below `sm` (640 px). From `sm` — every iPad, the cashier's
 * device — and on desktop nothing moves: the hook never sets the attribute.
 * Navigation chrome only: the POS / checkout / cart bars are never touched.
 *
 * One hook, one attribute: the shell sets `data-chrome="hidden"` on its root (a
 * `group/shell`), and the bar reads it from CSS (`globals.css`, `.topbar-collapsible`)
 * and the content's top padding from a `group-data-[chrome=hidden]/shell:` class.
 *
 * Traps, each one met by the app this was ported from:
 *  - **Collapsing the bar resizes the scroller**, which clamps `scrollTop` at the
 *    bottom of a page and fires a scroll event pointing *up* — which would bring
 *    the bar back, which would resize again. Scroll events inside the transition
 *    are only recorded, never acted on (`SETTLE_MS`).
 *  - **A page that fits once the bar is gone cannot scroll**, so hiding it would
 *    strand the user with no way to bring it back. Under `MIN_SCROLLABLE` px of
 *    scroll the bar stays — measured against the page as it is *with* the bar,
 *    so the hidden page (`CHROME_PX` roomier) does not flip it straight back.
 *  - **iOS rubber-banding** reports a negative `scrollTop` at the top and an
 *    over-large one at the bottom; both are clamped before comparing.
 *  - **Keyboard focus on the hidden bar** reveals it (`onFocusCapture`), and the
 *    collapsed bar is `inert`, so a Tab never lands on something invisible. Focus
 *    on a field in the page does *not*: typing must not move the page.
 *  - **A modal drawer / dialog / sheet** locks the body (`data-scroll-locked`):
 *    the bar is neither hidden nor revealed under it.
 *  - **Reduced motion**: the transition is `motion-safe` only; the state change
 *    itself still happens, instantly.
 */
export const PHONE_QUERY = "(max-width: 639.98px)";
export const HIDE_AFTER = 64;
export const HIDE_TRAVEL = 10;
export const SHOW_TRAVEL = 8;
export const MIN_SCROLLABLE = 200;
/** The top bar's height (h-14), which the page gets back while it is hidden. */
export const CHROME_PX = 56;
export const SETTLE_MS = 380;

export interface ScrollMemory {
  /** scrollTop at the previous reading. */
  last: number;
  /** Where the current run in one direction began. */
  anchor: number;
  /** 1 down, -1 up, 0 not yet moved. */
  direction: number;
}

export interface ScrollReading {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  /** Is the viewport a phone? */
  phone: boolean;
  /** Is the bar hidden right now? */
  hidden: boolean;
  /** Are we inside the transition that a hide / show just started? */
  settling: boolean;
  /** Is a modal open (body scroll locked)? */
  locked: boolean;
}

/** What to do after a reading: `hidden` is the state to move to, `null` to leave it. */
export interface ScrollDecision {
  hidden: boolean | null;
  memory: ScrollMemory;
}

export const INITIAL_MEMORY: ScrollMemory = { last: 0, anchor: 0, direction: 0 };

/** The pure heart of the hook: one scroll reading in, one decision out. */
export function decideChrome(reading: ScrollReading, memory: ScrollMemory): ScrollDecision {
  const max = Math.max(0, reading.scrollHeight - reading.clientHeight);
  // rubber-band: negative at the top, past the end at the bottom
  const top = Math.min(Math.max(0, reading.scrollTop), max);
  const resting = { last: top, anchor: top, direction: 0 };

  if (reading.locked) return { hidden: null, memory: { ...memory, last: top } };
  const floor = reading.hidden ? MIN_SCROLLABLE - CHROME_PX : MIN_SCROLLABLE;
  if (!reading.phone || max < floor || top <= SHOW_TRAVEL) {
    return { hidden: false, memory: resting };
  }
  if (reading.settling) return { hidden: null, memory: resting };

  let { anchor, direction } = memory;
  const delta = top - memory.last;
  if (delta !== 0) {
    const next = delta > 0 ? 1 : -1;
    if (next !== direction) {
      direction = next;
      anchor = memory.last;
    }
  }
  const travel = top - anchor;
  let hidden: boolean | null = null;
  if (direction > 0 && travel > HIDE_TRAVEL && top > HIDE_AFTER) hidden = true;
  else if (direction < 0 && -travel > SHOW_TRAVEL) hidden = false;
  return { hidden, memory: { last: top, anchor, direction } };
}

export function useScrollChrome() {
  // A callback ref held in state, not a ref object: the shell may mount its
  // scroller after this hook did, and the listener must follow it.
  const [scroller, scrollerRef] = useState<HTMLElement | null>(null);
  const pathname = usePathname();
  // Keyed by the page, so a new page starts with its bar shown without an
  // effect having to reset state after the fact.
  const [state, setState] = useState<{ path: string | null; hidden: boolean }>({
    path: pathname,
    hidden: false,
  });
  const hidden = state.path === pathname && state.hidden;
  // What the scroll listener believes: kept in step with the state above, which
  // a keyboard focus or a page change can also move.
  const hiddenRef = useRef(false);
  useEffect(() => {
    hiddenRef.current = hidden;
  }, [hidden]);

  useEffect(() => {
    const el = scroller;
    if (!el) return;
    const query = window.matchMedia(PHONE_QUERY);
    let memory: ScrollMemory = { ...INITIAL_MEMORY, last: Math.max(0, el.scrollTop) };
    memory.anchor = memory.last;
    let settleUntil = 0;
    let frame = 0;

    const set = (next: boolean) => {
      if (next === hiddenRef.current) return;
      hiddenRef.current = next;
      settleUntil = performance.now() + SETTLE_MS;
      setState({ path: pathname, hidden: next });
    };

    const read = () => {
      frame = 0;
      const decision = decideChrome(
        {
          scrollTop: el.scrollTop,
          scrollHeight: el.scrollHeight,
          clientHeight: el.clientHeight,
          phone: query.matches,
          hidden: hiddenRef.current,
          settling: performance.now() < settleUntil,
          locked: document.body.hasAttribute("data-scroll-locked"),
        },
        memory
      );
      memory = decision.memory;
      if (decision.hidden !== null) set(decision.hidden);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    query.addEventListener("change", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      query.removeEventListener("change", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [scroller, pathname]);

  const rootProps = {
    "data-chrome": hidden ? "hidden" : "shown",
    onFocusCapture: (event: FocusEvent<HTMLElement>) => {
      if (hidden && (event.target as HTMLElement).closest("header, nav")) {
        setState({ path: pathname, hidden: false });
      }
    },
  } as const;

  return { scrollerRef, hidden, rootProps };
}
