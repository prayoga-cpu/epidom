import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

/**
 * The phone menu drawer's Account block (NavUserDrawerSection) sits on the
 * drawer's card: white in light mode. 3.54.1 measured every row in Chromium and
 * moved each light-mode colour under 4.5:1 to a darker shade (red-500 3.8:1,
 * emerald-600 3.7, amber-600 3.2; the Staff badge 2.8). The badges are 12 px
 * on a phone, the phone standard's floor; from sm the avatar dropdown, which
 * shares RoleBadge, keeps its look, so the badge's phone classes are max-sm:.
 */

const h = vi.hoisted(() => ({
  actingAsStaff: false,
  adminAccess: { full: true, sections: [] as string[], partner: true },
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/components/lang/i18n-provider", () => ({
  useI18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/lib/auth-client", () => ({
  useUser: () => ({ user: { name: "Camille", email: "camille@example.test" } }),
}));
vi.mock("@/features/dashboard/profile/hooks/use-profile", () => ({
  useProfile: () => ({ data: { image: null, adminAccess: h.adminAccess } }),
}));
vi.mock("@/features/dashboard/shared/hooks/use-current-store", () => ({
  useCurrentStore: () => ({ storeId: "s1" }),
}));
vi.mock("@/features/dashboard/shared/hooks/use-account-switcher", () => ({
  useAccountSwitcher: () => ({
    posSession: { checkStale: vi.fn(), staffName: "Rina", staffRole: "CASHIER", allowedPages: [] },
    actingAsStaff: h.actingAsStaff,
    hasSwitchableStaff: false,
    handleSwitchAccount: vi.fn(),
    handleReturnToPicker: vi.fn(),
    handleOwnerAccountLogout: vi.fn(),
  }),
}));
// The dialog needs providers this test does not mount; it is closed anyway.
vi.mock("@/features/dashboard/shared/account-access-dialog", () => ({
  AccountAccessDialog: () => null,
}));

import { NavUserDrawerSection } from "@/features/dashboard/shared/nav-user";

const classesOf = (label: string) =>
  screen.getByRole("button", { name: label }).className.split(/\s+/);

beforeEach(() => {
  h.actingAsStaff = false;
  h.adminAccess = { full: true, sections: [], partner: true };
});

describe("phone drawer Account block: every coloured row reads on the white card", () => {
  it.each([
    ["nav.adminPanel", "text-red-600", "dark:text-red-500"],
    ["nav.revenueReport", "text-emerald-700", "dark:text-emerald-400"],
    ["partnerPortal.menuItem", "text-amber-700", "dark:text-amber-400"],
    ["nav.logoutOwnerAccount", "text-red-600", "dark:text-red-500"],
  ])("%s: %s in light mode, %s in dark", (label, light, dark) => {
    render(<NavUserDrawerSection />);
    const classes = classesOf(label);
    expect(classes).toEqual(expect.arrayContaining([light, dark]));
    // The shades measured under 4.5:1 on white must not come back.
    for (const failing of ["text-red-500", "text-emerald-600", "text-amber-600"]) {
      expect(classes).not.toContain(failing);
    }
  });

  it("the Beta badge: violet-300 in dark mode (2.7:1 before), 12 px on a phone, 9 px from sm", () => {
    render(<NavUserDrawerSection />);
    const classes = screen.getByText("Beta").className.split(/\s+/);
    expect(classes).toEqual(
      expect.arrayContaining(["text-violet-600", "dark:text-violet-300", "text-[9px]", "max-sm:text-xs"])
    );
  });

  it("the Staff badge: a darker amber at every width (2.8:1 in light, 4.5 in dark before), 12 px on a phone", () => {
    h.actingAsStaff = true;
    render(<NavUserDrawerSection />);
    const classes = screen.getByText("nav.staff").className.split(/\s+/);
    expect(classes).toEqual(
      expect.arrayContaining(["text-amber-800", "dark:text-amber-400", "max-sm:text-xs", "text-[9px]"])
    );
    expect(classes).not.toContain("text-amber-600");
  });
});

// The avatar dropdown (iPad top bar, desktop rail) is a white popover in light
// mode, where its account rows were red-400 (2.9:1) and emerald-400 (1.9:1).
// Its items are Radix menu items that only render once opened, so the guard
// reads the source: a 400 shade may only be a dark-mode colour.
describe("avatar dropdown (sm and up): the coloured account rows read on the white popover", () => {
  it("no light-mode 400 shade in nav-user.tsx", async () => {
    const { readFileSync } = await import("node:fs");
    const { join } = await import("node:path");
    const source = readFileSync(
      join(process.cwd(), "src/features/dashboard/shared/nav-user.tsx"),
      "utf8"
    );
    const lightFourHundreds = [...source.matchAll(/(\S*)text-(red|emerald|amber)-400\b/g)]
      .map((m) => m[0])
      .filter((cls) => !cls.split(":").includes("dark"));
    expect(lightFourHundreds).toEqual([]);
    for (const shade of [
      "text-red-600 focus:bg-red-500/10 focus:text-red-700 dark:text-red-400",
      "text-emerald-700 focus:bg-emerald-500/10 focus:text-emerald-700 dark:text-emerald-400",
      "text-amber-700 focus:bg-amber-500/10 focus:text-amber-700 dark:text-amber-400",
    ]) {
      expect(source).toContain(shade);
    }
  });
});
