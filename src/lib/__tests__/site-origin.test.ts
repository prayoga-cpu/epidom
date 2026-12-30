import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { SITE_ORIGIN } from "@/lib/seo";

/**
 * https://epidom.fr answers every path with a 308 to https://www.epidom.fr.
 * Until 3.57.1 the canonicals, hreflang, sitemap and JSON-LD still named the
 * apex, so search engines were told that each page's real address was a redirect.
 */
const ROOT = process.cwd();
const APEX = /https:\/\/epidom\.fr(?!\/@their-shop-name)/;

function sources(dir: string): string[] {
  return readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const path = `${dir}/${e.name}`;
    if (e.isDirectory()) return e.name === "__tests__" ? [] : sources(path);
    return /\.tsx?$/.test(e.name) ? [path] : [];
  });
}

describe("public pages name the www host", () => {
  it("uses www as the site origin", () => {
    expect(SITE_ORIGIN).toBe("https://www.epidom.fr");
  });

  it("no public SEO source names the apex, which only redirects", () => {
    const files = [
      "src/lib/seo.ts",
      "src/app/sitemap.ts",
      "src/app/robots.ts",
      "public/llms.txt",
      "public/llms-full.txt",
      ...readdirSync(join(ROOT, "public/sales-pages"))
        .filter((f) => f.endsWith(".html"))
        .map((f) => `public/sales-pages/${f}`),
      ...sources("src/components/seo"),
      ...sources("src/app/(marketing)"),
      ...sources("src/app/(public)"),
      ...sources("src/features/marketing"),
    ];
    expect(files.length).toBeGreaterThan(20);
    expect(files.filter((f) => APEX.test(readFileSync(join(ROOT, f), "utf8")))).toEqual([]);
  });
});
