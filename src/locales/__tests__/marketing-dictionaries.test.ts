import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  FULL_DICTIONARY_MODULES,
  MARKETING_LOCALES,
  marketingGraph,
  marketingKeyPaths,
  sliceDictionary,
  type MarketingLocale,
} from "../../../scripts/marketing-dictionaries";
import { enMarketing } from "../marketing/en";
import { frMarketing } from "../marketing/fr";
import { idMarketing } from "../marketing/id";
import { thMarketing } from "../marketing/th";

/**
 * The marketing site ships generated slices of the dictionaries
 * (src/locales/marketing/*.ts, scripts/build-marketing-dictionaries.ts), not
 * the 10,000-key app dictionaries. These tests keep the slices honest: they
 * fail when a slice is stale (marketing code or copy changed since the last
 * `pnpm i18n:marketing`), and when a full dictionary creeps back into the
 * marketing site's client code.
 */

const ROOT = process.cwd();
const SLICES: Record<MarketingLocale, unknown> = {
  en: enMarketing,
  fr: frMarketing,
  id: idMarketing,
  th: thMarketing,
};

/** A dictionary with each function replaced by what it returns, so two can be compared. */
function evaluated(tree: unknown): unknown {
  if (typeof tree === "function") return (tree as (n: number) => string)(2026);
  if (!tree || typeof tree !== "object") return tree;
  return Object.fromEntries(Object.entries(tree).map(([k, v]) => [k, evaluated(v)]));
}

function countLeaves(tree: unknown): number {
  return tree && typeof tree === "object"
    ? Object.values(tree).reduce<number>((n, v) => n + countLeaves(v), 0)
    : 1;
}

describe("marketing dictionary slices", () => {
  const paths = marketingKeyPaths(ROOT);

  it.each(Object.keys(MARKETING_LOCALES) as MarketingLocale[])(
    "%s is up to date (else run `pnpm i18n:marketing`)",
    (locale) => {
      const expected = sliceDictionary(MARKETING_LOCALES[locale] as never, paths);
      expect(evaluated(SLICES[locale])).toEqual(evaluated(expected));
    }
  );

  it("holds a fraction of the full dictionary, the same keys in every language", () => {
    const counts = Object.values(SLICES).map(countLeaves);
    expect(new Set(counts).size).toBe(1);
    expect(counts[0]).toBeGreaterThan(500);
    expect(counts[0]).toBeLessThan(countLeaves(MARKETING_LOCALES.en) / 3);
  });

  it("reads a local prefixing helper's keys as relative, not as top-level namespaces", () => {
    // migration-modal.tsx: k(`pos.${option}`) is redesign.landing.migration.pos.*,
    // not the 36 KB POS namespace of the app.
    expect(paths).toContain("redesign.landing.migration");
    expect(paths).not.toContain("pos");
    expect(paths.some((p) => p.startsWith("pos."))).toBe(false);
  });

  it("keeps every full dictionary out of the client code every marketing page loads", () => {
    const { clientFiles, eagerClientFiles } = marketingGraph(ROOT);
    const leaked = FULL_DICTIONARY_MODULES.filter((file) => eagerClientFiles.has(file));
    expect(leaked).toEqual([]);
    // Sanity: the walk did reach the client side and the slices.
    expect(eagerClientFiles.has("src/components/lang/marketing-i18n-provider.tsx")).toBe(true);
    expect(eagerClientFiles.has("src/locales/marketing/fr.ts")).toBe(true);
    // The root 404 is in every page's payload (the root layout's not-found
    // boundary): its full-dictionary provider must stay behind a lazy chunk.
    expect(eagerClientFiles.has("src/features/marketing/shared/components/root-not-found.tsx")).toBe(true);
    expect(clientFiles.has("src/components/lang/app-i18n-provider.tsx")).toBe(true);
    expect(eagerClientFiles.has("src/components/lang/app-i18n-provider.tsx")).toBe(false);
  });

  it("keeps the better-auth client off the marketing pages (session hooks come from session-client)", () => {
    // ~31 KB compressed on every page of the website when the header imported
    // useSession from auth-client (Lighthouse 2026-12).
    const { clientFiles, eagerClientFiles } = marketingGraph(ROOT);
    expect(eagerClientFiles.has("src/lib/auth-client.ts")).toBe(false);
    expect(eagerClientFiles.has("src/lib/session-client.ts")).toBe(true);
    // Still reachable lazily: the header's log-out button imports it on click.
    expect(clientFiles.has("src/lib/auth-client.ts")).toBe(true);
  });
});

describe("locale registry: partial (slice) entries", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it("serves a slice but never counts it as loaded", async () => {
    const registry = await import("../registry");
    registry.seedLocale("fr", frMarketing, { partial: true });
    expect(registry.hasLocaleMessages("fr")).toBe(true);
    expect(registry.isLocaleLoaded("fr")).toBe(false);
    expect(registry.getLocaleMessages("fr")).toBe(frMarketing);
  });

  it("replaces a slice with the full dictionary on loadLocale", async () => {
    const registry = await import("../registry");
    const { fr } = await import("../fr");
    registry.seedLocale("fr", frMarketing, { partial: true });
    await registry.loadLocale("fr");
    expect(registry.isLocaleLoaded("fr")).toBe(true);
    expect(registry.getLocaleMessages("fr")).toBe(fr);
  });

  it("never lets a slice replace a full dictionary", async () => {
    const registry = await import("../registry");
    const { fr } = await import("../fr");
    registry.seedLocale("fr", fr);
    registry.seedLocale("fr", frMarketing, { partial: true });
    expect(registry.getLocaleMessages("fr")).toBe(fr);
    expect(registry.isLocaleLoaded("fr")).toBe(true);
  });
});
