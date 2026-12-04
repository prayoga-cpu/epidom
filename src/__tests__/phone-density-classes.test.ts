import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Class-only phone changes (3.55.0) that a jsdom render cannot see: layout is
 * measured in Chromium at 390 px, and these pin the classes that produce it so a
 * later edit does not drop one by accident. Each line names what it keeps.
 */
function source(path: string): string {
  return readFileSync(join(process.cwd(), "src", path), "utf8");
}

describe("phone density: class-only changes stay in place", () => {
  it("the bell's unread count is 11 px on the phone bar, not on the POS bar", () => {
    const bell = source("features/dashboard/shared/notification-bell.tsx");
    expect(bell).toMatch(/!isPos && "max-sm:top-1 max-sm:right-1 max-sm:size-\[18px\] max-sm:text-\[11px\]"/);
  });

  it("the top-bar logo link is a block with 5 px of padding below sm", () => {
    const bar = source("features/dashboard/shared/topbar.tsx");
    expect(bar).toContain("max-sm:[&>a]:block");
    expect(bar).toContain("max-sm:[&>a]:py-[5px]");
  });

  it("the store select is 16 px and 40 px tall on a phone, 36 px from sm", () => {
    const sw = source("features/dashboard/shared/store-switcher.tsx");
    expect(sw).toContain("h-10 w-[140px] text-base sm:h-9");
    expect(sw).toContain("sm:text-sm");
  });

  it("the Finance table wrappers bleed 8 px on a phone only (-mx-2, sm:mx-0)", () => {
    for (const file of [
      "features/dashboard/finance/components/finance-client.tsx",
      "features/dashboard/finance/components/finance-insight-tabs.tsx",
    ]) {
      const text = source(file);
      expect(text).toContain('className="-mx-2 overflow-x-auto sm:mx-0"');
      expect(text).not.toMatch(/className="-mx-4 overflow-x-auto/);
    }
  });

  it("the stock quick actions are three columns on a phone, a column from md", () => {
    const stock = source("features/dashboard/management/edit-stock/edit-stock.tsx");
    expect(stock).toContain("max-sm:grid max-sm:grid-cols-3 md:w-auto md:flex-row");
  });

  it("the storefront tabs are a 2 x 2 grid below sm and gold-700 (not 400) in light mode, the base cream in dark", () => {
    const sf = source("features/storefront/editor/components/storefront-editor-client.tsx");
    expect(sf).toContain("max-sm:grid max-sm:h-auto max-sm:grid-cols-2 sm:inline-flex sm:w-auto");
    // gold-400 on a white tab is about 1.7:1; 700 is 5.4:1. Dark is left to the base tab (cream, as in 3.54.1): no dark override.
    expect(sf).not.toMatch(/(?<!dark:)data-\[state=active\]:text-\[var\(--epi-gold-400\)\]/);
    expect(sf.match(/data-\[state=active\]:text-\[var\(--epi-gold-700\)\]/g)).toHaveLength(4);
    expect(sf).not.toMatch(/dark:data-\[state=active\]:text-/);
  });

  it("the Schedule log tabs share the row and wrap their labels below sm", () => {
    const log = source("features/dashboard/schedule/components/schedule-log.tsx");
    expect(log).toContain("max-sm:grid max-sm:h-auto max-sm:w-full max-sm:auto-cols-fr max-sm:grid-flow-col");
    expect(log.match(/className=\{PHONE_WRAPPING_TAB\}/g)).toHaveLength(3);
  });

  it("the Schedule day heading sits under the page h1 as an h2", () => {
    const grid = source("features/dashboard/schedule/components/schedule-week-grid.tsx");
    expect(grid).not.toContain("<h3");
    expect(grid).toContain('<h2 className="flex items-center gap-2">');
  });

  it("the date range picker may shrink in a grid cell below sm", () => {
    const picker = source("components/ui/date-range-picker.tsx");
    expect(picker).toContain("max-sm:min-w-0");
    // ...and wraps its label rather than cutting the end date.
    expect(picker).not.toContain("max-sm:truncate");
    expect(picker).toContain("max-sm:whitespace-normal");
    expect(picker).toContain("max-sm:min-h-9");
  });

  it("a money figure on Shifts is never cut (no truncate on the Stat value; the net has its own row)", () => {
    const shifts = source("features/dashboard/shifts/components/shifts-client.tsx");
    const stat = shifts.slice(shifts.indexOf("function Stat"), shifts.indexOf("The manager's shift report"));
    expect(stat).toContain("max-sm:break-words");
    // the net (the long figure) has a row of its own on a phone
    expect(shifts).toContain('className="max-sm:col-span-3"');
    // the label may truncate; the figure (the second <p>) may not
    const figure = stat.slice(stat.lastIndexOf("<p className={cn("));
    expect(figure).not.toContain("truncate");
  });

  it("the account activity tabs wrap onto a second row on a phone", () => {
    const log = source("features/dashboard/profile/components/activity-log-card.tsx");
    expect(log).toContain('className="flex flex-wrap gap-2"');
  });

  it("table frames bleed 8 px (the page gutter), never -mx-4", () => {
    const customers = source("features/dashboard/customers/components/customers-table.tsx");
    expect(customers).toContain('"-mx-2 overflow-x-auto sm:mx-0"');
    expect(customers).not.toContain("-mx-4 overflow-x-auto");
  });
});
