import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { mockPhoneViewport } from "@/test/phone-viewport";

vi.mock("@/components/lang/i18n-provider", () => ({
  useI18n: () => ({
    t: (k: string) => k,
    formatDateTime: (d: string) => `DT(${d})`,
    formatTimeOnly: (d: string) => `T(${d})`,
  }),
}));
vi.mock("@/components/providers/currency-provider", () => ({
  useCurrency: () => ({ currency: "EUR", formatPrice: (v: number, c?: string) => `${c} ${v}` }),
}));
vi.mock("@/components/ui/date-range-field", () => ({
  DateRangeField: () => <div data-testid="range" />,
}));
vi.mock("@/lib/api/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api/client")>();
  return { ...actual, apiClient: { get: vi.fn() } };
});

import { apiClient } from "@/lib/api/client";
import { ShiftsClient } from "../shifts-client";

const get = vi.mocked(apiClient.get);

/**
 * Below sm each shift and each cash entry is a block of rows instead of a 720 /
 * 640 px table that scrolls sideways; every amount keeps its column's name.
 */
let restoreViewport: () => void;
beforeEach(() => {
  restoreViewport = mockPhoneViewport();
  get.mockReset();
  get.mockImplementation(async (url: string) =>
    url.endsWith("/finance/cash-reconciliation")
      ? {
          shifts: [
            {
              shiftId: "clshift000000000000000001",
              staffId: "clstaff000000000000000001",
              staffName: "Sam",
              openedAt: "2026-09-18T10:00:00",
              closedAt: "2026-09-18T18:00:00",
              isOpen: false,
              isFlagged: true,
              openingCash: 50,
              cashSales: 80,
              expectedCash: 130,
              closingCash: 125,
              cashDifference: -5,
            },
          ],
        }
      : {
          records: [
            {
              id: "cash-1",
              timestamp: "2026-09-18T12:00:00.000Z",
              staffName: "Sam",
              type: "CASH_OUT",
              origin: "movement",
              notes: "Milk from the corner shop",
              amount: 12,
            },
          ],
        }
  );
});
afterEach(() => restoreViewport());

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
  return render(
    <QueryClientProvider client={client}>
      <ShiftsClient
        storeId="s1"
        staff={[{ id: "clstaff000000000000000001", name: "Sam", role: "CASHIER" }]}
        canCloseShifts
      />
    </QueryClientProvider>
  );
}

describe("ShiftsClient on a phone", () => {
  it("each shift is a block: when and who, the gap, then the labelled amounts and the report", async () => {
    renderPage();
    const rows = await screen.findByTestId("shift-report-rows");
    expect(screen.queryByRole("table")).toBeNull();
    expect(await within(rows).findByText("Sam")).toBeInTheDocument();
    expect(within(rows).getByText(/pos\.shift\.differenceShort/)).toHaveTextContent("EUR 5");
    expect(rows).toHaveTextContent("pages.financeOpeningCash EUR 50");
    expect(rows).toHaveTextContent("pages.financeClosingCash EUR 125");
    expect(within(rows).getByRole("link", { name: "pos.shift.openReport" })).toBeInTheDocument();
  });

  it("each cash entry is a row: who, what, when, how much and why", async () => {
    renderPage();
    fireEvent.mouseDown(screen.getByRole("tab", { name: "pages.shiftsCashLogTab" }), { button: 0 });
    const rows = await screen.findByTestId("cash-log-rows");
    expect(await within(rows).findByText("clockInOut.typeCashOut")).toBeInTheDocument();
    expect(within(rows).getByText("EUR 12")).toBeInTheDocument();
    expect(within(rows).getByText("Milk from the corner shop")).toBeInTheDocument();
    expect(within(rows).getByText("DT(2026-09-18T12:00:00.000Z)")).toBeInTheDocument();
  });
});
