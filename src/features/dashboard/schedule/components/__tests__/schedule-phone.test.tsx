import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { mockPhoneViewport } from "@/test/phone-viewport";

vi.mock("@/components/lang/i18n-provider", () => ({
  useI18n: () => ({
    t: (k: string) =>
      k === "pages.attendanceDurationHourUnit" ? "h" : k === "pages.attendanceDurationMinuteUnit" ? "m" : k,
    formatDateTime: (d: string) => `DT(${d})`,
    formatDate: (d: string) => `D(${d})`,
    intlLocale: "en-US",
    dateLocale: undefined,
  }),
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock("@/components/ui/date-range-field", () => ({
  DateRangeField: () => <div data-testid="range" />,
}));
vi.mock("@/lib/api/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api/client")>();
  return { ...actual, apiClient: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() } };
});

import { apiClient } from "@/lib/api/client";
import { ScheduleWeekGrid, type ScheduleWeekGridEntry } from "../schedule-week-grid";
import { ScheduleLog } from "../schedule-log";
import { PayrollPanel } from "../payroll-panel";

const get = vi.mocked(apiClient.get);

/**
 * Below sm (usePhone) the Back Office roster, the attendance log, the hours and
 * the salary are rows of two or three lines instead of tables 760-980 px wide
 * that scroll sideways; the data and the actions are the same. From sm the
 * tables are unchanged (the other suites, which run at desktop width).
 */
let restoreViewport: () => void;
beforeEach(() => {
  restoreViewport = mockPhoneViewport();
});
afterEach(() => restoreViewport());

const DAYS = ["2026-09-21", "2026-09-22", "2026-09-23"];
const STAFF = [
  { id: "st-zed", name: "Zed", role: "CASHIER" as const },
  { id: "st-amy", name: "Amy", role: "KITCHEN" as const },
];

function entry(over: Partial<ScheduleWeekGridEntry> & { id: string; staffId: string; date: string }) {
  const { staffId, ...rest } = over;
  return {
    scheduleShiftId: null,
    customStartTime: null,
    customEndTime: null,
    isDayOff: false,
    department: null,
    notes: null,
    status: "DRAFT",
    scheduleShift: null,
    staffMember: { id: staffId, name: STAFF.find((s) => s.id === staffId)!.name },
    ...rest,
  } as ScheduleWeekGridEntry;
}

const MORNING = entry({
  id: "e-morning",
  staffId: "st-zed",
  date: "2026-09-21T00:00:00.000Z",
  scheduleShiftId: "blk-am",
  scheduleShift: { name: "Morning", startTime: "08:00", endTime: "14:00", color: "#ff0000" },
  status: "PUBLISHED",
});
const OFF = entry({ id: "e-off", staffId: "st-amy", date: "2026-09-22T00:00:00.000Z", isDayOff: true });

describe("ScheduleWeekGrid on a phone (Back Office)", () => {
  function renderDays(props: Partial<Parameters<typeof ScheduleWeekGrid>[0]> = {}) {
    const handlers = { onDayClick: vi.fn(), onEntryClick: vi.fn(), onAddClick: vi.fn() };
    render(
      <ScheduleWeekGrid
        days={DAYS}
        staff={STAFF}
        entries={[MORNING, OFF]}
        today="2026-09-22"
        showStatus
        {...handlers}
        {...props}
      />
    );
    return handlers;
  }

  it("lists the roster one day at a time, no table", () => {
    renderDays();
    expect(screen.queryByRole("table")).toBeNull();
    expect(screen.getAllByTestId("schedule-day")).toHaveLength(3);
  });

  it("names each entry with its person, status as text, and opens it", () => {
    const { onEntryClick } = renderDays();
    const monday = screen.getAllByTestId("schedule-day")[0];
    expect(within(monday).getByText("Zed")).toBeInTheDocument();
    const chip = within(monday).getByRole("button", { name: /Morning/ });
    expect(chip).toHaveTextContent("pages.schedulePublishedBadge");
    fireEvent.click(chip);
    expect(onEntryClick).toHaveBeenCalledWith("st-zed", "2026-09-21", "e-morning");
  });

  it("offers '+ name' for everyone free that day, and '+' beside someone already on", () => {
    const { onAddClick } = renderDays();
    const monday = screen.getAllByTestId("schedule-day")[0];
    const adds = within(monday).getAllByRole("button", { name: /pages\.scheduleAddShift/ });
    // Zed is on (one "+" beside his chip), Amy is free ("+ Amy").
    expect(adds).toHaveLength(2);
    fireEvent.click(within(monday).getByRole("button", { name: /pages\.scheduleAddShift · Amy/ }));
    expect(onAddClick).toHaveBeenCalledWith("st-amy", "2026-09-21");
  });

  it("shows a day off and opens the day's detail from its heading", () => {
    const { onDayClick } = renderDays();
    const tuesday = screen.getAllByTestId("schedule-day")[1];
    expect(within(tuesday).getByText("pages.scheduleDayOffOn")).toBeInTheDocument();
    fireEvent.click(within(tuesday).getAllByRole("button")[0]);
    expect(onDayClick).toHaveBeenCalledWith("2026-09-22");
  });

  it("an entry hidden by the block filter is a dot, not an add button", () => {
    renderDays({ matches: (e) => e.isDayOff });
    const monday = screen.getAllByTestId("schedule-day")[0];
    expect(within(monday).getByTestId("schedule-hidden-entry")).toBeInTheDocument();
    expect(within(monday).queryByRole("button", { name: /pages\.scheduleAddShift · Zed/ })).toBeNull();
  });

  it("POS Mode's read-only roster keeps its grid on a phone", () => {
    render(
      <ScheduleWeekGrid days={DAYS} staff={STAFF} entries={[MORNING]} today="2026-09-22" showStatus={false} />
    );
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.queryByTestId("schedule-day-list")).toBeNull();
  });
});

function renderWithClient(ui: ReactNode) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe("ScheduleLog on a phone", () => {
  beforeEach(() => {
    get.mockReset();
    get.mockImplementation(async (url: string) => {
      if (url.endsWith("/schedule/log")) {
        return {
          records: [
            {
              id: "att-1",
              timestamp: "2026-09-18T09:00:00.000Z",
              staffMemberId: "st-zed",
              staffName: "Zed",
              type: "CLOCK_IN",
              selfieUrl: "https://blob.example/in.jpg",
              locationLabel: "Front door",
            },
          ],
        };
      }
      if (url.endsWith("/attendance/hours")) {
        return {
          days: [
            {
              staffMemberId: "st-zed",
              staff: STAFF[0],
              date: "2026-09-18",
              pairs: [{ clockInTime: "09:00", clockOutTime: "17:30" }],
              openClockIn: null,
              hasLongPair: false,
              expectedMinutes: 480,
              expectedSource: "standard",
              expectedWindows: [],
              workedMinutes: 510,
              differenceMinutes: 30,
              overtimeMinutes: 0,
              status: "worked",
              overtime: { status: "none", paidMinutes: 0, pendingMinutes: 0, rejectedMinutes: 0, decision: null },
            },
          ],
          missingClockOuts: [],
          standardWorkMinutesPerDay: 480,
          overtimeRequiresApproval: false,
          selfStaffMemberId: null,
        };
      }
      return {};
    });
  });

  it("each clock event is a row: who and what, then when and where", async () => {
    renderWithClient(<ScheduleLog storeId="s1" staff={STAFF} />);
    const rows = await screen.findByTestId("attendance-log-rows");
    expect(screen.queryByRole("table")).toBeNull();
    expect(await within(rows).findByText("Zed")).toBeInTheDocument();
    expect(within(rows).getByText("clockInOut.typeClockIn")).toBeInTheDocument();
    expect(within(rows).getByText("DT(2026-09-18T09:00:00.000Z)")).toBeInTheDocument();
    expect(within(rows).getByText("Front door")).toBeInTheDocument();
    expect(within(rows).getByRole("button", { name: "pages.attendanceSelfieOpen" })).toBeInTheDocument();
  });

  it("each day of hours is a block whose figures are labelled", async () => {
    renderWithClient(<ScheduleLog storeId="s1" staff={STAFF} />);
    fireEvent.mouseDown(screen.getByRole("tab", { name: "pages.attendanceHoursTab" }), { button: 0 });
    const rows = await screen.findByTestId("attendance-hours-rows");
    expect(await within(rows).findByText("+30m")).toBeInTheDocument();
    expect(rows).toHaveTextContent("pages.attendanceInOutColumn 09:00–17:30");
    expect(rows).toHaveTextContent("pages.attendanceExpectedColumn 8h");
    expect(rows).toHaveTextContent("pages.attendanceWorkedColumn 8h 30m");
  });
});

describe("PayrollPanel on a phone", () => {
  beforeEach(() => {
    get.mockReset();
    get.mockResolvedValue({
      currency: "EUR",
      total: 1234,
      staff: [
        {
          staffMemberId: "st-zed",
          name: "Zed",
          payType: "HOURLY",
          daysPresent: 12,
          absentDays: 1,
          workedMinutes: 5790,
          differenceMinutes: 0,
          base: { kind: "hourly", amount: 1100, hours: 96.5, rate: 11.4 },
          allowances: [],
          allowanceTotal: 0,
          overtime: { amount: null, hours: 0, rate: null },
          paidOvertimeMinutes: 0,
          pendingOvertimeMinutes: 0,
          rejectedOvertimeMinutes: 0,
          total: 1234,
        },
      ],
    });
  });

  it("each person is one block: name, pay type and total, then labelled figures", async () => {
    renderWithClient(<PayrollPanel storeId="s1" from="2026-09-01" to="2026-09-30" staffId={null} />);
    const rows = await screen.findByTestId("payroll-rows");
    expect(screen.queryByRole("table")).toBeNull();
    expect(await within(rows).findByText("Zed")).toBeInTheDocument();
    expect(rows).toHaveTextContent("pages.payrollPayTypeHourly");
    expect(rows).toHaveTextContent("pages.payrollColumnDays 12");
    expect(rows).toHaveTextContent("pages.payrollColumnHours 96h 30m");
    expect(within(rows).getByText("pages.payrollAbsentDays")).toBeInTheDocument();
    expect(
      within(rows).getByRole("button", { name: "pages.payrollShowDetails — Zed" })
    ).toHaveAttribute("aria-expanded", "false");
  });
});
