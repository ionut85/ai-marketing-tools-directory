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
        <div className="ix-wrap py-12">
          <div style={{ maxWidth: "var(--layout-text)" }}>
            <Crumbs items={[{ label: "Index", href: "/" }, { label: "Blog" }]} />
            <h1 className="headline-1 mt-4" style={{ fontSize: "clamp(32px, 5vw, 44px)" }} data-testid="text-blog-title">
              Blog
            </h1>
            <p className="body mt-4" style={{ color: "var(--graphite)" }}>
              Research, comparisons and practical guides on AI marketing tools, from The AI Marketing Index.
            </p>

            {blogPosts.length === 0 ? (
              <p className="body mt-10" data-testid="text-blog-empty">
                No articles yet. In the meantime, <Link href="/">browse the Index</Link>.
              </p>
            ) : (
              <ol className="mt-10 grid list-none gap-0 p-0" data-testid="list-blog-posts">
                {blogPosts.map((post) => (
                  <li key={post.slug} className="py-6" style={{ borderTop: "1px solid var(--rule)" }}>
                    <article>
                      <p className="caption flex flex-wrap gap-x-3 gap-y-1" style={{ color: "var(--graphite)" }}>
                        {post.datePublished && <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time>}
                        {post.category && <span>{post.category}</span>}
                        {post.draft && <span className="field-label uppercase">Draft</span>}
                      </p>
                      <h2 className="headline-3 mt-2">
                        <Link href={`/blog/${post.slug}`} style={{ color: "var(--ink)", textDecoration: "none" }} data-testid={`link-blog-${post.slug}`}>
                          {post.title}
                        </Link>
                      </h2>
                      <p className="body-small mt-2">{post.excerpt}</p>
                      <p className="caption mt-2" style={{ color: "var(--graphite)" }}>By {post.author}</p>
                    </article>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
