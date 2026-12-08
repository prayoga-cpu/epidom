/**
 * The marketing site's dictionary slices: only the translation keys its code
 * can read, per language (src/locales/marketing/{en,fr,id,th}.ts).
 *
 * Why: the four full dictionaries are ~600 KB of source each (10,000 keys:
 * admin, POS, payroll, finance…). A French marketing page used to download the
 * whole French one AND the whole English one (the fallback), ~330 KB of
 * compressed JavaScript to parse before the page was interactive, for the
 * ~2,000 keys it can show. See STATUS.md, "Lighthouse 2026-12".
 *
 * How the keys are found, from the import graph of every file under
 * src/app/(marketing) and the root layout (server and client files alike, since
 * a server page can hand a key to a client component):
 *
 * - a string literal that is a dictionary path ("redesign.landing.hero.title")
 *   takes that key, or the whole subtree when it names a namespace;
 * - a template literal takes the subtree before its first `${`
 *   (`redesign.posTour.${key}Tab` takes all of redesign.posTour);
 * - a literal that is not a key but starts like one ("redesign.faq.q" + n)
 *   takes the deepest namespace it names, two levels deep at least;
 * - `localizeServerMessage("…")` takes that message's serverMessages entry.
 *
 * Anything else (a key computed from data the graph cannot see) is caught at
 * run time: I18nProvider logs the miss outside production and loads the full
 * dictionary. The tests in src/locales/__tests__/marketing-dictionaries.test.ts
 * fail when the committed slices are stale, and when a full dictionary is
 * among the client files every marketing page loads.
 *
 * Run `pnpm i18n:marketing` (scripts/build-marketing-dictionaries.ts) to rewrite them.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { en } from "../src/locales/en";
import { fr } from "../src/locales/fr";
import { id } from "../src/locales/id";
import { th } from "../src/locales/th";
import { serverMessageKey } from "../src/lib/i18n/server-messages";

export const MARKETING_LOCALES = { en, fr, id, th } as const;
export type MarketingLocale = keyof typeof MARKETING_LOCALES;

type Tree = { [key: string]: unknown };

/** The full dictionaries and their barrel: never part of the marketing site's client code. */
export const FULL_DICTIONARY_MODULES = [
  "src/locales/en.ts",
  "src/locales/fr.ts",
  "src/locales/id.ts",
  "src/locales/th.ts",
  "src/locales/index.ts",
] as const;

/** Dynamic imports here load on demand (a full dictionary after a slice misses), so the graph doesn't follow them. */
const ON_DEMAND_LOADERS = new Set(["src/locales/registry.ts"]);

/**
 * Client modules whose next/dynamic imports load on every page anyway: the
 * marketing provider always renders the page's own language module. Any
 * other dynamic import in a client module is a lazy chunk, fetched only when
 * that component renders (the root 404 screen).
 */
const EAGER_DYNAMIC = new Set(["src/components/lang/marketing-i18n-provider.tsx"]);

const EXTENSIONS = ["", ".ts", ".tsx", ".js", ".mjs", "/index.ts", "/index.tsx", "/index.js"];

function resolveImport(root: string, from: string, spec: string): string | null {
  let base: string;
  if (spec.startsWith("@/")) base = join(root, "src", spec.slice(2));
  else if (spec.startsWith(".")) base = resolve(dirname(join(root, from)), spec);
  else return null; // a package
  for (const ext of EXTENSIONS) {
    const candidate = base + ext;
    if (existsSync(candidate) && statSync(candidate).isFile()) return relative(root, candidate);
  }
  return null;
}

// One statement at a time ([^;]: prettier ends every statement with one), so
// an `export type …;` can never swallow the import after it.
const IMPORT_RE =
  /(?:^|[\s;}])(import|export)\s+(type\s+)?(?:[^;]*?\sfrom\s*)?["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;

function importsOf(source: string): { spec: string; dynamic: boolean }[] {
  const out: { spec: string; dynamic: boolean }[] = [];
  for (const m of source.matchAll(IMPORT_RE)) {
    if (m[4]) out.push({ spec: m[4], dynamic: true });
    else if (m[3] && !m[2]) out.push({ spec: m[3], dynamic: false });
  }
  return out;
}

const isClientModule = (source: string) => /^\s*(?:\/\/[^\n]*\n\s*|\/\*[\s\S]*?\*\/\s*)*["']use client["']/.test(source);

function walkDir(root: string, dir: string, out: string[]) {
  for (const name of readdirSync(join(root, dir))) {
    const rel = join(dir, name);
    if (statSync(join(root, rel)).isDirectory()) {
      if (name !== "__tests__") walkDir(root, rel, out);
    } else if (/\.(tsx?|jsx?)$/.test(name) && !/\.(test|spec)\./.test(name)) {
      out.push(rel);
    }
  }
}

/**
 * The marketing site's entry files: every route file under src/app/(marketing),
 * and the root layout with its not-found and error boundaries (Next puts those
 * in every page's payload, marketing pages included).
 */
export function marketingEntries(root: string): string[] {
  const out: string[] = [];
  walkDir(root, "src/app/(marketing)", out);
  out.push("src/app/layout.tsx", "src/app/not-found.tsx", "src/app/global-error.tsx");
  return out.sort();
}

/**
 * Every file the marketing site's routes reach; which of them are client code
 * (a "use client" module and everything it imports); and which client files
 * load with every page (`eagerClientFiles`: not behind a lazy next/dynamic
 * chunk). The full dictionaries are recorded when reached but never walked into.
 */
export function marketingGraph(root: string): {
  files: Set<string>;
  clientFiles: Set<string>;
  eagerClientFiles: Set<string>;
} {
  const files = new Set<string>();
  const clientFiles = new Set<string>();
  const eagerClientFiles = new Set<string>();
  const visited = new Set<string>(); // file + the (client, eager) way it was reached
  const stack: { file: string; client: boolean; eager: boolean }[] = marketingEntries(root).map(
    (file) => ({ file, client: false, eager: true })
  );
  const fullDictionaries = new Set<string>(FULL_DICTIONARY_MODULES.slice(0, 4));
  while (stack.length) {
    const { file, client: parentClient, eager } = stack.pop()!;
    const source = fullDictionaries.has(file) ? "" : readFileSync(join(root, file), "utf8");
    const client = parentClient || isClientModule(source);
    const way = `${file}|${client}|${eager}`;
    if (visited.has(way)) continue;
    visited.add(way);
    files.add(file);
    if (client) clientFiles.add(file);
    if (client && eager) eagerClientFiles.add(file);
    if (fullDictionaries.has(file)) continue;
    for (const { spec, dynamic } of importsOf(source)) {
      if (dynamic && ON_DEMAND_LOADERS.has(file)) continue;
      const target = resolveImport(root, file, spec);
      // next/dynamic splits only in a client module (in a server component the
      // chunk still lands in the page's script tags).
      const lazy = dynamic && client && !EAGER_DYNAMIC.has(file);
      if (target) stack.push({ file: target, client, eager: eager && !lazy });
    }
  }
  return { files, clientFiles, eagerClientFiles };
}

function get(tree: unknown, path: string): unknown {
  let node: unknown = tree;
  for (const segment of path.split(".")) {
    if (!node || typeof node !== "object" || Array.isArray(node)) return undefined;
    node = (node as Tree)[segment];
  }
  return node;
}

const isTree = (value: unknown): value is Tree =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);

/** The key or subtree a candidate path stands for in `dictionary`, or null. */
function resolveCandidate(dictionary: Tree, path: string, exactOnly: boolean): string | null {
  if (get(dictionary, path) !== undefined) return path;
  if (exactOnly) return null;
  const segments = path.split(".");
  for (let depth = segments.length - 1; depth >= 2; depth--) {
    const prefix = segments.slice(0, depth).join(".");
    if (isTree(get(dictionary, prefix))) return prefix;
  }
  return null;
}

/** The dictionary paths (keys and whole subtrees) the marketing site's code can read. */
export function marketingKeyPaths(root: string): string[] {
  const { files } = marketingGraph(root);
  const english = en as unknown as Tree;
  const selected = new Set<string>();
  for (const file of files) {
    // The dictionaries, the slices and the registry hold text, not code that reads keys.
    if (file.startsWith("src/locales/")) continue;
    const source = readFileSync(join(root, file), "utf8");
    // A local prefixing helper, `const k = (key: string) => t(\`redesign.landing.migration.${key}\`)`:
    // its own template already selects that whole subtree (below), and the
    // keys passed to it are relative (`k(\`pos.${option}\`)` is not the
    // top-level `pos` namespace), so arguments of a call to it are skipped.
    const helpers = [...source.matchAll(/const\s+(\w+)\s*=\s*(?:useCallback\(\s*)?\([^)]*\)\s*=>\s*t\(\s*`[A-Za-z][\w.]*\$\{/g)].map(
      (m) => m[1]
    );
    const helperArgument = helpers.length ? new RegExp(`\\b(?:${helpers.join("|")})\\(\\s*$`) : null;
    const isHelperArgument = (index: number) =>
      helperArgument !== null && helperArgument.test(source.slice(Math.max(0, index - 40), index));
    // Plain literals: "a.b.c", 'a.b.c', `a.b.c` (no interpolation).
    for (const m of source.matchAll(/(["'`])([A-Za-z][\w-]*(?:\.[\w-]+)+)\1/g)) {
      if (isHelperArgument(m.index)) continue;
      const hit = resolveCandidate(english, m[2], false);
      if (hit) selected.add(hit);
    }
    // Template literals with an interpolation: the part before the first `${`.
    for (const m of source.matchAll(/`([A-Za-z][\w-]*(?:\.[\w-]*)*)\$\{/g)) {
      if (isHelperArgument(m.index)) continue;
      const prefix = m[1].replace(/\.$/, "");
      const exact = isTree(get(english, prefix)) ? prefix : null;
      const hit = exact ?? resolveCandidate(english, prefix, false);
      if (hit) selected.add(hit);
    }
    // Server messages translated in the browser.
    for (const m of source.matchAll(/localizeServerMessage\(\s*(["'`])((?:(?!\1)[^\\]|\\.)*)\1/g)) {
      const hit = resolveCandidate(english, `serverMessages.${serverMessageKey(m[2])}`, true);
      if (hit) selected.add(hit);
    }
  }
  // A path inside a selected subtree adds nothing.
  const sorted = [...selected].sort();
  return sorted.filter((path) => !sorted.some((other) => path !== other && path.startsWith(`${other}.`)));
}

/** `dictionary` cut down to `paths`, in the dictionary's own key order. */
export function sliceDictionary(dictionary: Tree, paths: readonly string[]): Tree {
  const selected = new Set(paths);
  const ancestors = new Set<string>();
  for (const path of paths) {
    const segments = path.split(".");
    for (let i = 1; i < segments.length; i++) ancestors.add(segments.slice(0, i).join("."));
  }
  const pick = (node: Tree, prefix: string): Tree => {
    const out: Tree = {};
    for (const [key, value] of Object.entries(node)) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (selected.has(path)) out[key] = value;
      else if (ancestors.has(path) && isTree(value)) out[key] = pick(value, path);
    }
    return out;
  };
  return pick(dictionary, "");
}

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;

function serialize(value: unknown, indent: string): string {
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (typeof value === "function") {
    // Dictionary functions take a number (footer.rights(year)); the compiled
    // source has lost the annotation, so it is put back, and the compiler's
    // \xE9 / \u0E2A escapes go back to the letters they stand for.
    return value
      .toString()
      .replace(/^\(?\s*([A-Za-z_$][\w$]*)\s*\)?\s*=>/, "($1: number) => ")
      .replace(/\\(?:x([0-9A-Fa-f]{2})|u([0-9A-Fa-f]{4}))/g, (escape, x: string, u: string) => {
        const code = parseInt(x ?? u, 16);
        return code >= 0xa0 ? String.fromCharCode(code) : escape;
      });
  }
  if (isTree(value)) {
    const inner = `${indent}  `;
    const entries = Object.entries(value).map(
      ([key, v]) => `${inner}${IDENTIFIER.test(key) ? key : JSON.stringify(key)}: ${serialize(v, inner)},`
    );
    return entries.length ? `{\n${entries.join("\n")}\n${indent}}` : "{}";
  }
  throw new Error(`Unexpected dictionary value: ${String(value)}`);
}

function countLeaves(tree: unknown): number {
  return isTree(tree) ? Object.values(tree).reduce<number>((n, v) => n + countLeaves(v), 0) : 1;
}

export const sliceFile = (locale: MarketingLocale) => `src/locales/marketing/${locale}.ts`;
export const sliceExportName = (locale: MarketingLocale) => `${locale}Marketing`;

/** The slice files' contents, by path. Pure: the CLI writes them, the test compares them. */
export function buildMarketingDictionaries(root: string): Map<string, string> {
  const paths = marketingKeyPaths(root);
  const out = new Map<string, string>();
  for (const locale of Object.keys(MARKETING_LOCALES) as MarketingLocale[]) {
    const full = MARKETING_LOCALES[locale] as unknown as Tree;
    const slice = sliceDictionary(full, paths);
    out.set(
      sliceFile(locale),
      [
        `// GENERATED by scripts/build-marketing-dictionaries.ts from src/locales/${locale}.ts: do not edit.`,
        `// The ${countLeaves(slice)} of ${countLeaves(full)} keys the marketing site's code can read.`,
        "// Rerun `pnpm i18n:marketing` after changing marketing code or copy: the test",
        "// src/locales/__tests__/marketing-dictionaries.test.ts fails while this file is stale.",
        `export const ${sliceExportName(locale)} = ${serialize(slice, "")};`,
        "",
      ].join("\n")
    );
  }
  return out;
}
