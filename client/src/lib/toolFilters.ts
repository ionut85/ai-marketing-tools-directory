import type { Tool } from "./types";

/**
 * Tool membership helpers that honor `secondaryCategories`. A tool's primary
 * `category` / `subcategory` is its canonical home, but a tool may also be
 * cross-listed into other views (e.g. an AI Assistant that also executes in
 * Activate). Listing / filter surfaces should use these so cross-listed tools
 * appear in every place they belong, while the detail page and canonical URL
 * stay tied to the primary.
 */

export function toolInCategory(tool: Tool, categoryId: string): boolean {
  if (tool.category === categoryId) return true;
  return (tool.secondaryCategories ?? []).some((s) => s.category === categoryId);
}

export function toolInSubcategory(
  tool: Tool,
  categoryId: string,
  subcategoryId: string,
): boolean {
  if (tool.category === categoryId && tool.subcategory === subcategoryId) {
    return true;
  }
  return (tool.secondaryCategories ?? []).some(
    (s) => s.category === categoryId && s.subcategory === subcategoryId,
  );
}

/** Facets a reader filters by. Stage and job are places (pages), not facets. */
export type Facet = "useCases" | "pricing" | "companyType";

export const facetValue: Record<Facet, (t: Tool) => string[]> = {
  useCases: (t) => t.useCases,
  pricing: (t) => [t.pricing],
  companyType: (t) => [t.companyType],
};

/** URL keys for each filter; the same keys on every list page so filters follow the reader. */
export const FILTER_PARAMS = { pricing: "pricing", useCases: "use", companyType: "company", reviewed: "reviewed" } as const;

/** The filter part of a query string, to carry onto links between stage and job pages. */
export function carryFilters(search: string): string {
  const from = new URLSearchParams(search);
  const kept = new URLSearchParams();
  for (const key of Object.values(FILTER_PARAMS)) {
    const v = from.get(key);
    if (v) kept.set(key, v);
  }
  const q = kept.toString();
  return q ? `?${q}` : "";
}
