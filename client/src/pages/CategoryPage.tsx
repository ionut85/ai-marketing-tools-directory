import { useMemo } from "react";
import { useLocation, useParams, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ToolGrid } from "@/components/ToolGrid";
import { Pager } from "@/components/Pager";
import { Crumbs } from "@/components/StageTabs";
import { useUrlPage } from "@/lib/urlState";
import { sentenceCase } from "@/lib/ledger";
import { Markdown } from "@/components/Markdown";
import { SEO, generateCategoryJsonLd } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { toolInCategory } from "@/lib/toolFilters";
import { getCategoryContent } from "@/lib/content";
import type { Tool, Category } from "@/lib/types";

import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";
import categoryDescriptions from "@/data/categoryDescriptions.json";

interface CategoryDescription {
  title: string;
  description: string;
  longDescription: string;
  keywords: string[];
}

const TOOLS_PER_PAGE = 15;

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();

  const tools = toolsData as Tool[];
  const categories = categoriesData as Category[];
  const descriptions = categoryDescriptions as Record<string, CategoryDescription>;

  const category = categories.find((c) => c.id === params.slug);
  const categoryInfo = descriptions[params.slug || ""];

  const [currentPage, setCurrentPage] = useUrlPage(params.slug);

  const categoryTools = useMemo(() => {
    if (!category) return [];
    return tools.filter((tool) => toolInCategory(tool, category.id));
  }, [tools, category]);

  const paginatedTools = useMemo(() => {
    const startIndex = (currentPage - 1) * TOOLS_PER_PAGE;
    return categoryTools.slice(startIndex, startIndex + TOOLS_PER_PAGE);
  }, [categoryTools, currentPage]);

  const totalPages = Math.ceil(categoryTools.length / TOOLS_PER_PAGE);

  const handleToolClick = (tool: Tool) => {
    setLocation(`/tools/${tool.slug}`);
  };

  if (!category || !categoryInfo) {
    return (
      <div className="flex min-h-screen flex-col">
        <SEO title="Category Not Found" noindex />
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Category Not Found</h1>
            <p className="mt-2 text-muted-foreground">
              The category you're looking for doesn't exist.
            </p>
            <Link href="/">
              <Button variant="outline" className="mt-4">
                Back to Home
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const toolsForJsonLd = categoryTools.slice(0, 10).map((tool) => ({
    name: tool.name,
    url: `${typeof window !== "undefined" ? window.location.origin : ""}/tools/${tool.slug}`,
  }));

  const body = getCategoryContent(category.id);

  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title={categoryInfo.title}
        description={categoryInfo.description}
        keywords={categoryInfo.keywords}
        canonicalUrl={`/category/${category.id}`}
        jsonLd={generateCategoryJsonLd({
          name: categoryInfo.title,
          description: categoryInfo.description,
          tools: toolsForJsonLd,
        })}
      />
      <Header />

      <section style={{ borderBottom: "1px solid var(--rule)" }}>
        <div className="ix-wrap py-12 md:py-16">
          <div>
            <Crumbs items={[{ label: "Index", href: "/" }, { label: category.name, stage: category.id }]} />
            <h1 className="headline-1 mt-3" style={{ fontSize: "clamp(32px, 5vw, 44px)" }} data-testid="text-category-title">
              {categoryInfo.title}
            </h1>
            <p className="body ix-measure mt-4" style={{ color: "var(--graphite)", fontSize: 17 }} data-testid="text-category-description">
              {categoryInfo.longDescription}
            </p>
          </div>
          {category.subcategories.length > 0 && (
            <nav aria-label={`${category.name} jobs`} className="ix-chips mt-6">
              {category.subcategories.map((sub) => (
                <Link key={sub.id} href={`/category/${category.id}/${sub.id}`} className="ix-chip" data-testid={`badge-subcategory-${sub.id}`}>
                  {sentenceCase(sub.name)}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      <main className="flex-1">
        <div className="ix-wrap py-8" id="results">
          <p className="field-label ix-tnum mb-3 uppercase" style={{ color: "var(--graphite)" }} data-testid="text-results-count">{categoryTools.length} tools</p>

          <ToolGrid
            tools={paginatedTools}
            categories={categories}
            onToolClick={handleToolClick}
          />

          <Pager page={currentPage} totalPages={totalPages} onPage={setCurrentPage} />

          {body && (
            <section
              className="ix-measure mt-14 pt-10" style={{ borderTop: "2px solid var(--ink)" }}
              data-testid="section-category-content"
            >
              <Markdown content={body} />
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
