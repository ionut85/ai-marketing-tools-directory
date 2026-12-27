import toolsData from "@/data/tools.json";
import type { Tool } from "@/lib/types";
import { parseBlogPost, visiblePosts, type BlogPost } from "@shared/blog";

declare const __BLOG_INCLUDE_DRAFTS__: boolean;

const modules = import.meta.glob("../data/content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const allPosts: BlogPost[] = Object.entries(modules).map(([path, raw]) =>
  parseBlogPost(path.split("/").pop()!.replace(/\.md$/, ""), raw),
);

/** Set at build time: true on Vercel preview builds and when BLOG_INCLUDE_DRAFTS=true. */
export const includeDrafts: boolean = typeof __BLOG_INCLUDE_DRAFTS__ !== "undefined" && __BLOG_INCLUDE_DRAFTS__;

/** Posts to show, newest first. Drafts only on preview/local builds. */
export const blogPosts: BlogPost[] = visiblePosts(allPosts, includeDrafts);

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function relatedToolsFor(post: BlogPost): Tool[] {
  const tools = toolsData as Tool[];
  return post.relatedTools
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter((t): t is Tool => Boolean(t));
}
