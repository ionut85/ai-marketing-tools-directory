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
import { carryFilters, toolInSubcategory } from "@/lib/toolFilters";
import { getSubcategoryContent } from "@/lib/content";
import type { Tool, Category, UseCase } from "@/lib/types";

import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";
import subcategoryDescriptions from "@/data/subcategoryDescriptions.json";
import useCasesData from "@/data/useCases.json";

interface SubcategoryDescription {
  title: string;
  description: string;
  keywords: string[];
}


export default function SubcategoryPage() {
  const params = useParams<{ slug: string; subcategory: string }>();
  const [, setLocation] = useLocation();

  const tools = toolsData as Tool[];
  const categories = categoriesData as Category[];
  const descriptions = subcategoryDescriptions as Record<
    string,
    SubcategoryDescription
  >;

  const category = categories.find((c) => c.id === params.slug);
  const subcategory = category?.subcategories.find(
    (s) => s.id === params.subcategory,
  );
  const meta = descriptions[params.subcategory || ""];


  const subcategoryTools = useMemo(() => {
    if (!category || !subcategory) return [];
    return editorialOrder(tools.filter((tool) => toolInSubcategory(tool, category.id, subcategory.id)));
  }, [tools, category, subcategory]);

  const list = useToolList(subcategoryTools, `${params.slug}/${params.subcategory}`);
  const carry = carryFilters(useSearch());

  const handleToolClick = (tool: Tool) => {
    setLocation(`/tools/${tool.slug}`);
  };

  if (!category || !subcategory) {
    return (
      <div className="flex min-h-screen flex-col">
        <SEO title="Job not found" noindex />
        <Header />
        <NotFoundBody title="This job isn't in the Index" text="It may have been renamed or folded into another job." />
        <Footer />
      </div>
    );
  }

  const title = meta?.title ?? `${subcategory.name} Tools`;
  const description =
    meta?.description ??
    `Browse ${subcategory.name} tools in the ${category.name} category of the AI Marketing Index.`;

  const body = getSubcategoryContent(subcategory.id);

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const toolsForJsonLd = subcategoryTools.map((tool) => ({
    name: tool.name,
    url: `${origin}/tools/${tool.slug}`,
  }));
  const breadcrumbsForJsonLd = [
    { name: "Index", url: `${origin}/` },
    { name: category.name, url: `${origin}/category/${category.id}` },
    { name: subcategory.name, url: `${origin}/category/${category.id}/${subcategory.id}` },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title={title}
        description={description}
        keywords={meta?.keywords}
        canonicalUrl={`/category/${category.id}/${subcategory.id}`}
        jsonLd={generateCategoryJsonLd({
          name: title,
          description,
          tools: toolsForJsonLd,
          breadcrumbs: breadcrumbsForJsonLd,
        })}
      />
      <Header />

      <section style={{ borderBottom: "1px solid var(--rule)" }}>
        <div className="ix-wrap py-12 md:py-16">
          <div>
            <Crumbs
              items={[
                { label: "Index", href: `/${carry}` },
                { label: category.name, href: `/category/${category.id}${carry}`, stage: category.id },
                { label: sentenceCase(subcategory.name) },
              ]}
            />
            <h1 className="headline-1 mt-3" style={{ fontSize: "clamp(32px, 5vw, 44px)" }} data-testid="text-subcategory-title">
              {title}
            </h1>
            <p className="body ix-measure mt-4" style={{ color: "var(--graphite)", fontSize: 17 }} data-testid="text-subcategory-description">
              {description}
            </p>
          </div>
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
            total={subcategoryTools.length}
          />
          <div className="mt-5">
            <ToolGrid tools={list.paginated} categories={categories} onToolClick={handleToolClick} onClear={list.clearAll} scope="job" />
            <Pager page={list.page} totalPages={list.totalPages} onPage={list.setPage} />
          </div>

          {category.subcategories.length > 1 && (
            <nav
              aria-label={`More ${category.name} tools`}
              className="mt-12 pt-6" style={{ borderTop: "1px solid var(--rule-strong)" }}
              data-testid="nav-sibling-subcategories"
            >
              <h2 className="headline-3">More {category.name} tools</h2>
              <div className="ix-chips mt-4">
                {category.subcategories
                  .filter((s) => s.id !== subcategory.id)
                  .map((s) => (
                    <Link
                      key={s.id}
                      href={`/category/${category.id}/${s.id}${carry}`}
                      className="ix-chip"
                    >
                      {sentenceCase(s.name)}
                    </Link>
                  ))}
              </div>
            </nav>
          )}

          {body && (
            <section
              className="ix-measure mt-14 pt-10" style={{ borderTop: "2px solid var(--ink)" }}
              data-testid="section-subcategory-content"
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
