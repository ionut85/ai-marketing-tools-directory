/**
 * Blog posts for /blog and /blog/<slug>.
 *
 * A post is a markdown file with YAML frontmatter in
 * client/src/data/content/blog/<slug>.md, loaded the same way as the tool
 * profiles (import.meta.glob on the client, read from disk on the server).
 * This module is shared so the React pages and the server-rendered HTML agree.
 */
import { parse as parseYaml } from "yaml";

export interface BlogSource {
  title: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  datePublished: string;
  dateUpdated: string;
  lastReviewed: string;
  author: string;
  category: string | null;
  tags: string[];
  relatedTools: string[];
  coverImage: string | null;
  sources: BlogSource[];
  draft: boolean;
  body: string;
}

export interface TocItem {
  id: string;
  text: string;
}

function str(v: unknown): string {
  if (v == null) return "";
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).trim();
}

function list(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(str).filter(Boolean);
  const s = str(v);
  return s ? s.split(",").map((x) => x.trim()).filter(Boolean) : [];
}

function sources(v: unknown): BlogSource[] {
  if (!Array.isArray(v)) return [];
  return v
    .map((s) => {
      if (typeof s === "string") {
        // "Title | https://..." or a bare URL
        const [a, b] = s.split("|").map((x) => x.trim());
        return b ? { title: a, url: b } : { title: a, url: a };
      }
      if (s && typeof s === "object") {
        const o = s as Record<string, unknown>;
        const url = str(o.url ?? o.href);
        return { title: str(o.title ?? o.name) || url, url };
      }
      return { title: "", url: "" };
    })
    .filter((s) => s.url);
}

/** Split "---" YAML frontmatter from the markdown body. */
export function splitFrontmatter(raw: string): { data: Record<string, unknown>; body: string } {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!m) return { data: {}, body: text };
  let data: Record<string, unknown> = {};
  try {
    const parsed = parseYaml(m[1]);
    if (parsed && typeof parsed === "object") data = parsed as Record<string, unknown>;
  } catch {
    data = {};
  }
  return { data, body: text.slice(m[0].length).trim() };
}

function plainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^#{1,6}\s+.*$/gm, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>|]/g, "")
    .replace(/^\s*[-+]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 1)).trim()}…`;
}

export function parseBlogPost(fileSlug: string, raw: string): BlogPost {
  const { data, body } = splitFrontmatter(raw);
  const datePublished = str(data.datePublished ?? data.date ?? data.publishedAt);
  const dateUpdated = str(data.dateUpdated ?? data.updatedAt) || datePublished;
  const description = str(data.description);
  return {
    slug: str(data.slug) || fileSlug,
    title: str(data.title) || fileSlug,
    description,
    excerpt: str(data.excerpt) || description || clip(plainText(body), 200),
    datePublished,
    dateUpdated,
    lastReviewed: str(data.lastReviewed ?? data.dateReviewed) || dateUpdated,
    author: str(data.author) || "The AI Marketing Index",
    category: str(data.category) || null,
    tags: list(data.tags),
    relatedTools: list(data.relatedTools ?? data.related_tools),
    coverImage: str(data.coverImage ?? data.cover) || null,
    sources: sources(data.sources),
    draft: data.draft === true || str(data.draft).toLowerCase() === "true",
    body,
  };
}

/** Drafts are left out unless the build asks for them (preview and local builds). */
export function visiblePosts(posts: BlogPost[], includeDrafts: boolean): BlogPost[] {
  return posts
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished) || a.title.localeCompare(b.title));
}

export function slugifyHeading(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[`*_]/g, "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section"
  );
}

/** H2 headings of a markdown body, with unique anchor ids (same ids on client and server). */
export function tableOfContents(body: string): TocItem[] {
  const items: TocItem[] = [];
  const seen = new Map<string, number>();
  let inFence = false;
  for (const line of body.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[1].replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*_]/g, "").trim();
    const base = slugifyHeading(text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    items.push({ id: n ? `${base}-${n + 1}` : base, text });
  }
  return items;
}

export function formatBlogDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (!iso || Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
