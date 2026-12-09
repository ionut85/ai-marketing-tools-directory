import { useState } from "react";
import type { Category, UseCase, FilterState } from "@/lib/types";
import { PRICING_LABELS, COMPANY_LABELS } from "@/lib/ledger";

type Facet = "categories" | "useCases" | "pricing" | "companyType";

interface FilterBarProps {
  categories: Category[];
  useCases: UseCase[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  toolCounts: Record<Facet, Record<string, number>>;
  showing: number;
  total: number;
}

/** Decision fields as chips with counts on a sunken band; chips with no tools are hidden. */
export function FilterBar({ categories, useCases, filters, onFilterChange, toolCounts, showing, total }: FilterBarProps) {
  const [more, setMore] = useState(filters.useCases.length + filters.companyType.length > 0);

  const toggle = (facet: Facet, id: string) => {
    const list = filters[facet];
    onFilterChange({ ...filters, [facet]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] });
  };
  const active = filters.categories.length + filters.useCases.length + filters.pricing.length + filters.companyType.length;

  const row = (label: string, facet: Facet, options: { id: string; name: string }[]) => {
    const shown = options.filter((o) => (toolCounts[facet][o.id] ?? 0) > 0);
    if (shown.length === 0) return null;
    return (
      <div className="flex w-full flex-wrap items-center gap-2" role="group" aria-label={label}>
        <span className="ix-filterbar__label w-24 shrink-0">{label}</span>
        <div className="ix-chips">
          {shown.map((o) => (
            <button
              key={o.id}
              type="button"
              className="ix-chip"
              aria-pressed={filters[facet].includes(o.id)}
              onClick={() => toggle(facet, o.id)}
              data-testid={`chip-${facet}-${o.id}`}
            >
              {o.name}
              <span className="ix-chip__count">{toolCounts[facet][o.id]}</span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const toOptions = (labels: Record<string, string>) => Object.entries(labels).map(([id, name]) => ({ id, name }));

  return (
    <div className="ix-filterbar" data-testid="filter-bar">
      {row("Stage", "categories", [...categories].sort((a, b) => a.order - b.order))}
      {row("Pricing", "pricing", toOptions(PRICING_LABELS))}
      {more && row("Use case", "useCases", useCases)}
      {more && row("Company", "companyType", toOptions(COMPANY_LABELS))}
      <div className="flex w-full flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          <button type="button" className="ix-btn ix-btn--quiet ix-btn--sm" onClick={() => setMore((m) => !m)} aria-expanded={more} data-testid="button-more-filters">
            {more ? "Fewer filters" : "More filters"}
          </button>
          {active > 0 && (
            <button
              type="button"
              className="ix-btn ix-btn--quiet ix-btn--sm"
              onClick={() => onFilterChange({ ...filters, categories: [], useCases: [], pricing: [], companyType: [] })}
              data-testid="button-clear-filters"
            >
              Clear {active} {active === 1 ? "filter" : "filters"}
            </button>
          )}
        </div>
        <p className="field-label ix-tnum" style={{ color: "var(--graphite)", margin: 0 }} data-testid="text-results-count">
          {showing === total ? `${total} tools` : `${showing} of ${total} tools`}
        </p>
      </div>
    </div>
  );
}
