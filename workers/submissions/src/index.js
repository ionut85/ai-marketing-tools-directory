const ALLOWED_ORIGIN_RE = /^https:\/\/(?:(?:www\.)?theaimarketingindex\.com|(?:theaimarketingindex|ai-marketing-tools-directory)[a-z0-9-]*\.vercel\.app)$/i;
const VALID_CATEGORIES = new Set(["plan", "create", "activate", "measure", "general"]);
const VALID_PRICING = new Set(["free", "freemium", "subscription", "usage-based", "enterprise", "performance", "unknown"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function corsHeaders(origin) {
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
  if (origin && ALLOWED_ORIGIN_RE.test(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function json(data, status = 200, origin = null) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(origin),
    },
  });
}

function normalizeUrl(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return null;
  let u;
  try {
    u = new URL(trimmed);
  } catch {
    return null;
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") return null;
  if (!u.hostname || !u.hostname.includes(".")) return null;
  return u.toString();
}

function canonicalWebsite(rawUrl) {
  const u = new URL(rawUrl);
  const host = u.hostname.toLowerCase().replace(/^www\./, "");
  const pathname = u.pathname.replace(/\/+$/, "") || "/";
  return `${host}${pathname}`;
}

async function hashIp(ip) {
  const data = new TextEncoder().encode("ami-submissions-v1:" + (ip || "unknown"));
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method === "GET" && (url.pathname === "/health" || url.pathname === "/")) {
      return json({ ok: true, service: "ami-submissions" }, 200, origin);
    }

    if (request.method !== "POST" || (url.pathname !== "/submit" && url.pathname !== "/")) {
      return json({ ok: false, error: "Not found" }, 404, origin);
    }

    if (origin && !ALLOWED_ORIGIN_RE.test(origin)) {
      return json({ ok: false, error: "Origin not allowed" }, 403, origin);
    }

    const contentType = request.headers.get("Content-Type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return json({ ok: false, error: "Content-Type must be application/json" }, 415, origin);
    }

    let rawBody;
    try {
      rawBody = await request.text();
    } catch {
      return json({ ok: false, error: "Could not read request body" }, 400, origin);
    }
    if (rawBody.length > 16384) {
      return json({ ok: false, error: "Payload too large" }, 413, origin);
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return json({ ok: false, error: "Invalid JSON" }, 400, origin);
    }
    if (!body || typeof body !== "object") {
      return json({ ok: false, error: "Invalid JSON object" }, 400, origin);
    }

    // Honeypot: silently accept bot submissions without writing to D1
    if (typeof body.company_website_confirm === "string" && body.company_website_confirm.trim().length > 0) {
      return json({ ok: true, id: "accepted", status: "new", hasBacklink: false }, 200, origin);
    }

    const toolName = String(body.toolName || "").trim();
    const websiteUrl = normalizeUrl(body.websiteUrl);
    const category = String(body.category || "").trim().toLowerCase();
    const subcategory = body.subcategory ? String(body.subcategory).trim().toLowerCase() : null;
    const shortDescription = String(body.shortDescription || "").trim();
    const pricing = String(body.pricing || "").trim().toLowerCase();
    const priceFrom = body.priceFrom ? String(body.priceFrom).trim() : null;
    const contactName = String(body.contactName || "").trim();
    const contactEmail = String(body.contactEmail || "").trim().toLowerCase();
    const rawBacklink = body.backlinkUrl ? String(body.backlinkUrl).trim() : "";
    const backlinkUrl = rawBacklink ? normalizeUrl(rawBacklink) : null;

    const errors = {};
    if (toolName.length < 2 || toolName.length > 120) errors.toolName = "Enter a tool name (2–120 characters).";
    if (!websiteUrl || websiteUrl.length > 500) errors.websiteUrl = "Enter a valid website URL starting with https:// or http://.";
    if (!VALID_CATEGORIES.has(category)) errors.category = "Select a valid category.";
    if (subcategory && subcategory.length > 80) errors.subcategory = "Subcategory is too long.";
    if (shortDescription.length < 20 || shortDescription.length > 1000) errors.shortDescription = "Enter a short description (20–1000 characters).";
    if (!VALID_PRICING.has(pricing)) errors.pricing = "Select a valid pricing model.";
    if (priceFrom && priceFrom.length > 80) errors.priceFrom = "Price note must be 80 characters or fewer.";
    if (contactName.length < 2 || contactName.length > 120) errors.contactName = "Enter your name (2–120 characters).";
    if (!EMAIL_RE.test(contactEmail) || contactEmail.length > 200) errors.contactEmail = "Enter a valid email address.";
    if (rawBacklink && (!backlinkUrl || backlinkUrl.length > 500)) {
      errors.backlinkUrl = "Enter a valid URL starting with https:// or http://.";
    } else if (backlinkUrl) {
      const blHost = new URL(backlinkUrl).hostname.toLowerCase();
      if (blHost === "theaimarketingindex.com" || blHost.endsWith(".theaimarketingindex.com")) {
        errors.backlinkUrl = "Backlink URL must be a page on your own website.";
      }
    }

    if (Object.keys(errors).length > 0) {
      return json({ ok: false, error: "Please check the highlighted fields.", fields: errors }, 400, origin);
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const ipHash = await hashIp(ip);
    const now = new Date();
    const nowIso = now.toISOString();
    const oneHourAgo = new Date(now.getTime() - 3600 * 1000).toISOString();
    const oneDayAgo = new Date(now.getTime() - 24 * 3600 * 1000).toISOString();

    try {
      const [hourRow, dayRow] = await Promise.all([
        env.DB.prepare("SELECT COUNT(*) AS c FROM submissions WHERE ip_hash = ? AND created_at >= ?").bind(ipHash, oneHourAgo).first(),
        env.DB.prepare("SELECT COUNT(*) AS c FROM submissions WHERE ip_hash = ? AND created_at >= ?").bind(ipHash, oneDayAgo).first(),
      ]);
      if ((hourRow?.c ?? 0) >= 5 || (dayRow?.c ?? 0) >= 20) {
        return json({ ok: false, error: "Too many submissions from this connection. Please try again later." }, 429, origin);
      }

      const canon = canonicalWebsite(websiteUrl);
      const recentDup = await env.DB.prepare(
        "SELECT id, website_url FROM submissions WHERE status != 'rejected' AND created_at >= ?"
      ).bind(oneDayAgo).all();
      const dupMatch = (recentDup.results || []).find((r) => {
        try { return canonicalWebsite(r.website_url) === canon; } catch { return false; }
      });
      if (dupMatch) {
        return json({ ok: false, error: "This website was already submitted in the last 24 hours." }, 409, origin);
      }

      const id = crypto.randomUUID();
      await env.DB.prepare(`
        INSERT INTO submissions (
          id, tool_name, website_url, category, subcategory, short_description,
          pricing, price_from, contact_name, contact_email, backlink_url,
          status, backlink_verified, ip_hash, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', 0, ?, ?, ?)
      `).bind(
        id, toolName, websiteUrl, category, subcategory, shortDescription,
        pricing, priceFrom, contactName, contactEmail, backlinkUrl,
        ipHash, nowIso, nowIso
      ).run();

      return json({
        ok: true,
        id,
        status: "new",
        hasBacklink: Boolean(backlinkUrl),
        message: backlinkUrl
          ? "Submission received. We will verify your backlink automatically—once confirmed, your tool will be auto-approved and highlighted on the homepage."
          : "Submission received. Our editorial team will review your tool manually.",
      }, 201, origin);
    } catch (err) {
      console.error("D1 error:", err);
      return json({ ok: false, error: "Could not save submission right now. Please try again shortly." }, 500, origin);
    }
  },
};
