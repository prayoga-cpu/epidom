import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CHROME_PX,
  HIDE_AFTER,
  INITIAL_MEMORY,
  MIN_SCROLLABLE,
  PHONE_QUERY,
  SETTLE_MS,
  decideChrome,
  useScrollChrome,
  type ScrollMemory,
  type ScrollReading,
} from "../use-scroll-chrome";

vi.mock("next/navigation", () => ({ usePathname: () => "/store/s1/home" }));

const reading = (over: Partial<ScrollReading>): ScrollReading => ({
  scrollTop: 0,
  scrollHeight: 2000,
  clientHeight: 700,
  phone: true,
  hidden: false,
  settling: false,
  locked: false,
  ...over,
});

describe("decideChrome (the pure heart)", () => {
  it("always shows the bar at the top of the page", () => {
    expect(decideChrome(reading({ scrollTop: 0, hidden: true }), INITIAL_MEMORY).hidden).toBe(false);
    expect(decideChrome(reading({ scrollTop: 8, hidden: true }), INITIAL_MEMORY).hidden).toBe(false);
  });

  it("hides only after HIDE_AFTER px and 10 px of travel down", () => {
    let m: ScrollMemory = { last: 40, anchor: 40, direction: 0 };
    // 40 -> 55: moving down, 15 px of travel, but not yet past 64
    let d = decideChrome(reading({ scrollTop: 55 }), m);
    expect(d.hidden).toBeNull();
    m = d.memory;
    // 55 -> 80: past 64, travel 40
    d = decideChrome(reading({ scrollTop: 80 }), m);
    expect(d.hidden).toBe(true);
  });

  it("does not hide on a tiny nudge down", () => {
    const m: ScrollMemory = { last: 100, anchor: 100, direction: 0 };
    expect(decideChrome(reading({ scrollTop: 105 }), m).hidden).toBeNull();
  });

  it("shows again after just over 8 px back up, not before", () => {
    const m: ScrollMemory = { last: 300, anchor: 200, direction: 1 };
    let d = decideChrome(reading({ scrollTop: 296, hidden: true }), m);
    expect(d.hidden).toBeNull();
    d = decideChrome(reading({ scrollTop: 290, hidden: true }), d.memory);
    expect(d.hidden).toBe(false);
  });

  it("never hides a page that barely scrolls, and judges a hidden page by the page with the bar", () => {
    const short = { scrollHeight: 700 + MIN_SCROLLABLE - 1, clientHeight: 700 };
    expect(decideChrome(reading({ ...short, scrollTop: 150 }), { last: 100, anchor: 100, direction: 1 }).hidden).toBe(false);
    // 244 px of scroll shown -> 188 once the bar's 56 px are given back: must stay hidden, not flicker back
    const roomy = { scrollHeight: 700 + MIN_SCROLLABLE - CHROME_PX + 40, clientHeight: 700 };
    const d = decideChrome(reading({ ...roomy, scrollTop: 120, hidden: true }), { last: 120, anchor: 100, direction: 1 });
    expect(d.hidden).not.toBe(false);
  });

  it("leaves the bar alone while the transition settles", () => {
    const m: ScrollMemory = { last: 400, anchor: 300, direction: 1 };
    // the resize fires a fake scroll UP: it must not reveal the bar
    const d = decideChrome(reading({ scrollTop: 380, hidden: true, settling: true }), m);
    expect(d.hidden).toBeNull();
    expect(d.memory.last).toBe(380);
  });

  it("clamps the iOS rubber band", () => {
    // pulled past the bottom: reads as the very bottom, so no fake "scroll down" travel
    const max = 2000 - 700;
    const d = decideChrome(reading({ scrollTop: max + 90 }), { last: max, anchor: 500, direction: 1 });
    expect(d.memory.last).toBe(max);
    // pulled below the top: treated as the top, bar shown
    expect(decideChrome(reading({ scrollTop: -40, hidden: true }), INITIAL_MEMORY).hidden).toBe(false);
  });

  it("does nothing off a phone (iPad, desktop)", () => {
    const m: ScrollMemory = { last: 100, anchor: 100, direction: 1 };
    expect(decideChrome(reading({ phone: false, scrollTop: 400 }), m).hidden).toBe(false);
  });

  it("neither hides nor reveals under a modal", () => {
    const m: ScrollMemory = { last: 100, anchor: 100, direction: 1 };
    expect(decideChrome(reading({ locked: true, scrollTop: 400 }), m).hidden).toBeNull();
    expect(decideChrome(reading({ locked: true, scrollTop: 0, hidden: true }), m).hidden).toBeNull();
  });
});

describe("useScrollChrome (listener)", () => {
  let now = 0;
  let phone = true;
  let frames: FrameRequestCallback[] = [];

  beforeEach(() => {
    now = 1_000;
    phone = true;
    vi.spyOn(performance, "now").mockImplementation(() => now);
    // Frames are queued and flushed by scrollTo(): running the callback inside
    // requestAnimationFrame() itself would return its id after the callback
    // cleared it, and the listener would believe a frame was still pending.
    frames = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
    vi.stubGlobal("cancelAnimationFrame", () => {});
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === PHONE_QUERY ? phone : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.removeAttribute("data-scroll-locked");
  });

  function Harness() {
    const { scrollerRef, hidden, rootProps } = useScrollChrome();
    return (
      <div {...rootProps} data-testid="root">
        <header>
          <button>menu</button>
        </header>
        <div ref={scrollerRef} data-testid="scroller" data-hidden={String(hidden)} />
      </div>
    );
  }

  function scrollTo(el: HTMLElement, top: number) {
    Object.defineProperty(el, "scrollTop", { value: top, configurable: true });
    act(() => {
      el.dispatchEvent(new Event("scroll"));
      frames.splice(0).forEach((cb) => cb(0));
    });
  }

  function setup() {
    const view = render(<Harness />);
    const scroller = view.getByTestId("scroller");
    Object.defineProperty(scroller, "scrollHeight", { value: 3000, configurable: true });
    Object.defineProperty(scroller, "clientHeight", { value: 700, configurable: true });
    return { root: view.getByTestId("root"), scroller, view };
  }

  it("hides on a scroll down, shows on a scroll up, and ignores the settling echo", () => {
    const { root, scroller } = setup();
    expect(root).toHaveAttribute("data-chrome", "shown");

    scrollTo(scroller, 30);
    scrollTo(scroller, 120);
    expect(root).toHaveAttribute("data-chrome", "hidden");
    expect(120).toBeGreaterThan(HIDE_AFTER);

    // inside the transition the page resizes and reports a scroll up: ignored
    now += 100;
    scrollTo(scroller, 100);
    expect(root).toHaveAttribute("data-chrome", "hidden");

    // after it, the smallest real scroll up brings the bar back
    now += SETTLE_MS;
    scrollTo(scroller, 100);
    scrollTo(scroller, 88);
    expect(root).toHaveAttribute("data-chrome", "shown");
  });

  it("keeps the bar on a page that does not scroll far enough", () => {
    const { root, scroller } = setup();
    Object.defineProperty(scroller, "scrollHeight", { value: 800, configurable: true });
    scrollTo(scroller, 30);
    scrollTo(scroller, 90);
    expect(root).toHaveAttribute("data-chrome", "shown");
  });

  it("never hides off a phone (iPad width)", () => {
    phone = false;
    const { root, scroller } = setup();
    scrollTo(scroller, 30);
    scrollTo(scroller, 300);
    expect(root).toHaveAttribute("data-chrome", "shown");
  });

  it("does not hide under an open dialog", () => {
    const { root, scroller } = setup();
    document.body.setAttribute("data-scroll-locked", "1");
    scrollTo(scroller, 30);
    scrollTo(scroller, 300);
    expect(root).toHaveAttribute("data-chrome", "shown");
  });

  it("hides again after a keyboard reveal", () => {
    const { root, scroller, view } = setup();
    scrollTo(scroller, 30);
    scrollTo(scroller, 200);
    expect(root).toHaveAttribute("data-chrome", "hidden");
    act(() => {
      view.getByText("menu").focus();
    });
    expect(root).toHaveAttribute("data-chrome", "shown");
    now += SETTLE_MS * 2;
    scrollTo(scroller, 260);
    scrollTo(scroller, 360);
    expect(root).toHaveAttribute("data-chrome", "hidden");
  });
});
