import { useEffect, useMemo, useState } from "react";
import { useDebounce } from "@/hooks/use-debounce";
import { getList, getParam, setParams, useUrlPage } from "@/lib/urlState";
import { isReviewed } from "@/lib/ledger";
import { facetValue, type Facet } from "@/lib/toolFilters";
import type { FilterState, Tool } from "@/lib/types";

const PER_PAGE = 15;
export type Counts = Record<Facet | "reviewed", Record<string, number>>;

/** True when the tool passes every filter except `skip` (used for live chip counts). */
const passes = (tool: Tool, f: FilterState, skip?: Facet | "reviewed") =>
  (skip === "reviewed" || !f.reviewed || isReviewed(tool)) &&
  (Object.keys(facetValue) as Facet[]).every(
    (facet) => facet === skip || f[facet].length === 0 || facetValue[facet](tool).some((v) => f[facet].includes(v)),
  );

/**
 * One list model for home, stage and job pages: the same filters, read from and written to the same URL keys,
 * with live counts and a page number that resets when the filters or the place change.
 * `pool` arrives in display order; `score` (home only) ranks search hits.
 */
export function useToolList(pool: Tool[], scope: string, score?: (tool: Tool, q: string) => number) {
  const [filters, setFilters] = useState<FilterState>(() => ({
    pricing: getList("pricing"),
    useCases: getList("use"),
    companyType: getList("company"),
    reviewed: getParam("reviewed") === "1",
    search: getParam("search") ?? "",
  }));
  const q = useDebounce(filters.search.trim().toLowerCase(), 300);
  const key = JSON.stringify([filters.pricing, filters.useCases, filters.companyType, filters.reviewed, q]);
  const [currentPage, setPage] = useUrlPage(scope + key);

  useEffect(() => {
    setParams({
      pricing: filters.pricing,
      use: filters.useCases,
      company: filters.companyType,
      reviewed: filters.reviewed ? "1" : undefined,
      search: q || undefined,
      focus: undefined,
    });
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const searched = useMemo(() => {
    if (!q || !score) return pool;
    return pool
      .map((tool) => ({ tool, s: score(tool, q) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((x) => x.tool);
  }, [pool, q, score]);

  const filtered = useMemo(() => searched.filter((t) => passes(t, filters)), [searched, filters]);

  const counts = useMemo(() => {
    const c: Counts = { useCases: {}, pricing: {}, companyType: {}, reviewed: {} };
    for (const tool of searched) {
      for (const facet of Object.keys(facetValue) as Facet[]) {
        if (passes(tool, filters, facet)) for (const v of facetValue[facet](tool)) c[facet][v] = (c[facet][v] || 0) + 1;
      }
      if (isReviewed(tool) && passes(tool, filters, "reviewed")) c.reviewed.yes = (c.reviewed.yes || 0) + 1;
    }
    return c;
  }, [searched, filters]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const page = Math.min(currentPage, Math.max(1, totalPages));
  return {
    filters,
    setFilters,
    q,
    filtered,
    counts,
    page,
    setPage,
    totalPages,
    paginated: filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    active: filters.pricing.length + filters.useCases.length + filters.companyType.length + (filters.reviewed ? 1 : 0),
    clearAll: () => setFilters({ useCases: [], pricing: [], companyType: [], reviewed: false, search: "" }),
  };
}
