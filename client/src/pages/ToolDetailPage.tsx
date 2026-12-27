import { useMemo } from "react";
import { useLocation, useParams } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ToolDetail } from "@/components/ToolDetail";
import { SEO, generateToolJsonLd } from "@/components/SEO";
import type { Tool, Category } from "@/lib/types";
import { relatedTools as pickRelated } from "@shared/relatedTools";
import { isAcquired, isAgency } from "@/lib/ledger";
import { getToolContent } from "@/lib/content";

import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";

export default function ToolDetailPage() {
  const params = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();

  const tools = toolsData as Tool[];
  const categories = categoriesData as Category[];

  const tool = tools.find((t) => t.slug === params.slug);

  // Acquired products and agencies stay in the list but never lead it.
  const relatedTools = useMemo(
    () => (tool ? pickRelated(tool, tools).sort((a, b) => Number(isAcquired(a) || isAgency(a)) - Number(isAcquired(b) || isAgency(b))) : []),
    [tool, tools],
  );

  if (!tool) {
    return (
      <div className="flex min-h-screen flex-col">
        <SEO title="Tool not found" noindex />
        <Header />
        <main className="flex-1">
          <div className="ix-wrap ix-measure py-20">
            <h1 className="headline-1">This tool isn't in the Index</h1>
            <p className="body mt-4" style={{ color: "var(--graphite)" }}>
              It may have been renamed or removed. <a href="/">Browse all tools</a>.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const category = categories.find((c) => c.id === tool.category);
  const subcategory = category?.subcategories.find((s) => s.id === tool.subcategory);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const breadcrumbsForJsonLd = [
    { name: "Index", url: `${origin}/` },
    ...(category ? [{ name: category.name, url: `${origin}/category/${category.id}` }] : []),
    ...(category && subcategory
      ? [{ name: subcategory.name, url: `${origin}/category/${category.id}/${subcategory.id}` }]
      : []),
    { name: tool.name, url: `${origin}/tools/${tool.slug}` },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title={tool.seoTitle ?? `${tool.name} - ${category?.name || "AI Marketing Tool"}`}
        description={tool.seoDescription ?? (tool.tagline || tool.description.slice(0, 160))}
        keywords={[tool.name, ...tool.useCases, category?.name || "", "AI marketing tool"]}
        ogType="product"
        canonicalUrl={`/tools/${tool.slug}`}
        noindex={tool.addedRecently === true && getToolContent(tool.slug) === null}
        robots="noindex,follow"
        jsonLd={generateToolJsonLd(
          {
            name: tool.name,
            description: tool.description,
            tagline: tool.tagline,
            website: tool.website,
            logo: tool.logo || undefined,
            pricing: tool.pricing,
          },
          breadcrumbsForJsonLd,
        )}
      />
      <Header stage={tool.category} />
      <main className="flex-1">
        <ToolDetail
          tool={tool}
          categories={categories}
          relatedTools={relatedTools}
          onRelatedToolClick={(t) => setLocation(`/tools/${t.slug}`)}
        />
      </main>
      <Footer />
    </div>
  );
}
