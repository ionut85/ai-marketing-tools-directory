/**
 * Tool submission verifier & featured-backlink re-checker for The AI Marketing Index.
 *
 * Modes:
 *   1. Single URL verification:
 *      npx tsx script/process-submissions.ts --check-url <backlinkUrl> [--site-url <websiteUrl>]
 *
 *   2. Process exported D1 "new" submissions (JSON array of rows):
 *      npx tsx script/process-submissions.ts --check-submissions <path-to-json>
 *      Outputs verification report + recommended status (auto_approved | pending_review)
 *      and ready-to-run D1 UPDATE SQL statements.
 *
 *   3. Re-check all featured tools in client/src/data/tools.json:
 *      npx tsx script/process-submissions.ts --recheck-featured [--apply]
 *      With --apply, removes featured/featuredSince/backlinkUrl from tools whose backlink
 *      is no longer live/followed (keeps the listing).
 */
import { readFile, writeFile } from "fs/promises";
import path from "path";

const TARGET_HOSTS = new Set(["theaimarketingindex.com", "www.theaimarketingindex.com"]);
const USER_AGENT = "Mozilla/5.0 (compatible; TheAIMarketingIndexBot/1.0; +https://theaimarketingindex.com/)";
const TIMEOUT_MS = 15_000;

export interface MatchedLink {
  href: string;
  rel: string;
  text: string;
  followed: boolean;
}

export interface BacklinkCheckResult {
  verified: boolean;
  reason: string;
  backlinkUrl: string;
  finalUrl?: string;
  httpStatus?: number;
  robotsBlocked?: boolean;
  matchedLinks: MatchedLink[];
  checkedAt: string;
}

export interface WebsiteCheckResult {
  live: boolean;
  websiteUrl: string;
  finalUrl?: string;
  httpStatus?: number;
  title?: string;
  metaDescription?: string;
  error?: string;
  checkedAt: string;
}

interface SubmissionRow {
  id: string;
  tool_name: string;
  website_url: string;
  category: string;
  subcategory: string | null;
  short_description: string;
  pricing: string;
  price_from: string | null;
  contact_name: string;
  contact_email: string;
  backlink_url: string | null;
  status: string;
  created_at: string;
}

function parseAttributes(tag: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([a-zA-Z0-9_-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+))/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(tag)) !== null) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
  }
  return attrs;
}

function hasDisallowedRobotsDirective(value: string): boolean {
  const tokens = value
    .toLowerCase()
    .split(/[,\s;]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  return tokens.includes("noindex") || tokens.includes("nofollow") || tokens.includes("none");
}

function checkMetaRobots(html: string): { blocked: boolean; directive?: string } {
  const metaRe = /<meta\b[^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = metaRe.exec(html)) !== null) {
    const attrs = parseAttributes(m[0]);
    const name = (attrs.name || "").toLowerCase();
    if ((name === "robots" || name === "googlebot") && attrs.content) {
      if (hasDisallowedRobotsDirective(attrs.content)) {
        return { blocked: true, directive: `meta[${name}]=${attrs.content}` };
      }
    }
  }
  return { blocked: false };
}

function extractTitleAndDescription(html: string): { title?: string; metaDescription?: string } {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim().slice(0, 200) : undefined;
  let metaDescription: string | undefined;
  const metaRe = /<meta\b[^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = metaRe.exec(html)) !== null) {
    const attrs = parseAttributes(m[0]);
    if ((attrs.name || "").toLowerCase() === "description" && attrs.content) {
      metaDescription = attrs.content.replace(/\s+/g, " ").trim().slice(0, 300);
      break;
    }
  }
  return { title, metaDescription };
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export async function verifyBacklink(backlinkUrl: string): Promise<BacklinkCheckResult> {
  const checkedAt = new Date().toISOString();
  let res: Response;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      res = await fetch(backlinkUrl, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        },
      });
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    return {
      verified: false,
      reason: `Fetch failed: ${err instanceof Error ? err.message : String(err)}`,
      backlinkUrl,
      matchedLinks: [],
      checkedAt,
    };
  }

  const finalUrl = res.url;
  const httpStatus = res.status;

  if (httpStatus !== 200) {
    return {
      verified: false,
      reason: `HTTP status ${httpStatus} (expected 200)`,
      backlinkUrl,
      finalUrl,
      httpStatus,
      matchedLinks: [],
      checkedAt,
    };
  }

  const xRobots = res.headers.get("x-robots-tag") || "";
  if (xRobots && hasDisallowedRobotsDirective(xRobots)) {
    return {
      verified: false,
      reason: `Blocked by X-Robots-Tag: ${xRobots}`,
      backlinkUrl,
      finalUrl,
      httpStatus,
      robotsBlocked: true,
      matchedLinks: [],
      checkedAt,
    };
  }

  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  if (!contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
    return {
      verified: false,
      reason: `Non-HTML content-type: ${contentType || "unknown"}`,
      backlinkUrl,
      finalUrl,
      httpStatus,
      matchedLinks: [],
      checkedAt,
    };
  }

  const html = await res.text();
  const metaRobots = checkMetaRobots(html);
  if (metaRobots.blocked) {
    return {
      verified: false,
      reason: `Blocked by robots meta: ${metaRobots.directive}`,
      backlinkUrl,
      finalUrl,
      httpStatus,
      robotsBlocked: true,
      matchedLinks: [],
      checkedAt,
    };
  }

  const matchedLinks: MatchedLink[] = [];
  const anchorRe = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let m: RegExpExecArray | null;
  while ((m = anchorRe.exec(html)) !== null) {
    const attrs = parseAttributes(m[1]);
    if (!attrs.href) continue;
    let resolved: URL;
    try {
      resolved = new URL(attrs.href, finalUrl);
    } catch {
      continue;
    }
    if (!TARGET_HOSTS.has(resolved.hostname.toLowerCase())) continue;

    const relTokens = (attrs.rel || "")
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    const blockedRel = relTokens.some((r) => r === "nofollow" || r === "sponsored" || r === "ugc");
    const innerText = stripTags(m[2]);
    const altMatch = m[2].match(/alt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const text = innerText || altMatch?.[1] || altMatch?.[2] || "(badge/link)";

    matchedLinks.push({
      href: resolved.toString(),
      rel: attrs.rel || "",
      text: text.slice(0, 120),
      followed: !blockedRel,
    });
  }

  const hasFollowed = matchedLinks.some((l) => l.followed);
  if (hasFollowed) {
    return {
      verified: true,
      reason: "Verified live followed link to theaimarketingindex.com",
      backlinkUrl,
      finalUrl,
      httpStatus,
      robotsBlocked: false,
      matchedLinks,
      checkedAt,
    };
  }

  if (matchedLinks.length > 0) {
    return {
      verified: false,
      reason: `Found link(s) to theaimarketingindex.com but marked rel="${matchedLinks.map((l) => l.rel).join(", ")}"`,
      backlinkUrl,
      finalUrl,
      httpStatus,
      robotsBlocked: false,
      matchedLinks,
      checkedAt,
    };
  }

  return {
    verified: false,
    reason: "No link to theaimarketingindex.com found in page HTML",
    backlinkUrl,
    finalUrl,
    httpStatus,
    robotsBlocked: false,
    matchedLinks: [],
    checkedAt,
  };
}

export async function verifyWebsite(websiteUrl: string): Promise<WebsiteCheckResult> {
  const checkedAt = new Date().toISOString();
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let res: Response;
    try {
      res = await fetch(websiteUrl, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: { "User-Agent": USER_AGENT, Accept: "text/html,*/*;q=0.8" },
      });
    } finally {
      clearTimeout(timer);
    }
    const html = await res.text();
    const { title, metaDescription } = extractTitleAndDescription(html.slice(0, 100_000));
    return {
      live: res.status >= 200 && res.status < 400,
      websiteUrl,
      finalUrl: res.url,
      httpStatus: res.status,
      title,
      metaDescription,
      checkedAt,
    };
  } catch (err) {
    return {
      live: false,
      websiteUrl,
      error: err instanceof Error ? err.message : String(err),
      checkedAt,
    };
  }
}

function sqlQuote(v: string): string {
  return `'${v.replace(/'/g, "''")}'`;
}

async function run() {
  const args = process.argv.slice(2);
  const checkUrlIdx = args.indexOf("--check-url");
  const siteUrlIdx = args.indexOf("--site-url");
  const checkSubsIdx = args.indexOf("--check-submissions");
  const recheckFeatured = args.includes("--recheck-featured");
  const apply = args.includes("--apply");

  if (checkUrlIdx !== -1) {
    const backlinkUrl = args[checkUrlIdx + 1];
    if (!backlinkUrl) {
      console.error("Missing URL after --check-url");
      process.exit(1);
    }
    const backlink = await verifyBacklink(backlinkUrl);
    const website = siteUrlIdx !== -1 && args[siteUrlIdx + 1] ? await verifyWebsite(args[siteUrlIdx + 1]) : undefined;
    console.log(JSON.stringify({ backlink, website }, null, 2));
    process.exit(backlink.verified ? 0 : 2);
  }

  if (checkSubsIdx !== -1) {
    const jsonPath = args[checkSubsIdx + 1];
    if (!jsonPath) {
      console.error("Missing JSON file path after --check-submissions");
      process.exit(1);
    }
    const raw = JSON.parse(await readFile(jsonPath, "utf-8"));
    const rows: SubmissionRow[] = Array.isArray(raw) ? raw : raw.results || raw[0]?.results || [];
    const results = [];
    const sqlStatements: string[] = [];

    for (const row of rows) {
      const website = await verifyWebsite(row.website_url);
      const backlink = row.backlink_url ? await verifyBacklink(row.backlink_url) : null;
      const verified = Boolean(backlink?.verified && website.live);
      const recommendedStatus = verified ? "auto_approved" : "pending_review";
      const summary = backlink
        ? `${backlink.reason} | site: ${website.live ? `HTTP ${website.httpStatus}` : website.error || website.httpStatus}`
        : `No backlink provided | site: ${website.live ? `HTTP ${website.httpStatus}` : website.error || website.httpStatus}`;
      const now = new Date().toISOString();

      sqlStatements.push(
        `UPDATE submissions SET status = ${sqlQuote(recommendedStatus)}, backlink_verified = ${backlink?.verified ? 1 : 0}, backlink_check_result = ${sqlQuote(summary)}, backlink_checked_at = ${sqlQuote(now)}, updated_at = ${sqlQuote(now)} WHERE id = ${sqlQuote(row.id)};`,
      );

      results.push({
        id: row.id,
        toolName: row.tool_name,
        websiteUrl: row.website_url,
        category: row.category,
        subcategory: row.subcategory,
        recommendedStatus,
        note: verified
          ? "Backlink verified & site live — agent should still confirm it is genuinely an AI marketing tool before publishing."
          : "Queue for manual editorial review.",
        website,
        backlink,
      });
    }

    console.log(JSON.stringify({ checked: results.length, results, sqlStatements }, null, 2));
    return;
  }

  if (recheckFeatured) {
    const toolsPath = path.resolve(process.cwd(), "client/src/data/tools.json");
    const tools = JSON.parse(await readFile(toolsPath, "utf-8"));
    const featured = tools.filter((t: any) => t.featured === true);
    const report = [];
    let dropped = 0;

    for (const tool of featured) {
      if (!tool.backlinkUrl) {
        report.push({ slug: tool.slug, name: tool.name, status: "flagged", reason: "featured=true but backlinkUrl is missing" });
        continue;
      }
      const res = await verifyBacklink(tool.backlinkUrl);
      if (res.verified) {
        report.push({ slug: tool.slug, name: tool.name, status: "ok", backlinkUrl: tool.backlinkUrl });
      } else {
        report.push({ slug: tool.slug, name: tool.name, status: "dropped_candidate", backlinkUrl: tool.backlinkUrl, reason: res.reason });
        if (apply) {
          delete tool.featured;
          delete tool.featuredSince;
          delete tool.backlinkUrl;
          dropped++;
        }
      }
    }

    if (apply && dropped > 0) {
      await writeFile(toolsPath, JSON.stringify(tools, null, 2) + "\n");
    }

    console.log(JSON.stringify({ featuredCount: featured.length, dropped, applied: apply, report }, null, 2));
    return;
  }

  console.error(
    "Usage:\n" +
      "  npx tsx script/process-submissions.ts --check-url <backlinkUrl> [--site-url <websiteUrl>]\n" +
      "  npx tsx script/process-submissions.ts --check-submissions <rows.json>\n" +
      "  npx tsx script/process-submissions.ts --recheck-featured [--apply]",
  );
  process.exit(1);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
