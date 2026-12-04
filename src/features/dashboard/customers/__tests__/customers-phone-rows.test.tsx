import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { mockPhoneViewport } from "@/test/phone-viewport";

vi.mock("@/components/lang/i18n-provider", () => {
  const TEXT: Record<string, string> = {
    "customers.table.phoneOrders": "{count} orders",
    "customers.table.phoneOrdersOne": "1 order",
    "customers.table.phoneOrdersNone": "0 orders",
    "customers.table.phoneLastVisit": "last visit {date}",
    "customers.table.phoneNoVisit": "no visit yet",
    "customers.table.phoneSince": "since {date}",
  };
  const t = (key: string) => TEXT[key] ?? key;
  return { useI18n: () => ({ t, intlLocale: "en-US" }) };
});
vi.mock("@/components/providers/currency-provider", async () => {
  const { makeUseCurrency } = await import("./helpers");
  return { useCurrency: makeUseCurrency(() => "EUR") };
});

import { en } from "@/locales/en";
import { fr } from "@/locales/fr";
import { id } from "@/locales/id";
import { th } from "@/locales/th";
import { CustomersTable, CustomersTableSkeleton } from "../components/customers-table";
import { makeCustomer } from "./helpers";

/**
 * The phone row's second line used to read "12 · 3 Dec 2026": two values with
 * nothing saying what they were. Every value is labelled now, in each language
 * (the keys are in en / fr / id / th, checked by the locale parity tests).
 */
let restoreViewport: () => void;
beforeEach(() => {
  restoreViewport = mockPhoneViewport();
});
afterEach(() => restoreViewport());

function renderRows(customers: ReturnType<typeof makeCustomer>[]) {
  render(
    <CustomersTable
      customers={customers}
      loyaltyEnabled
      onSelect={vi.fn()}
      hasMore={false}
      isLoadingMore={false}
      onLoadMore={vi.fn()}
    />
  );
}

describe("CustomersTable on a phone: labelled values", () => {
  it("says what each number is: orders and the last visit", () => {
    renderRows([
      makeCustomer({ orderCount: 12, lastOrderAt: "2026-12-03T10:00:00.000Z" }),
    ]);
    expect(screen.queryByRole("table")).toBeNull();
    expect(screen.getByText(/12 orders · last visit Dec 3, 2026/)).toBeInTheDocument();
  });

  it("one order is singular, and no visit yet is said, not shown as a dash", () => {
    renderRows([
      makeCustomer({ id: "c1", orderCount: 1, lastOrderAt: "2026-12-03T10:00:00.000Z" }),
      makeCustomer({ id: "c2", name: "Budi", orderCount: 0, lastOrderAt: null }),
    ]);
    expect(screen.getByText(/^1 order · last visit/)).toBeInTheDocument();
    expect(screen.getByText(/0 orders · no visit yet/)).toBeInTheDocument();
  });

  it("zero orders read from their own key, so a language can say « 0 commande »", () => {
    renderRows([makeCustomer({ orderCount: 0, lastOrderAt: null })]);
    expect(screen.getByText(/^0 orders · no visit yet/)).toBeInTheDocument();
  });

  it("without a phone or e-mail, the date on the left says it is the first visit", () => {
    renderRows([
      makeCustomer({
        phone: null,
        email: null,
        createdAt: "2026-01-05T10:00:00.000Z",
      }),
    ]);
    expect(screen.getByText("since Jan 5, 2026")).toBeInTheDocument();
  });

  it("keeps the whole contact on its own line, apart from the counts", () => {
    renderRows([
      makeCustomer({
        phone: "+33 6 12 34 61 43",
        email: "adam.henry@example.com",
        orderCount: 26,
      }),
    ]);
    const contact = screen.getByText("+33 6 12 34 61 43 · adam.henry@example.com");
    const counts = screen.getByText(/26 orders · last visit/);
    expect(contact).not.toBe(counts);
    expect(contact.className).not.toContain("truncate");
    expect(contact.contains(counts)).toBe(false);
  });
});

describe("CustomersTableSkeleton", () => {
  it("on a phone is placeholder rows, not a 720 px table", () => {
    const { container } = render(<CustomersTableSkeleton loyaltyEnabled />);
    expect(screen.queryByRole("table")).toBeNull();
    expect(container.querySelectorAll("li")).toHaveLength(6);
  });
});

describe("customers.table order counts, per language", () => {
  const tables = { en, fr, id, th } as unknown as Record<
    string,
    { customers: { table: Record<string, string> } }
  >;

  it("French uses the singular for 0 and 1; English, Indonesian and Thai keep their own forms", () => {
    expect(tables.fr.customers.table.phoneOrdersNone).toBe("0 commande");
    expect(tables.fr.customers.table.phoneOrdersOne).toBe("1 commande");
    expect(tables.fr.customers.table.phoneOrders).toBe("{count} commandes");
    expect(tables.en.customers.table.phoneOrdersNone).toBe("0 orders");
    expect(tables.id.customers.table.phoneOrdersNone).toBe("0 pesanan");
    expect(tables.th.customers.table.phoneOrdersNone).toBe("0 ออเดอร์");
  });
});
