import { Link, useParams } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Markdown } from "@/components/Markdown";
import { SEO } from "@/components/SEO";
import { Crumbs } from "@/components/StageTabs";
import NotFound from "@/pages/not-found";
import { getBlogPost, relatedToolsFor } from "@/lib/blog";
import { formatBlogDate, tableOfContents } from "@shared/blog";

const PUBLISHER = { "@type": "Organization", "@id": "https://hypd.ai/#organization", name: "HYPD", url: "https://hypd.ai" };

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = getBlogPost(slug);
  if (!post) return <NotFound />;

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const url = `${origin}/blog/${post.slug}`;
  const toc = tableOfContents(post.body);
  const related = relatedToolsFor(post);
  const image = post.coverImage ? (post.coverImage.startsWith("http") ? post.coverImage : `${origin}${post.coverImage}`) : `${origin}/brand/share.png`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image,
        datePublished: post.datePublished,
        dateModified: post.dateUpdated || post.datePublished,
        author: { "@type": post.author === "The AI Marketing Index" ? "Organization" : "Person", name: post.author },
        publisher: PUBLISHER,
        ...(post.category ? { articleSection: post.category } : {}),
        ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Index", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${origin}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title={post.title}
        description={post.description}
        keywords={post.tags}
        ogType="article"
        canonicalUrl={`/blog/${post.slug}`}
        jsonLd={jsonLd}
        noindex={post.draft}
      />
      <Header />
      <main className="flex-1">
        <div className="ix-wrap py-12">
          <article style={{ maxWidth: "var(--layout-text)" }} className="min-w-0">
            <Crumbs items={[{ label: "Index", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />
            {post.draft && (
              <p className="field-label mt-4 uppercase" data-testid="text-blog-draft">Draft: visible on preview only, not published</p>
            )}
            {post.category && <p className="field-label mt-4 uppercase" style={{ color: "var(--graphite)" }}>{post.category}</p>}
            <h1 className="headline-1 mt-3" style={{ fontSize: "clamp(32px, 5vw, 44px)", overflowWrap: "anywhere" }} data-testid="text-blog-post-title">
              {post.title}
            </h1>
            {post.description && <p className="body mt-4" style={{ color: "var(--graphite)" }}>{post.description}</p>}
            <p className="caption mt-4 flex flex-wrap gap-x-3 gap-y-1" style={{ color: "var(--graphite)" }} data-testid="text-blog-byline">
              <span>By {post.author}</span>
              {post.datePublished && <span>Published <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time></span>}
              {post.dateUpdated && post.dateUpdated !== post.datePublished && (
                <span>Updated <time dateTime={post.dateUpdated}>{formatBlogDate(post.dateUpdated)}</time></span>
              )}
            </p>
            {post.lastReviewed && (
              <p className="caption mt-1" style={{ color: "var(--graphite)" }} data-testid="text-blog-reviewed">
                Last reviewed <time dateTime={post.lastReviewed}>{formatBlogDate(post.lastReviewed)}</time>
              </p>
            )}

            {post.coverImage && (
              <img src={post.coverImage} alt="" className="mt-8 h-auto w-full" style={{ borderRadius: "var(--radius-lg)" }} loading="lazy" />
            )}

            {toc.length > 1 && (
              <nav aria-label="Table of contents" className="mt-8 p-5" style={{ background: "var(--surface)", border: "1px solid var(--rule)", borderRadius: "var(--radius-lg)" }} data-testid="nav-blog-toc">
                <p className="field-label uppercase" style={{ color: "var(--graphite)" }}>Contents</p>
                <ol className="mt-2 grid gap-1.5 pl-5">
                  {toc.map((item) => (
                    <li key={item.id} className="body-small">
                      <a href={`#${item.id}`}>{item.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <Markdown content={post.body} headingIds={toc.map((t) => t.id)} className="mt-8 text-[17px]" />

            {related.length > 0 && (
              <section className="mt-12" data-testid="section-blog-related-tools">
                <h2 className="headline-3 pb-3" style={{ borderBottom: "2px solid var(--ink)" }}>Related tools</h2>
                <ul className="m-0 grid list-none gap-0 p-0">
                  {related.map((t) => (
                    <li key={t.slug} className="py-3" style={{ borderBottom: "1px solid var(--rule)" }}>
                      <Link href={`/tools/${t.slug}`} className="body">{t.name}</Link>
                      {t.tagline && <span className="body-small" style={{ color: "var(--graphite)" }}> · {t.tagline}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {post.sources.length > 0 && (
              <section className="mt-12" data-testid="section-blog-sources">
                <h2 className="headline-3 pb-3" style={{ borderBottom: "2px solid var(--ink)" }}>Sources</h2>
                <ul className="mt-3 grid gap-1.5 pl-5">
                  {post.sources.map((s) => (
                    <li key={s.url} className="body-small" style={{ overflowWrap: "anywhere" }}>
                      <a href={s.url} {...(s.url.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })}>{s.title}</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <p className="body-small mt-12">
              <Link href="/blog">← All blog posts</Link>
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
