import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { mockPhoneViewport } from "@/test/phone-viewport";

vi.mock("@/components/lang/i18n-provider", () => ({
  useI18n: () => ({ t: (k: string) => k, locale: "en" }),
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock("@/features/dashboard/shared/hooks/use-owner-pin", () => ({
  useOwnerPinStatus: () => ({ data: { hasPin: true } }),
  useSetOwnerPin: () => ({ mutateAsync: vi.fn(), isPending: false }),
}));
vi.mock("@/features/dashboard/shared/set-owner-pin-dialog", () => ({ SetOwnerPinDialog: () => null }));
// The real PhoneInput imports phone-input.css, which vitest's PostCSS config
// cannot load; the add/edit dialogs are not under test here.
vi.mock("@/components/ui/phone-input", () => ({ PhoneInput: () => null }));
vi.mock("@/lib/api/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api/client")>();
  return { ...actual, apiClient: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() } };
});

import { apiClient } from "@/lib/api/client";
import { StaffClient } from "../staff-client";

const get = vi.mocked(apiClient.get);

function member(id: string, name: string, role: string, over: Record<string, unknown> = {}) {
  return {
    id,
    name,
    username: name.toLowerCase(),
    email: null,
    whatsapp: null,
    role,
    customRoleLabel: null,
    allowedPages: [],
    isActive: true,
    inviteStatus: null,
    payType: "NONE",
    payRate: null,
    overtimeRate: null,
    allowances: [],
    contractType: null,
    createdAt: "2026-09-01T00:00:00.000Z",
    ...over,
  };
}

/**
 * Below sm a member is one row: name, role and the two actions as 32 px icon
 * buttons (they were two full-width buttons on a row of their own), badges on a
 * line under it. The security notice stops at three lines with a "Read more".
 */
let restoreViewport: () => void;
beforeEach(() => {
  restoreViewport = mockPhoneViewport();
  get.mockReset();
  get.mockResolvedValue({
    staff: [member("st-lea", "Lea", "MANAGER"), member("st-sam", "Sam", "CASHIER")],
  });
});
afterEach(() => restoreViewport());

/** jsdom has no layout: give the notice paragraph a content and a visible height. */
function mockNoticeHeights(scrollHeight: number, clientHeight: number) {
  const scroll = vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(scrollHeight);
  const client = vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(clientHeight);
  return () => {
    scroll.mockRestore();
    client.mockRestore();
  };
}

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
  return render(
    <QueryClientProvider client={client}>
      <StaffClient
        storeId="s1"
        currentUserId="u1"
        currentUserName="Owner Name"
        currentUserEmail="owner@example.com"
        storeTimeZoneLabel="GMT+1"
      />
    </QueryClientProvider>
  );
}

describe("StaffClient on a phone", () => {
  it("each member's edit and deactivate are icon buttons on the member's own row, named for them", async () => {
    renderPage();
    const edit = await screen.findByRole("button", { name: "common.actions.edit — Lea" });
    const deactivate = screen.getByRole("button", { name: "pages.staffDeactivateConfirm — Lea" });
    // Same row as the name: one parent holds the name, the role and both buttons.
    const row = edit.parentElement!.parentElement!;
    expect(within(row).getByText("Lea")).toBeInTheDocument();
    expect(within(row).getByRole("button", { name: "pages.staffDeactivateConfirm — Lea" })).toBe(
      deactivate
    );
    // Icon only: the label is the name, not visible text.
    expect(edit).not.toHaveTextContent("common.actions.edit");
    expect(edit.className.split(/\s+/)).toContain("size-8");
  });

  it("clamps the security notice to three lines with a Read more that expands it", async () => {
    const restore = mockNoticeHeights(60, 36);
    renderPage();
    const notice = screen.getByText("pages.staffSecurityNotice");
    expect(notice.className.split(/\s+/)).toContain("line-clamp-3");
    const more = screen.getByRole("button", { name: "pages.staffSecurityNoticeMore" });
    expect(more).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(more);
    expect(notice.className.split(/\s+/)).not.toContain("line-clamp-3");
    expect(screen.getByRole("button", { name: "pages.staffSecurityNoticeLess" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    restore();
  });

  it("shows no Read more when the notice is not cut", async () => {
    const restore = mockNoticeHeights(36, 36);
    renderPage();
    await screen.findByRole("button", { name: "common.actions.edit — Lea" });
    expect(screen.getByText("pages.staffSecurityNotice")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "pages.staffSecurityNoticeMore" })).toBeNull();
    restore();
  });
});
