import { useMemo } from "react";
import { useLocation, useParams, useSearch, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ToolGrid } from "@/components/ToolGrid";
import { Pager } from "@/components/Pager";
import { Crumbs } from "@/components/StageTabs";
import { FilterBar } from "@/components/FilterBar";
import { NotFoundBody } from "@/components/NotFoundBody";
import { useToolList } from "@/hooks/use-tool-list";
import { editorialOrder, sentenceCase } from "@/lib/ledger";
import { Markdown } from "@/components/Markdown";
import { SEO, generateCategoryJsonLd } from "@/components/SEO";
import { carryFilters, toolInCategory, toolInSubcategory } from "@/lib/toolFilters";
import { getCategoryContent } from "@/lib/content";
import type { Tool, Category, UseCase } from "@/lib/types";

import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";
import categoryDescriptions from "@/data/categoryDescriptions.json";
import useCasesData from "@/data/useCases.json";

interface CategoryDescription {
  title: string;
  description: string;
  longDescription: string;
  keywords: string[];
}


export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();

  const tools = toolsData as Tool[];
  const categories = categoriesData as Category[];
  const descriptions = categoryDescriptions as Record<string, CategoryDescription>;

  const category = categories.find((c) => c.id === params.slug);
  const categoryInfo = descriptions[params.slug || ""];

  const carry = carryFilters(useSearch());

  const categoryTools = useMemo(() => {
    if (!category) return [];
    return editorialOrder(tools.filter((tool) => toolInCategory(tool, category.id)));
  }, [tools, category]);
  const list = useToolList(categoryTools, params.slug);

  const handleToolClick = (tool: Tool) => {
    setLocation(`/tools/${tool.slug}`);
  };

  if (!category || !categoryInfo) {
    return (
      <div className="flex min-h-screen flex-col">
        <SEO title="Stage not found" noindex />
        <Header />
        <NotFoundBody title="This stage isn't in the Index" text="The Index files tools under Plan, Create, Activate, Measure and General." />
        <Footer />
      </div>
    );
  }

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const toolsForJsonLd = categoryTools.map((tool) => ({
    name: tool.name,
    url: `${origin}/tools/${tool.slug}`,
  }));
  const breadcrumbsForJsonLd = [
    { name: "Index", url: `${origin}/` },
    { name: category.name, url: `${origin}/category/${category.id}` },
  ];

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
          breadcrumbs: breadcrumbsForJsonLd,
        })}
      />
      <Header />

      <section style={{ borderBottom: "1px solid var(--rule)" }}>
        <div className="ix-wrap py-12 md:py-16">
          <div>
            <Crumbs items={[{ label: "Index", href: `/${carry}` }, { label: category.name, stage: category.id }]} />
            <h1 className="headline-1 mt-3" style={{ fontSize: "clamp(32px, 5vw, 44px)" }} data-testid="text-category-title">
              {categoryInfo.title}
            </h1>
            <p className="body ix-measure mt-4" style={{ color: "var(--graphite)", fontSize: 17 }} data-testid="text-category-description">
              {categoryInfo.longDescription}
            </p>
          </div>
          {category.subcategories.length > 0 && (
            <nav aria-label={`${category.name} jobs`} className="ix-chips mt-6">
              {category.subcategories.map((sub) => {
                const n = list.filtered.filter((t) => toolInSubcategory(t, category.id, sub.id)).length;
                return (
                  <Link key={sub.id} href={`/category/${category.id}/${sub.id}${carry}`} className="ix-chip" data-testid={`badge-subcategory-${sub.id}`}>
                    {sentenceCase(sub.name)}
                    <span className="ix-chip__count" aria-label={`, ${n} tools`}>{n}</span>
                  </Link>
                );
              })}
            </nav>
          )}
        </div>
      </section>

      <main className="flex-1">
        <div className="ix-wrap py-8" id="results">
          <FilterBar
            useCases={useCasesData as UseCase[]}
            filters={list.filters}
            onFilterChange={list.setFilters}
            toolCounts={list.counts}
            showing={list.filtered.length}
            total={categoryTools.length}
          />
          <div className="mt-5">
            <ToolGrid tools={list.paginated} categories={categories} onToolClick={handleToolClick} onClear={list.clearAll} scope="stage" />
            <Pager page={list.page} totalPages={list.totalPages} onPage={list.setPage} />
          </div>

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
