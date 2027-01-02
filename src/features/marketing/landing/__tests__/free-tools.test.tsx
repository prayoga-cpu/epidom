import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { EagerI18nProvider } from "@/components/lang/i18n-provider-eager";

const trackEvent = vi.hoisted(() => vi.fn());
vi.mock("@/lib/session-client", () => ({ useUser: () => ({ user: null }) }));
vi.mock("@/lib/analytics", () => ({ trackEvent }));
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn() }),
}));

import { LandingPageView } from "../components/landing-page-view";
import { getLandingPage, LANDING_PAGES } from "../content";
import { freeLimits } from "../content/free-limits";
import { computeBreakEven } from "../lib/break-even";
import { analyseMenu, DISH_LIMIT } from "../lib/menu-engineering";
import { parseAmount } from "../lib/parse-amount";

const open = (slug: string) => {
  const page = getLandingPage(slug)!;
  return render(
    <EagerI18nProvider initialLocale={page.locale}>
      <LandingPageView page={page} related={[]} limits={freeLimits(page.group, page.locale)} />
    </EagerI18nProvider>
  );
};

describe("parseAmount", () => {
  it("reads numbers the way each language writes them", () => {
    expect(parseAmount("15,50", "fr")).toBe(15.5);
    expect(parseAmount("14 500", "fr")).toBe(14500);
    expect(parseAmount("24.000.000", "id")).toBe(24000000);
    expect(parseAmount("2,5", "id")).toBe(2.5);
    expect(parseAmount("1,200.50", "en")).toBe(1200.5);
    expect([parseAmount("", "en"), parseAmount("-4", "en"), parseAmount("abc", "th")]).toEqual([
      0, 0, 0,
    ]);
  });
});

describe("analyseMenu", () => {
  it("sorts the English example into the groups its page describes", () => {
    const r = analyseMenu([
      { price: 19, cost: 5.2, sold: 310 },
      { price: 22, cost: 7.4, sold: 240 },
      { price: 21, cost: 8.1, sold: 180 },
      { price: 18, cost: 4.6, sold: 70 },
      { price: 29, cost: 14.5, sold: 60 },
    ])!;
    expect(r.averageMargin).toBeCloseTo(13.85, 2);
    expect(r.popularFrom).toBeCloseTo(0.14, 6);
    expect(r.dishes.map((d) => d?.kind)).toEqual([
      "workhorse",
      "star",
      "workhorse",
      "weak",
      "puzzle",
    ]);
  });

  it("skips incomplete lines and needs two dishes with sales", () => {
    expect(analyseMenu([{ price: 10, cost: 3, sold: 5 }])).toBeNull();
    expect(
      analyseMenu([
        { price: 10, cost: 3, sold: 0 },
        { price: 9, cost: 2, sold: 0 },
      ])
    ).toBeNull();
    const r = analyseMenu([
      { price: 10, cost: 3, sold: 5 },
      { price: 0, cost: 2, sold: 9 },
      { price: 9, cost: 2, sold: 5 },
    ])!;
    expect(r.counted).toBe(2);
    expect(r.dishes[1]).toBeNull();
    // Equal margins and equal sales: both on the line, both stars.
    expect(r.dishes[0]?.kind).toBe("star");
  });
});

describe("computeBreakEven", () => {
  it("matches the French page's worked example", () => {
    const r = computeBreakEven({
      fixedCosts: 14500,
      averageSpend: 18,
      variableShare: 0.32,
      openDays: 24,
      customersPerDay: 60,
    })!;
    expect(Math.round(r.salesPerMonth)).toBe(21324);
    expect(r.customersPerDay).toBe(50);
    expect(Math.round(r.result!)).toBe(3126);
    expect(r.safety).toBeCloseTo(0.177, 3);
  });

  it("gives no result when costs eat every sale", () => {
    const base = { fixedCosts: 100, averageSpend: 10, openDays: 20, customersPerDay: 0 };
    expect(computeBreakEven({ ...base, variableShare: 1 })).toBeNull();
    expect(computeBreakEven({ ...base, variableShare: 0.5 })?.result).toBeNull();
  });
});

describe("the menu engineering page", () => {
  it("stops at the limit, then offers the Excel file", () => {
    open("menu-engineering-calculator");
    const add = screen.getByRole("button", { name: "Add a dish" });
    for (let i = 5; i < DISH_LIMIT; i++) fireEvent.click(add);
    expect(add).toBeDisabled();
    const note = screen.getByRole("status");
    expect(note).toHaveTextContent("8 dishes");
    expect(within(note).getByRole("link")).toHaveAttribute(
      "href",
      "/templates/menu-engineering-calculator.xlsx"
    );
    expect(trackEvent).toHaveBeenCalledWith("tool_limit", expect.anything());
    expect(trackEvent).toHaveBeenCalledWith("tool_use", expect.anything());
  });
});

describe("the break-even page", () => {
  it("turns to a loss and says how much is missing", () => {
    open("kalkulator-bep");
    expect(screen.getByText("37 pelanggan per hari")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("textbox", { name: "Pelanggan per hari sekarang" }), {
      target: { value: "30" },
    });
    expect(screen.getByText("Rugi di tingkat sekarang")).toBeInTheDocument();
    expect(screen.getByText(/harus naik 21%/)).toBeInTheDocument();
  });
});

describe("what the free version cannot do", () => {
  const withTool = LANDING_PAGES.filter((p) => p.tool && p.group !== "opening-rules");

  it.each(withTool.map((p) => [p.slug, p] as const))("is stated on %s", (_, page) => {
    const limits = freeLimits(page.group, page.locale);
    expect(limits.length).toBeGreaterThanOrEqual(2);
    for (const l of limits) {
      expect(l.cannot).toBeTruthy();
      expect(l.epidom).toBeTruthy();
      if (page.locale === "fr") expect(l.cannot + l.epidom).not.toMatch(/ [:;?!]/);
    }
  });

  it("names the plan and leads to the page's own next step, and to the team", () => {
    open("restaurant-roster-template");
    const box = screen.getByRole("region", { name: "What the free version cannot do" });
    expect(box).toHaveTextContent("(Operations plan)");
    expect(within(box).getByRole("link", { name: "See pricing →" })).toHaveAttribute(
      "href",
      "/en/pricing"
    );
    expect(within(box).getByRole("link", { name: /Ask us/ })).toHaveAttribute(
      "href",
      "/en/contact"
    );
  });

  it("gives every menu engineering page its workbook", () => {
    for (const p of LANDING_PAGES.filter((x) => x.tool === "menu-engineering"))
      expect(existsSync(resolve("public/templates", `${p.slug}.xlsx`)), p.slug).toBe(true);
  });
});
