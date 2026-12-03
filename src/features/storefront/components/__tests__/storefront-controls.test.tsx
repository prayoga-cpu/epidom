import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";

/**
 * The storefront's language pill and light/dark toggle are 60% see-through
 * (bg-muted/60). On the profile page they sit over the store's hero photo or
 * gradient, where Chromium measured the moon at 2.0:1 over a dark photo in
 * light mode, 2.5:1 for the sun over a bright one in dark mode, and 2.97:1 over
 * the demo café's own gradient (3.54.1). On a phone they are solid there; the
 * headers of the other storefront pages, and every width from sm, are unchanged.
 */

vi.mock("@/components/lang/i18n-provider", () => ({
  useI18n: () => ({ t: (k: string) => k, locale: "en", setLocale: vi.fn() }),
}));
vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme: vi.fn() }),
}));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
// PublicProfile renders this probe, so the test can read what the hero passes.
vi.mock("@/features/storefront/components/storefront-controls", () => ({
  StorefrontControls: ({ overlay = false }: { overlay?: boolean }) => (
    <span data-testid="storefront-controls" data-overlay={String(overlay)} />
  ),
}));
// Only used by the reservation modal, but it imports a stylesheet that
// vitest's PostCSS pipeline can't process.
vi.mock("@/components/ui/phone-input", () => ({ PhoneInput: () => null }));
vi.mock("@/features/storefront/hooks/use-track-storefront-event", () => ({
  trackEvent: vi.fn(),
  useTrackPageView: vi.fn(),
}));

import { PublicProfile } from "../public-profile";

type Controls = typeof import("../storefront-controls").StorefrontControls;
let Real: Controls;
beforeEach(async () => {
  ({ StorefrontControls: Real } = await vi.importActual<typeof import("../storefront-controls")>(
    "../storefront-controls"
  ));
});

const pills = () => [
  screen.getByRole("group", { name: "common.language.label" }),
  screen.getByRole("button", { name: "common.theme.toggle" }),
];

describe("StorefrontControls over the hero", () => {
  it("overlay: solid card pills on a phone, the same see-through pills from sm", () => {
    render(<Real overlay />);
    for (const el of pills()) {
      const classes = el.className.split(/\s+/);
      expect(classes).toEqual(expect.arrayContaining(["max-sm:bg-card", "bg-muted/60"]));
      expect(classes).not.toContain("bg-card");
    }
  });

  it("in a page header (menu, item, orders, order status): unchanged at every width", () => {
    render(<Real />);
    for (const el of pills()) {
      const classes = el.className.split(/\s+/);
      expect(classes).toContain("bg-muted/60");
      expect(classes.filter((c) => c.startsWith("max-sm:"))).toEqual([]);
    }
  });

  it("the profile page's hero uses the overlay", () => {
    render(
      <PublicProfile
        storefront={{
          id: "sf-1",
          slug: "warung",
          displayName: "Warung Budi",
          tagline: null,
          description: null,
          logoUrl: null,
          heroImageUrl: null,
          themeColor: "#FF6B35",
          fontFamily: "Inter",
          whatsappNumber: null,
          instagramUrl: null,
          tiktokUrl: null,
          gofoodUrl: null,
          grabfoodUrl: null,
          shopeefoodUrl: null,
          googleMapsUrl: null,
          googleReviewUrl: null,
          customLinks: null,
          openingHours: null,
          acceptsOrders: false,
          acceptsReservations: false,
          reservableTables: [],
        }}
      />
    );
    expect(screen.getByTestId("storefront-controls")).toHaveAttribute("data-overlay", "true");
  });
});
