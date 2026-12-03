import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mockPhoneViewport } from "@/test/phone-viewport";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

vi.mock("@/components/lang/i18n-provider", () => ({
  useI18n: () => ({ t: (k: string) => k, intlLocale: "en", dateLocale: undefined }),
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock("@/components/ui/date-range-field", () => ({ DateRangeField: () => <div /> }));
vi.mock("@/lib/api/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api/client")>();
  return {
    ...actual,
    apiClient: {
      get: vi.fn(async (url: string) =>
        url.endsWith("/schedule-shifts") ? { scheduleShifts: [] } : { schedules: [] }
      ),
      post: vi.fn(),
    },
  };
});

// The switch is what is under test, not the screens it chooses between.
vi.mock("../schedule-image-panel", () => ({
  ScheduleImagePanel: ({ rangeFrom, rangeTo }: { rangeFrom: string; rangeTo: string }) => (
    <p>
      IMAGE PANEL {rangeFrom} {rangeTo}
    </p>
  ),
}));
vi.mock("../schedule-log", () => ({ ScheduleLog: () => <p>LOG</p> }));
vi.mock("../my-schedule-list", () => ({ MyScheduleList: () => <p>MY SCHEDULE</p> }));
vi.mock("../schedule-grid-filters", () => ({ ScheduleGridFilters: () => <p>GRID FILTERS</p> }));
vi.mock("../schedule-shift-blocks-dialog", () => ({ ScheduleShiftBlocksDialog: () => null }));
vi.mock("../apply-shift-template-dialog", () => ({ ApplyShiftTemplateDialog: () => null }));
vi.mock("../staff-schedule-cell-dialog", () => ({ StaffScheduleCellDialog: () => null }));
vi.mock("../schedule-day-detail-dialog", () => ({ ScheduleDayDetailDialog: () => null }));

import { ScheduleClient } from "../schedule-client";

const STAFF = [{ id: "clstaff000000000000000001", name: "Sam", role: "CASHIER" as const }];

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
  return render(
    <QueryClientProvider client={client}>
      <ScheduleClient storeId="s1" staff={STAFF} canManage viewerStaffMemberId={null} />
    </QueryClientProvider>
  );
}

/**
 * Below sm the toolbar's three buttons share one row with short labels
 * ("Blocks", "Template", "Publish"); each keeps its full label as its name,
 * which contains the short one, so voice control still finds it. From sm the
 * labels are the full ones (schedule-client-view.test.tsx, desktop width).
 */
let restoreViewport: () => void;
beforeEach(() => {
  localStorage.clear();
  restoreViewport = mockPhoneViewport();
});
afterEach(() => restoreViewport());

describe("ScheduleClient toolbar on a phone", () => {
  it("shows the short labels and keeps the full ones as the buttons' names", () => {
    renderPage();
    const blocks = screen.getByRole("button", { name: "pages.scheduleManageBlocks" });
    expect(blocks).toHaveTextContent("pages.scheduleManageBlocksShort");
    const template = screen.getByRole("button", { name: "pages.scheduleApplyTemplate" });
    expect(template).toHaveTextContent("pages.scheduleApplyTemplateShort");
    const publish = screen.getByRole("button", { name: "pages.schedulePublishWeek" });
    expect(publish).toHaveTextContent("pages.schedulePublishWeekShort");
  });

  it("puts the three in one row that does not wrap", () => {
    renderPage();
    const row = screen.getByRole("button", { name: "pages.scheduleManageBlocks" }).parentElement!;
    expect(row.className.split(/\s+/)).toEqual(
      expect.arrayContaining(["max-sm:flex-nowrap", "max-sm:w-full", "flex-wrap"])
    );
  });
});
