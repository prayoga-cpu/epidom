/**
 * Writes src/locales/marketing/{en,fr,id,th}.ts: the translation keys the
 * marketing site's code can read, per language. See marketing-dictionaries.ts.
 *
 *   pnpm i18n:marketing            write the four files and print their size
 *   pnpm i18n:marketing --check    exit 1 when a committed file is stale, write nothing
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { buildMarketingDictionaries, marketingKeyPaths } from "./marketing-dictionaries";

const root = process.cwd();
const check = process.argv.includes("--check");
const files = buildMarketingDictionaries(root);
let stale = 0;

for (const [file, content] of files) {
  const target = join(root, file);
  const current = existsSync(target) ? readFileSync(target, "utf8") : null;
  if (current === content) {
    console.log(`  up to date  ${file}`);
    continue;
  }
  stale++;
  if (check) {
    console.log(`  STALE       ${file}`);
  } else {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
    console.log(`  written     ${file}  (${Math.round(Buffer.byteLength(content) / 1024)} KB)`);
  }
}

console.log(`${marketingKeyPaths(root).length} key paths (keys and subtrees) selected.`);
if (check && stale) {
  console.error(`${stale} marketing dictionar${stale === 1 ? "y is" : "ies are"} stale: run \`pnpm i18n:marketing\`.`);
  process.exit(1);
}
