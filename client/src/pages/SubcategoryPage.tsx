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
import { toolInSubcategory } from "@/lib/toolFilters";
import { getSubcategoryContent } from "@/lib/content";
import type { Tool, Category } from "@/lib/types";

import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";
import subcategoryDescriptions from "@/data/subcategoryDescriptions.json";

interface SubcategoryDescription {
  title: string;
  description: string;
  keywords: string[];
}

const TOOLS_PER_PAGE = 15;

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

  const [currentPage, setCurrentPage] = useUrlPage(`${params.slug}/${params.subcategory}`);

  const subcategoryTools = useMemo(() => {
    if (!category || !subcategory) return [];
    return tools.filter((tool) =>
      toolInSubcategory(tool, category.id, subcategory.id),
    );
  }, [tools, category, subcategory]);

  const paginatedTools = useMemo(() => {
    const startIndex = (currentPage - 1) * TOOLS_PER_PAGE;
    return subcategoryTools.slice(startIndex, startIndex + TOOLS_PER_PAGE);
  }, [subcategoryTools, currentPage]);

  const totalPages = Math.ceil(subcategoryTools.length / TOOLS_PER_PAGE);

  const handleToolClick = (tool: Tool) => {
    setLocation(`/tools/${tool.slug}`);
  };

  if (!category || !subcategory) {
    return (
      <div className="flex min-h-screen flex-col">
        <SEO title="Subcategory Not Found" noindex />
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Subcategory Not Found</h1>
            <p className="mt-2 text-muted-foreground">
              The subcategory you're looking for doesn't exist.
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

  const title = meta?.title ?? `${subcategory.name} Tools`;
  const description =
    meta?.description ??
    `Browse ${subcategory.name} tools in the ${category.name} category of the AI Marketing Index.`;

  const body = getSubcategoryContent(subcategory.id);

  const toolsForJsonLd = subcategoryTools.slice(0, 10).map((tool) => ({
    name: tool.name,
    url: `${typeof window !== "undefined" ? window.location.origin : ""}/tools/${tool.slug}`,
  }));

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
        })}
      />
      <Header />

      <section style={{ borderBottom: "1px solid var(--rule)" }}>
        <div className="ix-wrap py-12 md:py-16">
          <div>
            <Crumbs
              items={[
                { label: "Index", href: "/" },
                { label: category.name, href: `/category/${category.id}`, stage: category.id },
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
          <p className="field-label ix-tnum mb-3 uppercase" style={{ color: "var(--graphite)" }} data-testid="text-results-count">{subcategoryTools.length} tools</p>

          <ToolGrid
            tools={paginatedTools}
            categories={categories}
            onToolClick={handleToolClick}
          />

          <Pager page={currentPage} totalPages={totalPages} onPage={setCurrentPage} />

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
                      href={`/category/${category.id}/${s.id}`}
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
