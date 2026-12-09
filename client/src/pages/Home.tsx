import { useState, useMemo, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { ToolGrid } from "@/components/ToolGrid";
import { Pager } from "@/components/Pager";
import { SEO, generateDirectoryJsonLd } from "@/components/SEO";
import { useDebounce } from "@/hooks/use-debounce";
import type { Tool, Category, UseCase, FilterState } from "@/lib/types";

import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";
import useCasesData from "@/data/useCases.json";

const TOOLS_PER_PAGE = 15;

export default function Home() {
  const [, setLocation] = useLocation();
  const [currentPage, setCurrentPage] = useState(1);
  const searchInput = useRef<HTMLInputElement>(null);
  // ?search= comes from the header search form and the WebSite SearchAction in the JSON-LD.
  const [filters, setFilters] = useState<FilterState>(() => ({
    categories: [],
    useCases: [],
    pricing: [],
    companyType: [],
    search: typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("search") ?? "" : "",
  }));

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("focus")) searchInput.current?.focus();
  }, []);

  const tools = toolsData as Tool[];
  const categories = categoriesData as Category[];
  const useCases = useCasesData as UseCase[];

  const debouncedSearch = useDebounce(filters.search, 300);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters.categories, filters.useCases, filters.pricing, filters.companyType, debouncedSearch]);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      if (filters.categories.length > 0 && !filters.categories.includes(tool.category)) return false;
      if (filters.useCases.length > 0 && !filters.useCases.some((uc) => tool.useCases.includes(uc))) return false;
      if (filters.pricing.length > 0 && !filters.pricing.includes(tool.pricing)) return false;
      if (filters.companyType.length > 0 && !filters.companyType.includes(tool.companyType)) return false;

      if (debouncedSearch) {
        const q = debouncedSearch.toLowerCase();
        const hit =
          tool.name.toLowerCase().includes(q) ||
          tool.tagline.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.category.toLowerCase().includes(q) ||
          tool.useCases.some((uc) => uc.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [tools, filters.categories, filters.useCases, filters.pricing, filters.companyType, debouncedSearch]);

  const paginatedTools = useMemo(() => {
    const startIndex = (currentPage - 1) * TOOLS_PER_PAGE;
    return filteredTools.slice(startIndex, startIndex + TOOLS_PER_PAGE);
  }, [filteredTools, currentPage]);

  const totalPages = Math.ceil(filteredTools.length / TOOLS_PER_PAGE);

  const toolCounts = useMemo(() => {
    const counts = { categories: {}, useCases: {}, pricing: {}, companyType: {} } as Record<
      "categories" | "useCases" | "pricing" | "companyType",
      Record<string, number>
    >;
    const bump = (m: Record<string, number>, k: string) => (m[k] = (m[k] || 0) + 1);
    tools.forEach((tool) => {
      bump(counts.categories, tool.category);
      tool.useCases.forEach((uc) => bump(counts.useCases, uc));
      bump(counts.pricing, tool.pricing);
      bump(counts.companyType, tool.companyType);
    });
    return counts;
  }, [tools]);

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
        <div className="ix-wrap py-14 md:py-20">
          <p className="kicker uppercase" style={{ color: "var(--graphite)" }}>
            The Index · <span className="ix-tnum">{tools.length}</span> tools · Four stages
          </p>
          <h1 className="display mt-4 max-w-3xl" style={{ fontSize: "clamp(40px, 7vw, 64px)" }} data-testid="text-hero-title">
            AI tools for marketing, sorted by the job they do.
          </h1>
          <p className="body mt-5 max-w-xl" style={{ color: "var(--graphite)", fontSize: 17 }} data-testid="text-hero-subtitle">
            The independent reference for choosing AI in marketing: what each tool does, what it costs and where it
            fits, filed under plan, create, activate or measure.
          </p>
          <div className="mt-8">
            <SearchBar ref={searchInput} value={filters.search} onChange={(search) => setFilters((f) => ({ ...f, search }))} />
          </div>
        </div>
      </section>

      <main className="flex-1">
        <div className="ix-wrap py-8">
          <FilterBar
            categories={categories}
            useCases={useCases}
            filters={filters}
            onFilterChange={setFilters}
            toolCounts={toolCounts}
            showing={filteredTools.length}
            total={tools.length}
          />
          <div className="mt-6">
            <ToolGrid tools={paginatedTools} categories={categories} onToolClick={(tool) => setLocation(`/tools/${tool.slug}`)} />
            <Pager page={currentPage} totalPages={totalPages} onPage={setCurrentPage} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
