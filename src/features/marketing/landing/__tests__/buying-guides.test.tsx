import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import { LANDING_PAGES } from "../content";
import { relatedLandingLinks } from "../registry";

const guides = LANDING_PAGES.filter((page) => ["best-pos", "pos-price"].includes(page.group));

describe("buying guides", () => {
  it("exist in four languages and carry a full table", () => {
    expect(guides).toHaveLength(8);
    for (const { slug, blocks } of guides) {
      const table = blocks.find((block) => block.type === "table");
      if (table?.type !== "table") throw new Error(`${slug} has no table`);
      expect(table.rows.length, slug).toBeGreaterThanOrEqual(4);
      for (const row of table.rows) expect(row, slug).toHaveLength(table.head.length);
    }
  });

  it("say that Epidom is ours, and date what they read", () => {
    const ours = {
      fr: /notre produit|éditons Epidom/,
      en: /our product|We make Epidom/,
      id: /produk kami/,
      th: /ของเราเอง|ผู้พัฒนา Epidom/,
    };
    for (const { slug, locale, blocks } of guides) {
      const text = JSON.stringify(blocks);
      expect(text, slug).toMatch(ours[locale as keyof typeof ours]);
      expect(text, slug).toMatch(/2026|2569/);
    }
  });

  it("tell French readers to ask every vendor for the fiscal document", () => {
    for (const { locale, slug, blocks } of guides)
      if (locale === "fr") expect(JSON.stringify(blocks), slug).toMatch(/attestation/);
  });

  it("link to comparison pages that exist", () => {
    for (const { slug, blocks } of guides)
      for (const block of blocks)
        if (block.type === "links")
          for (const { path } of block.items)
            expect(
              existsSync(resolve(process.cwd(), `src/app/(marketing)/m/[locale]${path}/page.tsx`)),
              `${slug} → ${path}`
            ).toBe(true);
  });

  it("are linked from every other landing page of their language", () => {
    for (const page of LANDING_PAGES) {
      if (page.group === "best-pos" || page.group === "pos-price") continue;
      const links = relatedLandingLinks(page.group, page.locale).map((link) => link.slug);
      for (const guide of guides.filter((g) => g.locale === page.locale))
        expect(links, page.slug).toContain(guide.slug);
    }
  });
});
