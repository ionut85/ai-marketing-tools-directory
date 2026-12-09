import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Category, UseCase, FilterState } from "@/lib/types";
import { PRICING_LABELS, COMPANY_LABELS, sentenceCase } from "@/lib/ledger";

export type Facet = "categories" | "useCases" | "pricing" | "companyType";

interface FilterBarProps {
  categories: Category[];
  useCases: UseCase[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  /** Counts for each option given the other active filters. */
  toolCounts: Record<Facet, Record<string, number>>;
  showing: number;
  total: number;
}

// "Not stated" is a gap in the data, not a choice a reader filters for.
const pricingOptions = Object.entries(PRICING_LABELS)
  .filter(([id]) => id !== "unknown")
  .map(([id, name]) => ({ id, name }));
const companyOptions = Object.entries(COMPANY_LABELS).map(([id, name]) => ({ id, name }));

/** Decision fields as chips with live counts on a sunken band; on phones the same rows open in a sheet. */
export function FilterBar({ categories, useCases, filters, onFilterChange, toolCounts, showing, total }: FilterBarProps) {
  const [more, setMore] = useState(filters.useCases.length + filters.companyType.length > 0);
  const active = filters.categories.length + filters.useCases.length + filters.pricing.length + filters.companyType.length;

  const toggle = (facet: Facet, id: string) => {
    const list = filters[facet];
    onFilterChange({ ...filters, [facet]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] });
  };
  const clear = () => onFilterChange({ ...filters, categories: [], useCases: [], pricing: [], companyType: [] });

  const stageOptions = [...categories]
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ id: c.id, name: c.id === "general" ? "General (all stages)" : c.name }));

  const row = (label: string, facet: Facet, options: { id: string; name: string }[]) => {
    const shown = options.filter((o) => (toolCounts[facet][o.id] ?? 0) > 0 || filters[facet].includes(o.id));
    if (shown.length === 0) return null;
    return (
      <div className="flex w-full flex-wrap items-center gap-2" role="group" aria-label={label}>
        <span className="ix-filterbar__label w-24 shrink-0">{label}</span>
        <div className="ix-chips">
          {shown.map((o) => {
            const n = toolCounts[facet][o.id] ?? 0;
            return (
              <button
                key={o.id}
                type="button"
                className="ix-chip"
                aria-pressed={filters[facet].includes(o.id)}
                aria-label={`${o.name}, ${n} ${n === 1 ? "tool" : "tools"}`}
                onClick={() => toggle(facet, o.id)}
                data-testid={`chip-${facet}-${o.id}`}
              >
                {o.name}
                <span className="ix-chip__count" aria-hidden="true">{n}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const rows = (all: boolean) => (
    <>
      {row("Stage", "categories", stageOptions)}
      {row("Pricing", "pricing", pricingOptions)}
      {all && row("Use case", "useCases", useCases.map((u) => ({ id: u.id, name: sentenceCase(u.name) })))}
      {all && row("Company", "companyType", companyOptions)}
    </>
  );

  const count = (
    <p className="field-label ix-tnum m-0" style={{ color: "var(--graphite)" }} role="status" aria-live="polite" data-testid="text-results-count">
      {showing === total ? `${total} tools` : `${showing} of ${total} tools`}
    </p>
  );
  const clearButton = active > 0 && (
    <button type="button" className="ix-btn ix-btn--quiet ix-btn--sm" onClick={clear} data-testid="button-clear-filters">
      Clear {active} {active === 1 ? "filter" : "filters"}
    </button>
  );

  return (
    <>
      <div className="ix-filterbar hidden md:flex" data-testid="filter-bar">
        {rows(more)}
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1">
            <button type="button" className="ix-btn ix-btn--quiet ix-btn--sm" onClick={() => setMore((m) => !m)} aria-expanded={more} data-testid="button-more-filters">
              {more ? "Fewer filters" : "More filters"}
            </button>
            {clearButton}
          </div>
          {count}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <button type="button" className="ix-btn ix-btn--secondary" data-testid="button-open-filters">
              <SlidersHorizontal size={16} strokeWidth={1.5} aria-hidden="true" />
              Filters{active > 0 ? ` (${active})` : ""}
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="ix-sheet max-h-[85vh] overflow-y-auto">
            <SheetTitle className="headline-3">Filter tools</SheetTitle>
            <div className="mt-4 grid gap-4">{rows(true)}</div>
            <div className="mt-6 flex items-center justify-between gap-3">
              {clearButton || <span />}
              {count}
            </div>
          </SheetContent>
        </Sheet>
        {count}
      </div>
    </>
  );
}
