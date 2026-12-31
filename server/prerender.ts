import fs from "fs";
import path from "path";
import { relatedTools } from "../shared/relatedTools";
import { formatBlogDate, tableOfContents, type BlogPost } from "../shared/blog";
import { blogPosts } from "./blog";

/**
 * Server-side HTML for every page of the directory.
 *
 * The client is a single-page app, so without this every URL answered with the
 * same empty shell: one generic <title>, no description, no H1 and no text
 * until JavaScript ran. Crawlers that don't run JavaScript (and Google's first
 * pass) saw 157 identical pages, and unknown paths returned 200.
 *
 * For each request we resolve the route against the static catalogue and
 * inject into the HTML template:
 *  - a unique <title>, meta description, canonical, Open Graph and JSON-LD
 *    (the same values the client's <SEO> component sets after hydration)
 *  - the page's H1, text and links as plain HTML inside #root, which React
 *    replaces when it mounts
 *  - HTTP 404 plus `noindex` for anything that isn't a real page
 *
 * The catalogue is read from disk once per process; it only changes on deploy.
 */

interface Tool {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
  headline?: string;
  priceFrom?: string;
  logo: string | null;
  website: string;
  category: string;
  subcategory: string | null;
  secondaryCategories?: { category: string; subcategory: string | null }[];
  useCases: string[];
  pricing: string;
  companyType: string;
  verified?: { date: string; by: "vendor" };
  /** Made by HYPD, which publishes the Index: shows the "Publisher · HYPD" tag. */
  publisher?: boolean;
  founded: number | null;
  /**
   * Set on tools added in the December 2026 expansion. While such a tool has no
   * written profile (content/tools/<slug>.md), its page is noindex,follow and is
   * left out of the sitemap. Older tools are unaffected.
   */
  addedRecently?: boolean;
}

interface Category {
  id: string;
  name: string;
  subcategories: { id: string; name: string }[];
}

interface CategoryDescription {
  title: string;
  description: string;
  longDescription: string;
  keywords: string[];
}

interface SubcategoryDescription {
  title: string;
  description: string;
  keywords: string[];
}

interface UseCase {
  id: string;
  name: string;
}

interface Catalogue {
  tools: Tool[];
  categories: Category[];
  categoryDescriptions: Record<string, CategoryDescription>;
  subcategoryDescriptions: Record<string, SubcategoryDescription>;
  useCases: UseCase[];
  categoryBodies: Record<string, string>;
  subcategoryBodies: Record<string, string>;
  toolBodies: Record<string, string>;
}

export interface RenderedPage {
  status: 200 | 404;
  title: string;
  description: string;
  /** Path only, e.g. "/tools/gomarble". Omitted on 404s. */
  canonicalPath?: string;
  ogType: "website" | "product" | "article";
  /** Absolute image URL; defaults to the site share image in the template. */
  ogImage?: string;
  noindex: boolean;
  /** Full robots directive when noindex is set. Defaults to "noindex". */
  robots?: string;
  jsonLd?: object;
  bodyHtml: string;
}

// Mirrors client/src/components/SEO.tsx so the server and client agree.
const BASE_TITLE = "The AI Marketing Index";
const BASE_DESCRIPTION =
  "The AI Marketing Index is the independent reference for choosing AI in marketing: tools to plan, create, activate and measure campaigns.";

const DATA_DIR = path.join(process.cwd(), "client", "src", "data");

const PRICING_LABELS: Record<string, string> = {
  free: "Free",
  freemium: "Freemium",
  subscription: "Subscription",
  "usage-based": "Usage-based",
  enterprise: "Enterprise",
  paid: "Paid",
};

let cache: Catalogue | null = null;

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), "utf-8")) as T;
}

function readMarkdownDir(dir: string): Record<string, string> {
  const full = path.join(DATA_DIR, "content", dir);
  const out: Record<string, string> = {};
  if (!fs.existsSync(full)) return out;
  for (const file of fs.readdirSync(full)) {
    if (file.endsWith(".md")) {
      out[file.replace(/\.md$/, "")] = fs.readFileSync(path.join(full, file), "utf-8");
    }
  }
  return out;
}

function catalogue(): Catalogue {
  if (!cache) {
    cache = {
      tools: readJson<Tool[]>("tools.json"),
      categories: readJson<Category[]>("categories.json"),
      categoryDescriptions: readJson("categoryDescriptions.json"),
      subcategoryDescriptions: readJson("subcategoryDescriptions.json"),
      useCases: readJson<UseCase[]>("useCases.json"),
      categoryBodies: readMarkdownDir("categories"),
      subcategoryBodies: readMarkdownDir("subcategories"),
      toolBodies: readMarkdownDir("tools"),
    };
  }
  return cache;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function inline(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
}

/**
 * Minimal markdown for the category, subcategory and tool review bodies:
 * headings, paragraphs, bullet lists, pipe tables, bold, italics and links.
 */
export function markdownToHtml(md: string, options: { h2Ids?: string[] } = {}): string {
  const html: string[] = [];
  let h2Index = 0;
  let paragraph: string[] = [];
  let list: string[] = [];
  let table: string[][] = [];
  let ordered: string[] = [];

  const flush = () => {
    if (paragraph.length) {
      html.push(`<p>${inline(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
    if (list.length) {
      html.push(`<ul>${list.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`);
      list = [];
    }
    if (ordered.length) {
      html.push(`<ol>${ordered.map((item) => `<li>${inline(item)}</li>`).join("")}</ol>`);
      ordered = [];
    }
    if (table.length) {
      // First row is the header; the |---| separator row was skipped on read.
      const [head, ...rows] = table;
      const cells = (row: string[], tag: string) =>
        `<tr>${row.map((cell) => `<${tag}>${inline(cell)}</${tag}>`).join("")}</tr>`;
      html.push(
        `<table><thead>${cells(head, "th")}</thead><tbody>${rows.map((r) => cells(r, "td")).join("")}</tbody></table>`,
      );
      table = [];
    }
  };

  for (const raw of md.split("\n")) {
    const line = raw.trim();
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    const bullet = /^[-*]\s+(.*)$/.exec(line);
    const numbered = /^\d+[.)]\s+(.*)$/.exec(line);
    if (line.startsWith("|")) {
      if (paragraph.length || list.length) flush();
      if (!/^\|[\s:|-]+\|$/.test(line)) {
        table.push(line.slice(1, line.endsWith("|") ? -1 : undefined).split("|").map((c) => c.trim()));
      }
    } else if (!line) {
      flush();
    } else if (heading) {
      flush();
      // Page titles are the only H1; body headings start at H2.
      const level = Math.max(2, heading[1].length);
      const id = level === 2 && options.h2Ids ? options.h2Ids[h2Index++] : undefined;
      html.push(`<h${level}${id ? ` id="${escapeHtml(id)}"` : ""}>${inline(heading[2])}</h${level}>`);
    } else if (/^!\[([^\]]*)\]\(([^)\s]+)\)$/.test(line)) {
      // A markdown image on its own line: ![alt](/path). Used by blog posts for charts.
      flush();
      const img = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(line)!;
      html.push(`<img src="${escapeHtml(img[2])}" alt="${escapeHtml(img[1])}" loading="lazy" style="max-width:100%;height:auto" />`);
    } else if (bullet) {
      if (paragraph.length || ordered.length) flush();
      list.push(bullet[1]);
    } else if (numbered) {
      if (paragraph.length || list.length) flush();
      ordered.push(numbered[1]);
    } else {
      if (list.length || ordered.length) flush();
      paragraph.push(line);
    }
  }
  flush();
  return html.join("\n");
}

function toolInCategory(tool: Tool, categoryId: string): boolean {
  if (tool.category === categoryId) return true;
  return (tool.secondaryCategories ?? []).some((s) => s.category === categoryId);
}

function toolInSubcategory(tool: Tool, categoryId: string, subcategoryId: string): boolean {
  if (tool.category === categoryId && tool.subcategory === subcategoryId) return true;
  return (tool.secondaryCategories ?? []).some(
    (s) => s.category === categoryId && s.subcategory === subcategoryId,
  );
}

function cleanDescription(text: string): string {
  // Same holiday-emoji strip as ToolDetail.tsx.
  return text.replace(/🎄|🐣|🎅/g, "").trim();
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function toolLinkList(tools: Tool[]): string {
  if (!tools.length) return "";
  return `<ul>${tools
    .map(
      (t) =>
        `<li><a href="/tools/${escapeHtml(t.slug)}">${escapeHtml(t.name)}</a>${
          t.tagline ? ` – ${escapeHtml(t.tagline)}` : ""
        }</li>`,
    )
    .join("")}</ul>`;
}

function siteNav(categories: Category[]): string {
  return `<nav aria-label="Main"><a href="/">${escapeHtml(BASE_TITLE)}</a> · <a href="/landscape">Landscape</a> · <a href="/blog">Blog</a> · <a href="/submit">Submit</a> · <a href="/about">About</a> · ${categories
    .map((c) => `<a href="/category/${escapeHtml(c.id)}">${escapeHtml(c.name)}</a>`)
    .join(" · ")}</nav>`;
}

const PUBLISHER_ORG = {
  "@type": "Organization",
  "@id": "https://hypd.ai/#organization",
  name: "HYPD",
  url: "https://hypd.ai",
};

function graphJsonLd(nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

function directoryJsonLd(baseUrl: string) {
  return graphJsonLd([
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: BASE_TITLE,
      url: baseUrl,
      logo: `${baseUrl}/brand/share.png`,
      parentOrganization: PUBLISHER_ORG,
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: BASE_TITLE,
      description: BASE_DESCRIPTION,
      url: baseUrl,
      publisher: PUBLISHER_ORG,
      potentialAction: {
        "@type": "SearchAction",
        target: `${baseUrl}/?search={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ]);
}

function breadcrumbListNode(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function itemListNode(name: string, description: string, tools: Tool[], baseUrl: string) {
  return {
    "@type": "ItemList",
    name: `${name} - AI Marketing Tools`,
    description,
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      url: `${baseUrl}/tools/${tool.slug}`,
    })),
  };
}

function notFound(categories: Category[], what = "Page"): RenderedPage {
  return {
    status: 404,
    title: `${what} Not Found | ${BASE_TITLE}`,
    description: BASE_DESCRIPTION,
    ogType: "website",
    noindex: true,
    bodyHtml: `${siteNav(categories)}<main><h1>${escapeHtml(what)} Not Found</h1><p>The page you're looking for doesn't exist. <a href="/">Browse all AI marketing tools</a>.</p></main>`,
  };
}

/** A recently added tool stays out of search until its full profile is written. */
export function awaitsProfile(tool: Tool, c: Pick<Catalogue, "toolBodies">): boolean {
  return tool.addedRecently === true && !c.toolBodies[tool.slug];
}

function renderTool(slug: string, c: Catalogue, baseUrl: string): RenderedPage {
  const tool = c.tools.find((t) => t.slug === slug);
  if (!tool) return notFound(c.categories, "Tool");

  const category = c.categories.find((cat) => cat.id === tool.category);
  const subcategory = category?.subcategories.find((s) => s.id === tool.subcategory);
  const useCaseNames = tool.useCases
    .map((id) => c.useCases.find((u) => u.id === id)?.name ?? id)
    .filter(Boolean);
  const related = relatedTools(tool, c.tools);
  const description = cleanDescription(tool.description);
  const review = c.toolBodies[tool.slug];

  const facts = [
    category &&
      `<li>Category: <a href="/category/${escapeHtml(category.id)}">${escapeHtml(category.name)}</a>${
        subcategory
          ? ` › <a href="/category/${escapeHtml(category.id)}/${escapeHtml(subcategory.id)}">${escapeHtml(subcategory.name)}</a>`
          : ""
      }</li>`,
    useCaseNames.length && `<li>Capabilities: ${escapeHtml(useCaseNames.join(", "))}</li>`,
    `<li>Pricing: ${escapeHtml(PRICING_LABELS[tool.pricing] ?? tool.pricing)}${tool.priceFrom ? ` (${escapeHtml(tool.priceFrom)})` : ""}</li>`,
    tool.founded && `<li>Founded: ${tool.founded}</li>`,
    tool.verified?.by === "vendor" &&
      `<li>Verified: Verified by vendor on ${escapeHtml(tool.verified.date)} (<a href="/verified">what this means</a>)</li>`,
    `<li>Website: <a href="${escapeHtml(tool.website)}" rel="noopener">${escapeHtml(tool.website)}</a></li>`,
  ]
    .filter(Boolean)
    .join("");

  return {
    status: 200,
    // Same title shape as ToolDetailPage.tsx.
    title: `${tool.seoTitle ?? `${tool.name} - ${category?.name || "AI Marketing Tool"}`} | ${BASE_TITLE}`,
    description: tool.seoDescription ?? (tool.tagline || truncate(description, 160)),
    canonicalPath: `/tools/${tool.slug}`,
    ogType: "product",
    noindex: awaitsProfile(tool, c),
    robots: awaitsProfile(tool, c) ? "noindex,follow" : undefined,
    jsonLd: graphJsonLd([
      {
        "@type": "SoftwareApplication",
        name: tool.name,
        description: tool.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: tool.website,
        image: tool.logo ?? undefined,
        offers: {
          "@type": "Offer",
          price: tool.pricing === "free" ? "0" : undefined,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      },
      breadcrumbListNode([
        { name: "Index", url: `${baseUrl}/` },
        ...(category ? [{ name: category.name, url: `${baseUrl}/category/${category.id}` }] : []),
        ...(category && subcategory
          ? [{ name: subcategory.name, url: `${baseUrl}/category/${category.id}/${subcategory.id}` }]
          : []),
        { name: tool.name, url: `${baseUrl}/tools/${tool.slug}` },
      ]),
    ]),
    bodyHtml: `${siteNav(c.categories)}<main><article><h1>${escapeHtml(tool.headline ?? tool.name)}${
      tool.publisher === true
        ? ` <a href="/about" title="HYPD publishes The AI Marketing Index" style="font-size:11px;letter-spacing:0.04em;text-transform:uppercase;border:1px solid #999;border-radius:3px;padding:2px 6px;text-decoration:none">Publisher · HYPD</a>`
        : ""
    }</h1>${
      tool.tagline ? `<p>${escapeHtml(tool.tagline)}</p>` : ""
    }${review ? markdownToHtml(review) : `<p>${escapeHtml(description)}</p>`}<ul>${facts}</ul>${
      related.length ? `<h2>Similar to ${escapeHtml(tool.name)}</h2>${toolLinkList(related)}` : ""
    }</article></main>`,
  };
}

function renderCategory(id: string, c: Catalogue, baseUrl: string): RenderedPage {
  const category = c.categories.find((cat) => cat.id === id);
  const info = c.categoryDescriptions[id];
  if (!category || !info) return notFound(c.categories, "Category");

  const tools = c.tools.filter((t) => toolInCategory(t, category.id));
  const body = c.categoryBodies[category.id];
  const subLinks = category.subcategories
    .map(
      (s) =>
        `<li><a href="/category/${escapeHtml(category.id)}/${escapeHtml(s.id)}">${escapeHtml(s.name)}</a></li>`,
    )
    .join("");

  return {
    status: 200,
    title: `${info.title} | ${BASE_TITLE}`,
    description: info.description,
    canonicalPath: `/category/${category.id}`,
    ogType: "website",
    noindex: false,
    jsonLd: graphJsonLd([
      itemListNode(info.title, info.description, tools, baseUrl),
      breadcrumbListNode([
        { name: "Index", url: `${baseUrl}/` },
        { name: category.name, url: `${baseUrl}/category/${category.id}` },
      ]),
    ]),
    bodyHtml: `${siteNav(c.categories)}<main><h1>${escapeHtml(info.title)}</h1><p>${escapeHtml(
      info.description,
    )}</p><h2>${escapeHtml(category.name)} subcategories</h2><ul>${subLinks}</ul><h2>${escapeHtml(
      category.name,
    )} tools</h2>${toolLinkList(tools)}${body ? markdownToHtml(body) : ""}</main>`,
  };
}

function renderSubcategory(
  categoryId: string,
  subcategoryId: string,
  c: Catalogue,
  baseUrl: string,
): RenderedPage {
  const category = c.categories.find((cat) => cat.id === categoryId);
  const subcategory = category?.subcategories.find((s) => s.id === subcategoryId);
  if (!category || !subcategory) return notFound(c.categories, "Subcategory");

  const meta = c.subcategoryDescriptions[subcategory.id];
  // Same fallbacks as SubcategoryPage.tsx.
  const title = meta?.title ?? `${subcategory.name} Tools`;
  const description =
    meta?.description ?? `Browse ${subcategory.name} tools in the ${category.name} category in the AI Marketing Index.`;
  const tools = c.tools.filter((t) => toolInSubcategory(t, category.id, subcategory.id));
  const body = c.subcategoryBodies[subcategory.id];
  const siblings = category.subcategories.filter((s) => s.id !== subcategory.id);

  return {
    status: 200,
    title: `${title} | ${BASE_TITLE}`,
    description,
    canonicalPath: `/category/${category.id}/${subcategory.id}`,
    ogType: "website",
    noindex: false,
    jsonLd: graphJsonLd([
      itemListNode(title, description, tools, baseUrl),
      breadcrumbListNode([
        { name: "Index", url: `${baseUrl}/` },
        { name: category.name, url: `${baseUrl}/category/${category.id}` },
        { name: subcategory.name, url: `${baseUrl}/category/${category.id}/${subcategory.id}` },
      ]),
    ]),
    bodyHtml: `${siteNav(c.categories)}<main><p><a href="/category/${escapeHtml(category.id)}">${escapeHtml(
      category.name,
    )}</a></p><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${toolLinkList(tools)}${
      siblings.length
        ? `<h2>More ${escapeHtml(category.name)} tools</h2><ul>${siblings
            .map((s) => `<li><a href="/category/${escapeHtml(category.id)}/${escapeHtml(s.id)}">${escapeHtml(s.name)}</a></li>`)
            .join("")}</ul>`
        : ""
    }${body ? markdownToHtml(body) : ""}</main>`,
  };
}

function categoryOverview(c: Catalogue): string {
  return c.categories
    .map((cat) => {
      const tools = c.tools.filter((t) => toolInCategory(t, cat.id));
      const subs = cat.subcategories
        .map(
          (s) =>
            `<a href="/category/${escapeHtml(cat.id)}/${escapeHtml(s.id)}">${escapeHtml(s.name)}</a>`,
        )
        .join(", ");
      return `<section><h2><a href="/category/${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</a></h2><p>${escapeHtml(
        c.categoryDescriptions[cat.id]?.description ?? "",
      )}</p><p>${subs}</p>${toolLinkList(tools)}</section>`;
    })
    .join("");
}

function renderHome(c: Catalogue, baseUrl: string): RenderedPage {
  const description =
    "The AI Marketing Index: the independent reference for choosing AI in marketing. Browse tools to plan, create, activate and measure campaigns.";
  return {
    status: 200,
    title: `AI tools for marketing, by stage | ${BASE_TITLE}`,
    description,
    canonicalPath: "/",
    ogType: "website",
    noindex: false,
    jsonLd: directoryJsonLd(baseUrl),
    bodyHtml: `${siteNav(c.categories)}<main><h1>AI tools for marketing, sorted by the job they do.</h1><p>The independent reference for choosing AI in marketing: what each tool does, how it is priced and where it fits. ${
      c.tools.length
    } tools across ${c.categories.length} categories.</p>${categoryOverview(c)}</main>`,
  };
}

function renderLandscape(c: Catalogue, baseUrl: string): RenderedPage {
  return {
    status: 200,
    title: `The AI marketing landscape, by stage | ${BASE_TITLE}`,
    description:
      "Every tool in the AI Marketing Index on one map, grouped by stage and job: plan, create, activate and measure.",
    canonicalPath: "/landscape",
    ogType: "website",
    noindex: false,
    jsonLd: directoryJsonLd(baseUrl),
    bodyHtml: `${siteNav(c.categories)}<main><h1>The AI marketing landscape</h1><p>Every tool in the Index on one page, grouped by stage and by the job it does.</p>${categoryOverview(
      c,
    )}</main>`,
  };
}

function renderAbout(c: Catalogue, baseUrl: string): RenderedPage {
  // Mirrors client/src/pages/About.tsx.
  return {
    status: 200,
    title: `About the Index | ${BASE_TITLE}`,
    description:
      "About the AI Marketing Index: a curated reference of AI tools for marketing, published by HYPD.",
    canonicalPath: "/about",
    ogType: "website",
    noindex: false,
    jsonLd: directoryJsonLd(baseUrl),
    bodyHtml: `${siteNav(c.categories)}<main><h1>About The AI Marketing Index</h1>
<p>The AI Marketing Index is a curated reference of AI tools for marketing. It helps marketers, agencies and businesses find the right tool to plan, create, activate and measure their marketing, with less manual work.</p>
<p>HYPD built and maintains this index. See <a href="https://www.hypd.ai/">HYPD</a> for what we make.</p>
<p>We started by reviewing tools from startups, indie makers, scale-ups and public companies, and sorting them into a practical taxonomy. The Index is young and will keep changing.</p>
<h2>What you'll find</h2><ul><li><strong>Directory:</strong> searchable ledger rows with stage, job and price for every tool</li><li><strong>Landscape:</strong> a map of where tools cluster and how the field is shifting</li><li><strong>Coverage:</strong> the application layer (marketing workflows and tooling), not the infrastructure or model stack</li></ul>
<h2>What we cover</h2><ul><li><strong>Plan:</strong> market research, audience intelligence, competitive analysis, AI assistants</li><li><strong>Create:</strong> ad creative, copywriting and SEO, landing pages, social and influencers</li><li><strong>Activate:</strong> campaign management, email and outreach, AI ad platforms, shopping assistants</li><li><strong>Measure:</strong> attribution, analytics, AI visibility (GEO)</li></ul>
<h2>What's next</h2><ul><li><strong>Data:</strong> the dataset available over MCP and as a ChatGPT app</li><li><strong>Comparison:</strong> side-by-side comparisons of two to four tools</li><li><strong>Additions:</strong> faster, more automated discovery of new tools</li></ul>
<h2>Submit a tool</h2><p>Know a tool the Index should include? <a href="/submit">Submit it for free</a> — sites that add our badge get automatic approval and a homepage highlight, and all other submissions are reviewed manually.</p></main>`,
  };
}

function renderSubmit(c: Catalogue, baseUrl: string): RenderedPage {
  // Mirrors client/src/pages/Submit.tsx.
  return {
    status: 200,
    title: `Submit a tool | ${BASE_TITLE}`,
    description:
      "Submit an AI marketing tool to The AI Marketing Index for free. Sites that add our badge or link get automatic approval and a homepage highlight; others are reviewed manually.",
    canonicalPath: "/submit",
    ogType: "website",
    noindex: false,
    jsonLd: [directoryJsonLd(baseUrl)],
    bodyHtml: `${siteNav(c.categories)}<main><h1>Submit an AI marketing tool</h1>
<p>Listing in The AI Marketing Index is free. Sites that add our badge or a plain followed link to theaimarketingindex.com get automatic approval and a homepage highlight; all other submissions are reviewed manually.</p></main>`,
  };
}


interface ToolRef {
  slug: string;
  name: string;
  tagline: string;
}

function renderVerified(c: Catalogue, baseUrl: string): RenderedPage {
  // Mirrors client/src/pages/Verified.tsx.
  return {
    status: 200,
    title: `Verified profiles | ${BASE_TITLE}`,
    description:
      "What the Verified by vendor mark on The AI Marketing Index means, how vendors get it, and why it doesn't buy ranking.",
    canonicalPath: "/verified",
    ogType: "website",
    noindex: false,
    jsonLd: directoryJsonLd(baseUrl),
    bodyHtml: `${siteNav(c.categories)}<main><h1>Verified profiles</h1>
<p>Some tool profiles carry a Verified by vendor mark next to the tool's name. It means the vendor confirmed the pricing and facts on that profile on the date shown.</p>
<p>Profiles without the mark are researched the same way. The mark only records that the vendor checked our facts.</p>
<h2>How vendors get it</h2><ul><li><strong>By email:</strong> Reply to our email about your profile, from an address on your own domain, confirming that every fact is right or sending corrections with a public source.</li><li><strong>Via the submit form:</strong> If your tool isn't listed yet, <a href="/submit">submit it</a>. Once it's published, confirm the facts on your profile the same way.</li></ul>
<h2>The rules</h2><ul><li><strong>What it means:</strong> The vendor confirmed the pricing and facts on its profile on the date shown.</li><li><strong>What it doesn't change:</strong> Verified doesn't buy ranking, placement or a better description. Editorial independence stays the same.</li><li><strong>Re-checks:</strong> When a vendor changes its pricing or plans, we re-check the profile. If the vendor doesn't confirm the new facts, the mark comes off until it does.</li><li><strong>Corrections:</strong> Anyone can report an error from the profile page.</li></ul>
<h2>Verified badge for vendors</h2><p>A vendor whose profile is verified can embed <code>https://theaimarketingindex.com/badges/verified.svg</code> linking to its tool page on The AI Marketing Index.</p></main>`,
  };
}

function renderBlogIndex(c: Catalogue, baseUrl: string): RenderedPage {
  const posts = blogPosts();
  const description =
    "Articles from The AI Marketing Index on AI marketing tools: research, comparisons and practical guides for marketers in the US and UK.";
  const items = posts
    .map(
      (p) =>
        `<li><article><p>${p.datePublished ? `<time datetime="${escapeHtml(p.datePublished)}">${escapeHtml(formatBlogDate(p.datePublished))}</time>` : ""}${p.category ? ` · ${escapeHtml(p.category)}` : ""}${p.draft ? " · Draft" : ""}</p><h2><a href="/blog/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a></h2><p>${escapeHtml(p.excerpt)}</p><p>By ${escapeHtml(p.author)}</p></article></li>`,
    )
    .join("");
  return {
    status: 200,
    title: `Blog: AI marketing tools, research and guides | ${BASE_TITLE}`,
    description,
    canonicalPath: "/blog",
    ogType: "website",
    noindex: false,
    jsonLd: graphJsonLd([
      {
        "@type": "Blog",
        "@id": `${baseUrl}/blog#blog`,
        name: `${BASE_TITLE} Blog`,
        description,
        url: `${baseUrl}/blog`,
        publisher: PUBLISHER_ORG,
        blogPost: posts
          .filter((p) => !p.draft)
          .map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${baseUrl}/blog/${p.slug}`, datePublished: p.datePublished })),
      },
      breadcrumbListNode([
        { name: "Index", url: `${baseUrl}/` },
        { name: "Blog", url: `${baseUrl}/blog` },
      ]),
    ]),
    bodyHtml: `${siteNav(c.categories)}<main><p><a href="/">Index</a> › Blog</p><h1>Blog</h1><p>Research, comparisons and practical guides on AI marketing tools, from The AI Marketing Index.</p>${
      posts.length ? `<ol>${items}</ol>` : `<p>No articles yet. In the meantime, <a href="/">browse the Index</a>.</p>`
    }<p><a href="/blog/rss.xml">RSS feed</a></p></main>`,
  };
}

function renderBlogPost(slug: string, c: Catalogue, baseUrl: string): RenderedPage {
  const post: BlogPost | undefined = blogPosts().find((p) => p.slug === slug);
  if (!post) return notFound(c.categories, "Post");
  const url = `${baseUrl}/blog/${post.slug}`;
  const toc = tableOfContents(post.body);
  const tools = c.tools as unknown as ToolRef[];
  const related = post.relatedTools
    .map((s) => tools.find((t) => t.slug === s))
    .filter((t): t is ToolRef => Boolean(t));
  const image = post.coverImage
    ? post.coverImage.startsWith("http")
      ? post.coverImage
      : `${baseUrl}${post.coverImage}`
    : `${baseUrl}/brand/share.png`;
  const byline = [
    `By ${escapeHtml(post.author)}`,
    post.datePublished ? `Published <time datetime="${escapeHtml(post.datePublished)}">${escapeHtml(formatBlogDate(post.datePublished))}</time>` : "",
    post.dateUpdated && post.dateUpdated !== post.datePublished
      ? `Updated <time datetime="${escapeHtml(post.dateUpdated)}">${escapeHtml(formatBlogDate(post.dateUpdated))}</time>`
      : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    status: 200,
    title: `${post.title} | ${BASE_TITLE}`,
    description: post.description || post.excerpt,
    canonicalPath: `/blog/${post.slug}`,
    ogType: "article",
    ogImage: image,
    // Drafts only exist on preview builds; keep them out of search results anyway.
    noindex: post.draft,
    jsonLd: graphJsonLd([
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description || post.excerpt,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image,
        datePublished: post.datePublished,
        dateModified: post.dateUpdated || post.datePublished,
        author: { "@type": post.author === BASE_TITLE ? "Organization" : "Person", name: post.author },
        publisher: PUBLISHER_ORG,
        ...(post.category ? { articleSection: post.category } : {}),
        ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
      },
      breadcrumbListNode([
        { name: "Index", url: `${baseUrl}/` },
        { name: "Blog", url: `${baseUrl}/blog` },
        { name: post.title, url },
      ]),
    ]),
    bodyHtml: `${siteNav(c.categories)}<main><article><p><a href="/">Index</a> › <a href="/blog">Blog</a> › ${escapeHtml(post.title)}</p>${
      post.draft ? "<p>Draft: visible on preview only, not published</p>" : ""
    }${post.category ? `<p>${escapeHtml(post.category)}</p>` : ""}<h1>${escapeHtml(post.title)}</h1>${
      post.description ? `<p>${escapeHtml(post.description)}</p>` : ""
    }<p>${byline}</p>${
      post.lastReviewed
        ? `<p>Last reviewed <time datetime="${escapeHtml(post.lastReviewed)}">${escapeHtml(formatBlogDate(post.lastReviewed))}</time></p>`
        : ""
    }${post.coverImage ? `<img src="${escapeHtml(post.coverImage)}" alt="" />` : ""}${
      toc.length > 1
        ? `<nav aria-label="Table of contents"><p>Contents</p><ol>${toc
            .map((t) => `<li><a href="#${escapeHtml(t.id)}">${escapeHtml(t.text)}</a></li>`)
            .join("")}</ol></nav>`
        : ""
    }${markdownToHtml(post.body, { h2Ids: toc.map((t) => t.id) })}${
      related.length
        ? `<section><h2>Related tools</h2><ul>${related
            .map((t) => `<li><a href="/tools/${escapeHtml(t.slug)}">${escapeHtml(t.name)}</a>${t.tagline ? ` – ${escapeHtml(t.tagline)}` : ""}</li>`)
            .join("")}</ul></section>`
        : ""
    }${
      post.sources.length
        ? `<section><h2>Sources</h2><ul>${post.sources
            .map((s) => `<li><a href="${escapeHtml(s.url)}"${s.url.startsWith("/") ? "" : ' rel="noopener"'}>${escapeHtml(s.title)}</a></li>`)
            .join("")}</ul></section>`
        : ""
    }<p><a href="/blog">All blog posts</a></p></article></main>`,
  };
}

/** Footer with every subcategory, the landscape, About and hypd.ai (mirrors Footer.tsx). */
function siteFooter(categories: Category[]): string {
  const groups = categories
    .filter((cat) => cat.subcategories.length)
    .map(
      (cat) =>
        `<li><a href="/category/${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</a><ul>${cat.subcategories
          .map((s) => `<li><a href="/category/${escapeHtml(cat.id)}/${escapeHtml(s.id)}">${escapeHtml(s.name)}</a></li>`)
          .join("")}</ul></li>`,
    )
    .join("");
  return `<footer><nav aria-label="Footer"><ul>${groups}</ul><p><a href="/landscape">Landscape</a> · <a href="/blog">Blog</a> · <a href="/submit">Submit a tool</a> · <a href="/verified">Verified</a> · <a href="/about">About</a> · Published by <a href="https://www.hypd.ai/">HYPD</a></p></nav></footer>`;
}

/** Resolve a request path to its server-rendered page. */
export function renderPage(pathname: string, baseUrl: string): RenderedPage {
  const c = catalogue();
  const page = route(pathname, baseUrl, c);
  return { ...page, bodyHtml: page.bodyHtml + siteFooter(c.categories) };
}

function route(pathname: string, baseUrl: string, c: Catalogue): RenderedPage {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const parts = clean.split("/").filter(Boolean).map((p) => decodeURIComponent(p));

  if (clean === "/") return renderHome(c, baseUrl);
  if (clean === "/landscape") return renderLandscape(c, baseUrl);
  if (clean === "/about") return renderAbout(c, baseUrl);
  if (clean === "/submit") return renderSubmit(c, baseUrl);
  if (clean === "/verified") return renderVerified(c, baseUrl);
  if (clean === "/blog") return renderBlogIndex(c, baseUrl);
  if (parts[0] === "blog" && parts.length === 2) return renderBlogPost(parts[1], c, baseUrl);
  if (parts[0] === "tools" && parts.length === 2) return renderTool(parts[1], c, baseUrl);
  if (parts[0] === "category" && parts.length === 2) return renderCategory(parts[1], c, baseUrl);
  if (parts[0] === "category" && parts.length === 3) {
    return renderSubcategory(parts[1], parts[2], c, baseUrl);
  }
  return notFound(c.categories);
}

/** Inject a rendered page into the client's index.html. */
export function injectPage(template: string, page: RenderedPage, baseUrl: string): string {
  const url = page.canonicalPath ? `${baseUrl}${page.canonicalPath}` : undefined;
  const head = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    page.noindex ? `<meta name="robots" content="${page.robots ?? "noindex"}" />` : "",
    url ? `<link rel="canonical" href="${escapeHtml(url)}" />` : "",
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:type" content="${page.ogType}" />`,
    url ? `<meta property="og:url" content="${escapeHtml(url)}" />` : "",
    ...(page.ogImage
      ? [
          `<meta property="og:image" content="${escapeHtml(page.ogImage)}" />`,
          `<meta name="twitter:image" content="${escapeHtml(page.ogImage)}" />`,
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    // Same marker the client's <SEO> uses, so it replaces this node instead
    // of adding a second one after hydration.
    page.jsonLd
      ? `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(page.jsonLd).replace(/</g, "\\u003c")}</script>`
      : "",
  ]
    .filter(Boolean)
    .join("\n    ");

  return template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta\s+name="description"[^>]*>/, "")
    .replace(/<meta\s+property="og:(title|description|type)"[^>]*>/g, "")
    // A page with its own image (blog cover) replaces the default share image.
    .replace(page.ogImage ? /\s*<meta\s+property="og:image"[^>]*>/g : /$^/, "")
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${page.bodyHtml}</div>`);
}
