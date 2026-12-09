/**
 * Launch-day checks for the tools.hypd.ai -> theaimarketingindex.com move.
 *
 *   npx tsx script/check-migration.ts site       # new domain: every sitemap URL 200, self canonical, no noindex, no old host
 *   npx tsx script/check-migration.ts redirects  # old host: one permanent hop to the same path on the new domain, then 200
 *
 * Env: NEW_ORIGIN (default https://theaimarketingindex.com), OLD_HOST (default tools.hypd.ai),
 *      FETCH_ORIGIN for `site` before DNS is live (e.g. https://theaimarketingindex.vercel.app).
 * Prints one line per failure and a summary; exits 1 if anything failed.
 */
import { readFileSync } from "fs";

const NEW = (process.env.NEW_ORIGIN || "https://theaimarketingindex.com").replace(/\/$/, "");
const OLD = process.env.OLD_HOST || "tools.hypd.ai";
const FETCH = (process.env.FETCH_ORIGIN || NEW).replace(/\/$/, "");
const get = (url: string) => fetch(url.replace(NEW, FETCH), { redirect: "manual" });
const failures: string[] = [];
const fail = (msg: string) => failures.push(msg);

async function checkSite() {
  const sitemap = await (await get(`${NEW}/sitemap.xml`)).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urls.length < 157) fail(`sitemap lists ${urls.length} URLs, expected at least 157`);
  for (const url of urls) {
    if (!url.startsWith(`${NEW}/`)) fail(`sitemap URL on another host: ${url}`);
    const res = await get(url);
    const body = await res.text();
    if (res.status !== 200) fail(`${url} answered ${res.status}`);
    if (/noindex/i.test(res.headers.get("x-robots-tag") || "")) fail(`${url} sends X-Robots-Tag noindex`);
    if (/<meta name="robots" content="[^"]*noindex/i.test(body)) fail(`${url} has meta noindex`);
    const canonical = body.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== url && canonical !== url.replace(/\/$/, "")) fail(`${url} canonical is ${canonical}`);
    if (body.includes(OLD)) fail(`${url} mentions ${OLD}`);
  }
  for (const file of ["/robots.txt", "/llms.txt"]) {
    const body = await (await get(`${NEW}${file}`)).text();
    if (body.includes(OLD)) fail(`${file} mentions ${OLD}`);
    if (file === "/robots.txt" && !body.includes(`Sitemap: ${NEW}/sitemap.xml`)) fail("robots.txt has no Sitemap line for the new host");
  }
  return urls.length;
}

async function checkOne(oldUrl: string, expected: string) {
  const res = await fetch(oldUrl, { redirect: "manual" });
  const location = res.headers.get("location");
  if (res.status !== 301 && res.status !== 308) return fail(`${oldUrl} answered ${res.status}, not 301/308`);
  if (location !== expected) return fail(`${oldUrl} -> ${location}, expected ${expected}`);
  const landed = await fetch(location, { redirect: "manual" });
  if (landed.status !== 200) fail(`${oldUrl} -> ${location} answered ${landed.status} (not one hop to a 200)`);
}

async function checkRedirects() {
  const paths = readFileSync("script/redirect-test-urls.txt", "utf-8").split("\n").map((l) => l.trim()).filter(Boolean);
  for (const p of paths) await checkOne(`https://${OLD}${p}`, `${NEW}${p}`);
  // http, a query string and a trailing slash must also land in one hop.
  await checkOne(`http://${OLD}/category/plan?ref=test`, `${NEW}/category/plan?ref=test`);
  await checkOne(`https://${OLD}/tools/poolday-ai/`, `${NEW}/tools/poolday-ai`);
  return paths.length + 2;
}

const mode = process.argv[2];
const run = mode === "site" ? checkSite : mode === "redirects" ? checkRedirects : null;
if (!run) {
  console.error("usage: tsx script/check-migration.ts site|redirects");
  process.exit(2);
}
run().then((n) => {
  failures.forEach((f) => console.log(`FAIL ${f}`));
  console.log(`${mode}: ${n} URLs checked, ${failures.length} failures`);
  process.exit(failures.length ? 1 : 0);
});
