import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO, generateDirectoryJsonLd } from "@/components/SEO";
import { Crumbs } from "@/components/StageTabs";
import { blogPosts } from "@/lib/blog";
import { formatBlogDate } from "@shared/blog";

export default function BlogIndex() {
  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title="Blog: AI marketing tools, research and guides"
        description="Articles from The AI Marketing Index on AI marketing tools: research, comparisons and practical guides for marketers in the US and UK."
        canonicalUrl="/blog"
        jsonLd={generateDirectoryJsonLd()}
      />
      <Header />
      <main className="flex-1">
        {/* Full container width, like the rest of the site; each row puts the date on the left and the post on the right on desktop. */}
        <div className="ix-wrap py-12">
          <header className="pb-8" style={{ borderBottom: "2px solid var(--ink)" }}>
            <Crumbs items={[{ label: "Index", href: "/" }, { label: "Blog" }]} />
            <h1 className="headline-1 mt-4" style={{ fontSize: "clamp(32px, 5vw, 48px)" }} data-testid="text-blog-title">
              Blog
            </h1>
            <p className="body mt-4 max-w-3xl" style={{ color: "var(--graphite)" }}>
              Research, comparisons and practical guides on AI marketing tools, from The AI Marketing Index.
            </p>
          </header>

          {blogPosts.length === 0 ? (
            <p className="body mt-10" data-testid="text-blog-empty">
              No articles yet. In the meantime, <Link href="/">browse the Index</Link>.
            </p>
          ) : (
            <ol className="m-0 grid list-none gap-0 p-0" data-testid="list-blog-posts">
              {blogPosts.map((post) => (
                <li key={post.slug} className="py-8" style={{ borderBottom: "1px solid var(--rule)" }}>
                  <article className="grid gap-3 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
                    <p className="caption m-0 flex flex-wrap gap-x-3 gap-y-1 md:flex-col" style={{ color: "var(--graphite)" }}>
                      {post.datePublished && <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time>}
                      {post.category && <span>{post.category}</span>}
                      {post.draft && <span className="field-label uppercase">Draft</span>}
                    </p>
                    <div className="min-w-0">
                      <h2 className="headline-2" style={{ fontSize: "clamp(24px, 3vw, 32px)" }}>
                        <Link href={`/blog/${post.slug}`} style={{ color: "var(--ink)", textDecoration: "none" }} data-testid={`link-blog-${post.slug}`}>
                          {post.title}
                        </Link>
                      </h2>
                      <p className="body mt-2 max-w-3xl">{post.excerpt}</p>
                      <p className="caption mt-2" style={{ color: "var(--graphite)" }}>By {post.author}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          )}

          <p className="body-small mt-8">
            <a href="/blog/rss.xml">RSS feed</a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
