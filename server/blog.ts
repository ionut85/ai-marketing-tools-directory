import fs from "fs";
import path from "path";
import { parseBlogPost, visiblePosts, type BlogPost } from "../shared/blog";

const BLOG_DIR = path.join(process.cwd(), "client", "src", "data", "content", "blog");

/**
 * Draft posts are rendered on Vercel preview deployments and when
 * BLOG_INCLUDE_DRAFTS=true (local checks). Production builds leave them out.
 * Mirrors the __BLOG_INCLUDE_DRAFTS__ flag in vite.config.ts.
 */
export function includeBlogDrafts(): boolean {
  return (
    process.env.VERCEL_ENV === "preview" ||
    process.env.VERCEL_ENV === "development" ||
    process.env.BLOG_INCLUDE_DRAFTS === "true"
  );
}

let cache: BlogPost[] | null = null;

export function allBlogPosts(): BlogPost[] {
  if (!cache) {
    cache = [];
    if (fs.existsSync(BLOG_DIR)) {
      for (const file of fs.readdirSync(BLOG_DIR)) {
        if (!file.endsWith(".md")) continue;
        cache.push(parseBlogPost(file.replace(/\.md$/, ""), fs.readFileSync(path.join(BLOG_DIR, file), "utf-8")));
      }
    }
  }
  return cache;
}

/** Posts visible in this build, newest first. */
export function blogPosts(): BlogPost[] {
  return visiblePosts(allBlogPosts(), includeBlogDrafts());
}

function xml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function rfc822(iso: string): string {
  const d = new Date(`${iso}T09:00:00Z`);
  return Number.isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
}

/** RSS 2.0 feed of published posts (drafts never appear in the feed). */
export function blogRss(baseUrl: string): string {
  const posts = blogPosts().filter((p) => !p.draft);
  const items = posts
    .map(
      (p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${baseUrl}/blog/${xml(p.slug)}</link>
      <guid isPermaLink="true">${baseUrl}/blog/${xml(p.slug)}</guid>
      <description>${xml(p.description || p.excerpt)}</description>
      <dc:creator>${xml(p.author)}</dc:creator>
      ${p.datePublished ? `<pubDate>${rfc822(p.datePublished)}</pubDate>` : ""}
      ${p.category ? `<category>${xml(p.category)}</category>` : ""}
    </item>`,
    )
    .join("\n");
  const latest = posts[0]?.dateUpdated || posts[0]?.datePublished;
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>The AI Marketing Index Blog</title>
    <link>${baseUrl}/blog</link>
    <atom:link href="${baseUrl}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>Research, comparisons and practical guides on AI marketing tools, from The AI Marketing Index.</description>
    <language>en</language>
    ${latest ? `<lastBuildDate>${rfc822(latest)}</lastBuildDate>` : ""}
${items}
  </channel>
</rss>
`;
}
