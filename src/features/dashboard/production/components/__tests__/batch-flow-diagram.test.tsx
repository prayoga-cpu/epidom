import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { mockPhoneViewport } from "@/test/phone-viewport";

vi.mock("@/components/lang/i18n-provider", () => ({
  // Every key falls back to the component's English default.
  useI18n: () => ({ t: (k: string) => k }),
}));

import { BatchFlowDiagram } from "../batch-flow-diagram";

/**
 * Production's off-state diagram. The wide drawing scaled its 9-11 px labels
 * down to 7-9 px on a phone and still scrolled sideways; below sm it is drawn
 * top to bottom in HTML text (12-14 px), with the same words and the same name.
 */
describe("BatchFlowDiagram", () => {
  let restore: (() => void) | null = null;
  afterEach(() => {
    restore?.();
    restore = null;
  });

  it("from sm: the wide drawing, its labels in the SVG", () => {
    const { container } = render(<BatchFlowDiagram />);
    expect(container.querySelector("svg[viewBox='0 0 640 160']")).not.toBeNull();
    expect(container.querySelectorAll("svg text").length).toBeGreaterThan(0);
  });

  it("on a phone: the same stages and arrows as text, no SVG text, no sideways scroller", () => {
    restore = mockPhoneViewport();
    const { container } = render(<BatchFlowDiagram />);
    expect(container.querySelector("svg[viewBox='0 0 640 160']")).toBeNull();
    expect(container.querySelectorAll("svg text")).toHaveLength(0);
    expect(container.querySelector(".overflow-x-auto")).toBeNull();
    const figure = screen.getByRole("img");
    expect(figure).toHaveAccessibleName(
      "Flour and butter become a batch of loaves, the loaves sit in stock, and each sale takes one loaf."
    );
    for (const words of [
      "Flour, butter, yeast",
      "20 loaves counted",
      "In stock",
      "Sold at the till",
      "ingredients out",
      "−1 loaf",
    ]) {
      expect(screen.getByText(words)).toBeInTheDocument();
    }
    // No word on it under 12 px.
    expect(container.innerHTML).not.toMatch(/text-\[(9|10|11)px\]/);
  });
});
