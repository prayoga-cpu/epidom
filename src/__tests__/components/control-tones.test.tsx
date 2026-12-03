import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

/**
 * LangSwitcher, ThemeToggle and FeedbackButton default to a cream-on-navy look,
 * made for the navy bars (desktop rail, phone top bar, website header). Rendered
 * on a light card they vanish: from 2026-05-22 until 3.54.1 the phone menu
 * drawer (a white card in light mode) showed a cream-on-white language switcher
 * the owner could not see. Each one takes `tone="surface"` to follow the page
 * theme instead.
 *
 * The guard below reads every component: a control rendered without
 * `tone="surface"` must be in a file listed in DARK_SURFACES, with the reason
 * its surface is navy. A new place has to say which surface it sits on.
 */

vi.mock("next/navigation", () => ({
  usePathname: () => "/store/s1/home",
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("@/components/lang/i18n-provider", () => ({
  useI18n: () => ({ t: (key: string) => key, locale: "en", setLocale: vi.fn() }),
}));
vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme: vi.fn() }),
}));
// The dialog pulls in forms and the API client; this test only looks at the button.
vi.mock("@/features/dashboard/feedback/components/feedback-dialog", () => ({
  FeedbackDialog: () => null,
}));

import LangSwitcher from "@/components/lang/lang-switcher";
import { ThemeToggle } from "@/features/dashboard/shared/theme-toggle";
import { FeedbackButton } from "@/features/dashboard/feedback/components/feedback-button";

const SRC = join(process.cwd(), "src");
const CONTROLS = ["LangSwitcher", "ThemeToggle", "FeedbackButton"] as const;

/** Files allowed to render the default (cream) tone, and why their surface is navy in both themes. */
const DARK_SURFACES: Record<string, string> = {
  [`features${sep}dashboard${sep}shared${sep}desktop-sidebar.tsx`]:
    "the rail and its More popover are `dark` + --epi-navy-850 in both themes",
  [`features${sep}dashboard${sep}shared${sep}topbar.tsx`]:
    "the phone / tablet top bar is --epi-navy-850 in both themes",
  [`features${sep}marketing${sep}shared${sep}components${sep}site-header.tsx`]:
    "navy glass on the always-dark website, solid navy on a light app page ([data-app]); the phone menu is --epi-navy-850",
};

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (full.endsWith(".tsx")) out.push(full);
  }
  return out;
}

interface Usage {
  file: string;
  control: (typeof CONTROLS)[number];
  surface: boolean;
  tag: string;
}

/** Every `<LangSwitcher …>` / `<ThemeToggle …>` / `<FeedbackButton …>` opening tag, props included. */
function usagesIn(file: string): Usage[] {
  const text = readFileSync(file, "utf8");
  const rel = relative(SRC, file);
  const found: Usage[] = [];
  for (const control of CONTROLS) {
    const opening = new RegExp(`<${control}(?=[\\s/>])`, "g");
    for (const match of text.matchAll(opening)) {
      // Read to the tag's closing ">" outside any {expression} (an arrow's "=>" stays inside one).
      let depth = 0;
      let end = match.index + match[0].length;
      for (; end < text.length; end++) {
        const ch = text[end];
        if (ch === "{") depth++;
        else if (ch === "}") depth--;
        else if (ch === ">" && depth === 0) break;
      }
      const tag = text.slice(match.index, end + 1);
      const surface = /\btone\s*=\s*(?:"surface"|\{\s*["']surface["']\s*\})/.test(tag);
      found.push({ file: rel, control, surface, tag: tag.replace(/\s+/g, " ") });
    }
  }
  return found;
}

const SOURCE = walk(SRC).filter((f) => !f.includes(`${sep}__tests__${sep}`) && !f.includes(".test."));
const USAGES = SOURCE.flatMap(usagesIn);

describe("dark-toned controls only on navy surfaces", () => {
  it("finds the controls (the scan itself works)", () => {
    expect(USAGES.length).toBeGreaterThan(10);
  });

  it("every control without tone=\"surface\" is in a file whose surface is navy", () => {
    const offenders = USAGES.filter((u) => !u.surface && !(u.file in DARK_SURFACES)).map(
      (u) => `${u.file}: ${u.tag}`
    );
    expect(offenders).toEqual([]);
  });

  it("no stale entry: each listed file still renders a cream-toned control", () => {
    const stale = Object.keys(DARK_SURFACES).filter(
      (file) => !USAGES.some((u) => u.file === file && !u.surface)
    );
    expect(stale).toEqual([]);
  });

  it("the phone menu drawer (a light card) renders all three with the surface tone", () => {
    const drawer = USAGES.filter(
      (u) => u.file === `features${sep}dashboard${sep}shared${sep}sidebar.tsx`
    );
    for (const control of CONTROLS) {
      expect(drawer.filter((u) => u.control === control).length, control).toBeGreaterThan(0);
    }
    expect(drawer.filter((u) => !u.surface).map((u) => u.tag)).toEqual([]);
  });

  it("light pages keep the app header solid navy, so its cream controls stay legible", () => {
    const css = readFileSync(join(SRC, "app", "globals.css"), "utf8");
    const rule = css.match(/:root:not\(\.dark\) \.epi-floating-nav\[data-app\]\s*\{([^}]*)\}/);
    expect(rule, "globals.css rule for the app header in light mode").not.toBeNull();
    expect(rule![1]).toMatch(/background:\s*var\(--epi-navy-850\)/);
    expect(rule![1]).toMatch(/color:\s*var\(--epi-cream-50\)/);
  });
});

const CREAM = /251,\s*249,\s*228|--epi-cream/;

describe("the tones themselves", () => {
  it("LangSwitcher: cream by default, theme tokens with tone=\"surface\" (trigger and menu)", () => {
    const { unmount } = render(<LangSwitcher />);
    expect(screen.getByRole("button").getAttribute("style")).toMatch(CREAM);
    unmount();

    render(<LangSwitcher tone="surface" />);
    const trigger = screen.getByRole("button");
    expect(trigger.getAttribute("style")).not.toMatch(CREAM);
    expect(trigger.getAttribute("style")).toContain("var(--muted-foreground)");
    fireEvent.click(trigger);
    const menu = screen.getByRole("listbox");
    expect(menu.getAttribute("style")).toContain("var(--popover)");
    for (const option of screen.getAllByRole("option")) {
      expect(option.innerHTML).not.toMatch(CREAM);
    }
  });

  it("ThemeToggle: cream by default, theme tokens with tone=\"surface\"", () => {
    const { unmount } = render(<ThemeToggle />);
    expect(screen.getByRole("button").getAttribute("style") ?? "").toMatch(CREAM);
    unmount();

    render(<ThemeToggle tone="surface" />);
    const button = screen.getByRole("button", { name: "common.theme.toggle" });
    expect(button.getAttribute("style") ?? "").not.toMatch(CREAM);
    expect(button.className).toContain("text-muted-foreground");
  });

  it("FeedbackButton: cream by default, theme tokens with tone=\"surface\"", () => {
    const { unmount } = render(<FeedbackButton />);
    expect(screen.getByRole("button").getAttribute("style") ?? "").toMatch(CREAM);
    unmount();

    render(<FeedbackButton tone="surface" />);
    const button = screen.getByRole("button", { name: "feedback.buttonLabel" });
    expect(button.getAttribute("style") ?? "").not.toMatch(CREAM);
    expect(button.className).toContain("text-muted-foreground");
    // 40 px, like the theme toggle beside it.
    expect(button.className).toContain("size-10");
  });
});
