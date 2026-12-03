import { vi } from "vitest";
import { PHONE_QUERY } from "@/hooks/use-phone";

/**
 * Makes `usePhone()` answer true (jsdom has no layout, so the media query has to
 * be answered by hand). Returns the function that puts the previous
 * `matchMedia` back; call it in `afterEach`. Only the phone query matches: any
 * other query a component asks (reduced motion, standalone display) stays false.
 */
export function mockPhoneViewport(): () => void {
  const previous = window.matchMedia;
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query === PHONE_QUERY,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
  return () => {
    window.matchMedia = previous;
  };
}
