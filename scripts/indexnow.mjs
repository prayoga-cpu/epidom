#!/usr/bin/env node
// IndexNow submitter — pings IndexNow (Bing, Yandex, and others; Bing feeds
// Copilot) so new/updated pages get re-crawled in minutes instead of
// weeks. Reads the live sitemap and submits the pages that changed recently,
// or just the URLs you pass. IndexNow asks for changed URLs only, not the whole
// site on every deploy (https://www.indexnow.org/faq).
//
// Usage:
//   pnpm indexnow                    # pages whose sitemap <lastmod> is in the last 2 days
//   pnpm indexnow --days 7        # same, wider window
//   pnpm indexnow --all           # every URL in the sitemap (first launch, big migrations)
//   pnpm indexnow https://www.epidom.fr/en  https://www.epidom.fr/en/pricing
//
// Landing and comparison pages carry no <lastmod> (see src/app/sitemap.ts), so
// after adding or changing one, pass its URL by hand.
//
// Requires the key file to be live at:
//   https://www.epidom.fr/a5096769a27869c777c83b1b2f7e68eb.txt
// (committed at public/a5096769a27869c777c83b1b2f7e68eb.txt — deploy first.)

const HOST = "www.epidom.fr";
const SITE_URL = `https://${HOST}`;
const KEY = "a5096769a27869c777c83b1b2f7e68eb";
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

// Each <url> block of a child sitemap as { loc, lastmod } (lastmod may be "").
const entries = (xml) =>
  [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: (m[1].match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "").trim(),
    lastmod: (m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? "").trim(),
  }));

async function fetchText(url) {
  const res = await fetch(url, { headers: { "User-Agent": "epidom-indexnow/1.0" } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.text();
}

// Walk the sitemap index → child sitemaps → page entries.
async function collectFromSitemap() {
  const index = await fetchText(`${SITE_URL}/sitemap.xml`);
  const children = locs(index);
  const isIndex = children.some((u) => /\/sitemap\/\d+\.xml$/.test(u) || u.endsWith("sitemap.xml"));
  if (!isIndex) return entries(index);
  const pages = [];
  for (const child of children) {
    try {
      pages.push(...entries(await fetchText(child)));
    } catch (e) {
      console.warn(`  ! skipped ${child}: ${e.message}`);
    }
  }
  return pages.filter((p) => p.loc);
}

// Keep the entries whose <lastmod> date is within the last `days` days (UTC).
export function changedSince(pages, days, now = new Date()) {
  const cutoff = new Date(now.getTime() - days * 86_400_000).toISOString().slice(0, 10);
  return pages.filter((p) => p.lastmod && p.lastmod.slice(0, 10) >= cutoff);
}

async function main() {
  const args = process.argv.slice(2);
  const argUrls = args.filter((a) => a.startsWith("http"));
  const all = args.includes("--all");
  const daysArg = Number(args[args.indexOf("--days") + 1]);
  const days = args.includes("--days") && daysArg > 0 ? daysArg : 2;

  let urlList = argUrls;
  if (!urlList.length) {
    const pages = await collectFromSitemap();
    if (!pages.length) {
      console.error("✗ The sitemap returned no URLs.");
      process.exit(1);
    }
    const picked = all ? pages : changedSince(pages, days);
    urlList = [...new Set(picked.map((p) => p.loc))];
    if (!urlList.length) {
      console.log(`No page changed in the last ${days} day(s) (${pages.length} in the sitemap). Nothing to submit.`);
      return;
    }
  }

  console.log(`Submitting ${urlList.length} URL(s) to IndexNow…`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });

  // IndexNow returns 200 (accepted) or 202 (accepted, pending). 422 = key/URL
  // mismatch (key file not live yet?). 403 = key not found.
  const body = await res.text();
  if (res.ok || res.status === 202) {
    console.log(`✓ IndexNow accepted (HTTP ${res.status}). ${urlList.length} URL(s) queued.`);
  } else {
    console.error(`✗ IndexNow rejected (HTTP ${res.status}): ${body.slice(0, 300)}`);
    console.error(`  Confirm the key file is live: ${KEY_LOCATION}`);
    process.exit(1);
  }
}

// Run only when called as a script, so tests can import changedSince.
if (import.meta.url === `file://${process.argv[1]}`) main().catch((err) => {
  console.error(`\n✗ ${err.message}\n`);
  process.exit(1);
});
