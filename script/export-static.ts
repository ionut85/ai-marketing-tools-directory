/**
 * Static export for hosts without a Node server (Vercel).
 *
 * Runs the production server (dist/index.cjs, built by `npm run build`), asks it
 * for every URL in its own sitemap plus robots.txt, llms.txt and a 404, and
 * writes the responses into dist/site next to the client assets. The pages are
 * exactly what the Express server returns, with SITE_URL as the base URL.
 *
 * Usage: npm run build && tsx script/export-static.ts
 * Env:   SITE_URL (default https://theaimarketingindex.com)
 */
import { spawn } from "child_process";
import { readFileSync } from "fs";
import { cp, mkdir, rm, writeFile } from "fs/promises";
import path from "path";

const SITE_URL = new URL(process.env.SITE_URL || "https://theaimarketingindex.com");
const PORT = 5055;
const OUT = "dist/site";
const headers = { "x-forwarded-proto": SITE_URL.protocol.replace(":", ""), "x-forwarded-host": SITE_URL.host };

async function get(p: string) {
  const res = await fetch(`http://127.0.0.1:${PORT}${p}`, { headers });
  return { status: res.status, body: await res.text() };
}

async function waitForServer() {
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(`http://127.0.0.1:${PORT}/health`)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error("server did not start");
}

function fileFor(p: string) {
  if (p === "/") return "index.html";
  return /\.[a-z]+$/.test(p) ? p.slice(1) : `${p.slice(1)}.html`;
}

async function main() {
  const server = spawn("node", ["dist/index.cjs"], { env: { ...process.env, PORT: String(PORT) }, stdio: "inherit" });
  try {
    await waitForServer();
    await rm(OUT, { recursive: true, force: true });
    await cp("dist/public", OUT, { recursive: true });

    const sitemap = await get("/sitemap.xml");
    const pages = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    const files: [string, string][] = [["sitemap.xml", sitemap.body]];
    // The RSS feed isn't a sitemap URL, so export it explicitly.
    const rss = await get("/blog/rss.xml");
    if (rss.status !== 200) throw new Error(`/blog/rss.xml answered ${rss.status}`);
    files.push(["blog/rss.xml", rss.body]);
    // Tool pages kept out of the sitemap (noindex until profiled) are still exported.
    const toolPages = (JSON.parse(readFileSync("client/src/data/tools.json", "utf-8")) as { slug: string }[]).map(
      (t) => `/tools/${t.slug}`,
    );
    const extraTools = toolPages.filter((p) => !pages.includes(p));
    for (const p of ["/robots.txt", "/llms.txt", ...pages, ...extraTools]) {
      const { status, body } = await get(p);
      if (status !== 200) throw new Error(`${p} answered ${status}`);
      files.push([fileFor(p), body]);
    }
    const missing = await get("/this-page-does-not-exist");
    if (missing.status !== 404) throw new Error(`404 page answered ${missing.status}`);
    files.push(["404.html", missing.body]);

    for (const [file, body] of files) {
      await mkdir(path.dirname(path.join(OUT, file)), { recursive: true });
      await writeFile(path.join(OUT, file), body);
    }
    // Self-check: canonicals must point at SITE_URL, not the build host.
    const home = files.find(([f]) => f === "index.html")![1];
    if (!home.includes(`href="${SITE_URL.origin}/"`)) throw new Error("home canonical does not use SITE_URL");
    console.log(`exported ${files.length} files for ${SITE_URL.origin} to ${OUT}`);
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
