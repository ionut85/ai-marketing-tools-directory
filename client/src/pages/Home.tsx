import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { HeroIndex } from "@/components/HeroIndex";
import { JobIndex } from "@/components/JobIndex";
import { ToolGrid } from "@/components/ToolGrid";
import { ToolLogo } from "@/components/LogoFallback";
import { PublisherBadge } from "@/components/PublisherBadge";
import { Pager } from "@/components/Pager";
import { SEO, generateDirectoryJsonLd } from "@/components/SEO";
import { useToolList } from "@/hooks/use-tool-list";
import { getList, getParam } from "@/lib/urlState";
import { displayName, editorialOrder, homepageOrder, isFeatured, pricingLabel, sentenceCase } from "@/lib/ledger";
import type { Tool, Category, UseCase } from "@/lib/types";

import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";
import useCasesData from "@/data/useCases.json";

const tools = toolsData as Tool[];
const categories = categoriesData as Category[];
const useCases = useCasesData as UseCase[];

const jobName = new Map(
  categories.flatMap((c) => c.subcategories.map((s) => [`${c.id}/${s.id}`, s.name.toLowerCase()] as const)),
);

/** Name hits first, then the job or use case, then the tagline, then the long description. */
function searchScore(tool: Tool, q: string) {
  const name = tool.name.toLowerCase();
  if (name.startsWith(q)) return 5;
  if (name.includes(q)) return 4;
  if ((jobName.get(`${tool.category}/${tool.subcategory}`) ?? "").includes(q) || tool.category.includes(q)) return 3.5;
  if (tool.useCases.some((u) => u.includes(q))) return 3;
  if (tool.tagline.toLowerCase().includes(q)) return 2;
  if (tool.description.toLowerCase().includes(q)) return 1;
  return 0;
}

const ordered = editorialOrder(tools);
const featuredTools = ordered.filter(isFeatured);

export default function Home() {
  const [, setLocation] = useLocation();
  const searchInput = useRef<HTMLInputElement>(null);
  const [focusOnLoad] = useState(() => getParam("focus") === "search");
  // The main list follows the homepage order (a `homeFirst` tool first); the hero index keeps the editorial order.
  const list = useToolList(homepageOrder(ordered), "home", searchScore);
  const { filters, setFilters } = list;

  useEffect(() => {
    if (focusOnLoad) searchInput.current?.focus();
    // Old links filtered home by stage; a stage is now its own page, so send them there with the other filters.
    const stage = getList("stage");
    if (stage.length === 1) {
      const rest = new URLSearchParams(window.location.search);
      rest.delete("stage");
      const q = rest.toString();
      setLocation(`/category/${stage[0]}${q ? `?${q}` : ""}`, { replace: true });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title="AI tools for marketing, by stage"
        description="The AI Marketing Index: the independent reference for choosing AI in marketing. Browse tools to plan, create, activate and measure campaigns."
        keywords={["AI marketing tools", "marketing automation", "AI advertising", "marketing analytics", "creative AI"]}
        canonicalUrl="/"
        jsonLd={generateDirectoryJsonLd()}
      />
      <Header />

      <section className="ix-glow" style={{ borderBottom: "1px solid var(--rule)" }}>
        <div className="ix-wrap py-8 lg:py-10">
          <div className="grid gap-x-8 gap-y-4 lg:grid-cols-2 lg:items-end">
            <h1 className="display" style={{ fontSize: "clamp(36px, 5vw, 64px)", textWrap: "balance" }} data-testid="text-hero-title">
              AI tools for marketing, sorted by the job they do.
            </h1>
            <div>
              <p className="body max-w-xl" style={{ color: "var(--graphite)", fontSize: 17 }} data-testid="text-hero-subtitle">
                The independent reference for choosing AI in marketing: <span className="ix-tnum">{tools.length}</span> tools,
                each filed under the stage and the job it does, and how it's priced.
              </p>
              <div className="mt-5 max-w-[560px] lg:max-w-none">
                <SearchBar ref={searchInput} value={filters.search} onChange={(search) => setFilters((f) => ({ ...f, search }))} />
              </div>
            </div>
          </div>
          {/* Searching hides the index so the results move up under the search box. */}
          {!list.q && <HeroIndex categories={categories} tools={ordered} />}
        </div>
      </section>

      <main className="flex-1">
        {featuredTools.length > 0 && !list.q && (
          <section
            className="ix-wrap pt-8 pb-2"
            aria-labelledby="featured-heading"
            data-testid="section-featured-tools"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3" style={{ borderBottom: "2px solid var(--ink)" }}>
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent-fill)", display: "inline-block" }}
                />
                <h2 id="featured-heading" className="headline-3">Featured tools</h2>
              </div>
              <Link href="/submit" className="field-label uppercase" style={{ textDecoration: "none" }}>
                Get featured →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredTools.map((tool) => {
                const category = categories.find((c) => c.id === tool.category);
                const subcategory = category?.subcategories.find((s) => s.id === tool.subcategory);
                return (
                  <article
                    key={tool.id}
                    className="flex min-w-0 cursor-pointer flex-col justify-between gap-3 p-4 transition-colors"
                    style={{
                      background: "var(--surface-raised)",
                      border: "1px solid var(--rule-strong)",
                      borderRadius: "var(--radius-md)",
                    }}
                    onClick={() => setLocation(`/tools/${tool.slug}`)}
                    data-testid={`card-featured-${tool.slug}`}
                  >
                    <div className="flex items-start gap-3">
                      <ToolLogo tool={tool} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Link
                            href={`/tools/${tool.slug}`}
                            className="tool-name hover:underline"
                            style={{ color: "var(--ink)", textDecoration: "none" }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {displayName(tool)}
                          </Link>
                          <span className="ix-tag ix-tag--featured" style={{ marginLeft: 0 }}>Featured</span>
                          <PublisherBadge tool={tool} />
                        </div>
                        <div className="caption uppercase mt-0.5" style={{ color: "var(--graphite)", letterSpacing: "0.04em" }}>
                          <span style={{ color: category && category.id !== "general" ? `var(--stage-${category.id})` : undefined }}>
                            {category?.name}
                            {subcategory ? " · " : ""}
                          </span>
                          {subcategory ? sentenceCase(subcategory.name) : ""}
                        </div>
                      </div>
                    </div>
                    <p className="body-small line-clamp-2" style={{ color: "var(--graphite)" }}>
                      {tool.tagline}
                    </p>
                    <div className="flex items-center justify-between pt-2" style={{ borderTop: "1px solid var(--rule)" }}>
                      <span className="caption ix-tnum" style={{ color: "var(--ink)" }}>
                        {tool.priceFrom ? `${tool.priceFrom} · ${pricingLabel(tool.pricing)}` : pricingLabel(tool.pricing)}
                      </span>
                      <span className="field-label uppercase" style={{ color: "var(--link)" }}>View →</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        <div className="ix-wrap py-6 md:py-8" id="results">
          <h2 className="sr-only">All tools</h2>
          <FilterBar
            useCases={useCases}
            filters={filters}
            onFilterChange={setFilters}
            toolCounts={list.counts}
            showing={list.filtered.length}
            total={tools.length}
          />
          <div className="mt-5">
            <ToolGrid tools={list.paginated} categories={categories} onToolClick={(tool) => setLocation(`/tools/${tool.slug}`)} onClear={list.clearAll} />
            <Pager page={list.page} totalPages={list.totalPages} onPage={list.setPage} />
          </div>
        </div>
        <div className="ix-wrap pb-12 lg:hidden">
          <h2 className="headline-3 mb-4">Browse by job</h2>
          <JobIndex categories={categories} tools={tools} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
