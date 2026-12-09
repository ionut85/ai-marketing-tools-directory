import { useState, useMemo, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar, type Facet } from "@/components/FilterBar";
import { JobIndex } from "@/components/JobIndex";
import { ToolGrid } from "@/components/ToolGrid";
import { Pager } from "@/components/Pager";
import { SEO, generateDirectoryJsonLd } from "@/components/SEO";
import { useDebounce } from "@/hooks/use-debounce";
import { getList, getParam, setParams, useUrlPage } from "@/lib/urlState";
import type { Tool, Category, UseCase, FilterState } from "@/lib/types";

import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";
import useCasesData from "@/data/useCases.json";

const TOOLS_PER_PAGE = 15;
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

const facetValue: Record<Facet, (t: Tool) => string[]> = {
  categories: (t) => [t.category],
  useCases: (t) => t.useCases,
  pricing: (t) => [t.pricing],
  companyType: (t) => [t.companyType],
};

/** True when the tool passes every facet except `skip` (used for live chip counts). */
const passes = (tool: Tool, f: FilterState, skip?: Facet) =>
  (Object.keys(facetValue) as Facet[]).every(
    (facet) => facet === skip || f[facet].length === 0 || facetValue[facet](tool).some((v) => f[facet].includes(v)),
  );

export default function Home() {
  const [, setLocation] = useLocation();
  const searchInput = useRef<HTMLInputElement>(null);
  const [filters, setFilters] = useState<FilterState>(() => ({
    categories: getList("stage"),
    pricing: getList("pricing"),
    useCases: getList("use"),
    companyType: getList("company"),
    search: getParam("search") ?? "",
  }));
  const debouncedSearch = useDebounce(filters.search.trim().toLowerCase(), 300);

  const filterKey = JSON.stringify([filters.categories, filters.pricing, filters.useCases, filters.companyType, debouncedSearch]);
  const [currentPage, setCurrentPage] = useUrlPage(filterKey);

  useEffect(() => {
    if (getParam("focus") === "search") searchInput.current?.focus();
  }, []);

  useEffect(() => {
    setParams({
      stage: filters.categories,
      pricing: filters.pricing,
      use: filters.useCases,
      company: filters.companyType,
      search: debouncedSearch || undefined,
      focus: undefined,
    });
  }, [filterKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const searched = useMemo(() => {
    if (!debouncedSearch) return tools.map((tool) => ({ tool, score: 0 }));
    return tools
      .map((tool) => ({ tool, score: searchScore(tool, debouncedSearch) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [debouncedSearch]);

  const filteredTools = useMemo(() => searched.filter((x) => passes(x.tool, filters)).map((x) => x.tool), [searched, filters]);

  const toolCounts = useMemo(() => {
    const counts = { categories: {}, useCases: {}, pricing: {}, companyType: {} } as Record<Facet, Record<string, number>>;
    for (const facet of Object.keys(facetValue) as Facet[]) {
      for (const { tool } of searched) {
        if (!passes(tool, filters, facet)) continue;
        for (const v of facetValue[facet](tool)) counts[facet][v] = (counts[facet][v] || 0) + 1;
      }
    }
    return counts;
  }, [searched, filters]);

  const totalPages = Math.ceil(filteredTools.length / TOOLS_PER_PAGE);
  const page = Math.min(currentPage, Math.max(1, totalPages));
  const paginatedTools = filteredTools.slice((page - 1) * TOOLS_PER_PAGE, page * TOOLS_PER_PAGE);
  const clearAll = () => setFilters({ categories: [], useCases: [], pricing: [], companyType: [], search: "" });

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
        <div className="ix-wrap grid gap-10 py-10 md:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-start">
          <div>
            <h1 className="display" style={{ fontSize: "clamp(36px, 5vw, 56px)" }} data-testid="text-hero-title">
              AI tools for marketing, sorted by the job they do.
            </h1>
            <p className="body mt-4 max-w-xl" style={{ color: "var(--graphite)", fontSize: 17 }} data-testid="text-hero-subtitle">
              The independent reference for choosing AI in marketing: <span className="ix-tnum">{tools.length}</span> tools,
              each filed under the stage and the job it does, with what it costs.
            </p>
            <div className="mt-6">
              <SearchBar ref={searchInput} value={filters.search} onChange={(search) => setFilters((f) => ({ ...f, search }))} />
            </div>
          </div>
          <div className="hidden lg:block">
            <JobIndex categories={categories} tools={tools} />
          </div>
        </div>
      </section>

      <main className="flex-1">
        <div className="ix-wrap py-6 md:py-8" id="results">
          <h2 className="sr-only">All tools</h2>
          <FilterBar
            categories={categories}
            useCases={useCases}
            filters={filters}
            onFilterChange={setFilters}
            toolCounts={toolCounts}
            showing={filteredTools.length}
            total={tools.length}
          />
          <div className="mt-5">
            <ToolGrid tools={paginatedTools} categories={categories} onToolClick={(tool) => setLocation(`/tools/${tool.slug}`)} onClear={clearAll} />
            <Pager page={page} totalPages={totalPages} onPage={setCurrentPage} />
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
