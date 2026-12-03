import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The owner's phone standard (2026-12-03, Instagram proportions): below `sm`
 * (640 px) a page title is 20 px, so a heading carrying a bare `text-2xl` /
 * `text-3xl` / `text-4xl` would be 24-36 px on a phone. The size must be
 * prefixed (`sm:text-2xl`) and the phone size unprefixed (`text-xl`).
 *
 * Not covered, on purpose: the POS (the iPad cashier surface) and the marketing
 * site, which have their own scales.
 */
const SRC = join(process.cwd(), "src");
const SKIP = [
  `features${sep}pos${sep}`,
  `features${sep}marketing${sep}`,
  `app${sep}(marketing)`,
  `__tests__`,
  `.test.`,
];

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (full.endsWith(".tsx")) out.push(full);
  }
  return out;
}

const HEADING = /<(h1|h2)\b[^>]*?className="([^"]*)"/g;

describe("phone density — page titles", () => {
  it("no h1/h2 has an unprefixed text-2xl, text-3xl or text-4xl", () => {
    const offenders: string[] = [];
    for (const file of walk(SRC)) {
      const rel = relative(SRC, file);
      if (SKIP.some((s) => rel.includes(s))) continue;
      const text = readFileSync(file, "utf8");
      for (const match of text.matchAll(HEADING)) {
        const bare = match[2].split(/\s+/).filter((t) => /^text-(2xl|3xl|4xl)$/.test(t));
        if (bare.length) offenders.push(`${rel}: <${match[1]}> ${bare.join(" ")}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
