import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { UseCase, FilterState } from "@/lib/types";
import type { Facet } from "@/lib/toolFilters";
import type { Counts } from "@/hooks/use-tool-list";
import { PRICING_LABELS, COMPANY_LABELS, sentenceCase } from "@/lib/ledger";

interface FilterBarProps {
  useCases: UseCase[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  /** Counts for each option given the other active filters. */
  toolCounts: Counts;
  showing: number;
  total: number;
}

// "Not stated" is a gap in the data, not a choice a reader filters for.
const pricingOptions = Object.entries(PRICING_LABELS)
  .filter(([id]) => id !== "unknown" && id !== "paid")
  .map(([id, name]) => ({ id, name }));
const companyOptions = Object.entries(COMPANY_LABELS).map(([id, name]) => ({ id, name }));

/** On desktop, bring the list up under the filters when a change would otherwise land below the fold. */
function revealResults() {
  requestAnimationFrame(() => {
    const first = document.querySelector("#results article, #results [data-testid='text-no-results']");
    if (!first || first.getBoundingClientRect().top < window.innerHeight - 120) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("results")?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  });
}

/** Decision fields as chips with live counts on a sunken band; on phones the same rows open in a sheet. */
export function FilterBar({ useCases, filters, onFilterChange, toolCounts, showing, total }: FilterBarProps) {
  const [more, setMore] = useState(filters.useCases.length + filters.companyType.length > 0);
  const useCaseOptions = useCases.map((u) => ({ id: u.id, name: sentenceCase(u.name) }));
  const names: Record<Facet, { id: string; name: string }[]> = { pricing: pricingOptions, useCases: useCaseOptions, companyType: companyOptions };
  const activeChips = [
    ...(filters.reviewed ? [{ facet: "reviewed" as const, id: "yes", name: "Reviewed" }] : []),
    ...(["pricing", "useCases", "companyType"] as Facet[]).flatMap((facet) =>
      filters[facet].map((id) => ({ facet, id, name: names[facet].find((o) => o.id === id)?.name ?? id })),
    ),
  ];
  const active = activeChips.length;

  const change = (next: FilterState, desktop: boolean) => {
    onFilterChange(next);
    if (desktop) revealResults();
  };
  const toggle = (facet: Facet, id: string, desktop: boolean) => {
    const list = filters[facet];
    change({ ...filters, [facet]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] }, desktop);
  };
  const remove = (facet: Facet | "reviewed", id: string) =>
    facet === "reviewed" ? onFilterChange({ ...filters, reviewed: false }) : toggle(facet, id, false);
  const clear = () => onFilterChange({ ...filters, useCases: [], pricing: [], companyType: [], reviewed: false });

  const chip = (key: string, label: string, n: number, pressed: boolean, onClick: () => void, testid: string) => (
    <button
      key={key}
      type="button"
      className="ix-chip"
      aria-pressed={pressed}
      aria-label={`${label}, ${n} ${n === 1 ? "tool" : "tools"}`}
      onClick={onClick}
      data-testid={testid}
    >
      {label}
      <span className="ix-chip__count" aria-hidden="true">{n}</span>
    </button>
  );

  const row = (label: string, facet: Facet, options: { id: string; name: string }[], desktop: boolean) => {
    const shown = options.filter((o) => (toolCounts[facet][o.id] ?? 0) > 0 || filters[facet].includes(o.id));
    if (shown.length === 0) return null;
    return (
      <div className={`flex flex-wrap items-center gap-2 ${desktop && facet === "pricing" ? "" : "w-full"}`} role="group" aria-label={label}>
        <span className="ix-filterbar__label w-20 shrink-0">{label}</span>
        <div className="ix-chips">
          {shown.map((o) =>
            chip(o.id, o.name, toolCounts[facet][o.id] ?? 0, filters[facet].includes(o.id), () => toggle(facet, o.id, desktop), `chip-${facet}-${o.id}`),
          )}
        </div>
      </div>
    );
  };

  const reviewedCount = toolCounts.reviewed.yes ?? 0;
  const reviewedChip = (desktop: boolean) =>
    (reviewedCount > 0 || filters.reviewed) &&
    chip("reviewed", "Reviewed only", reviewedCount, filters.reviewed, () => change({ ...filters, reviewed: !filters.reviewed }, desktop), "chip-reviewed");

  const moreToggle = (
    <button type="button" className="ix-btn ix-btn--quiet ix-btn--sm" onClick={() => setMore((m) => !m)} aria-expanded={more} data-testid="button-more-filters">
      {more ? "Fewer filters" : "More filters"}
    </button>
  );
  const count = (
    <p className="field-label ix-tnum m-0" style={{ color: "var(--graphite)" }} role="status" aria-live="polite" data-testid="text-results-count">
      {showing === total ? (
        `${total} tools`
      ) : (
        <>
          {showing} of {total}
          <span className="sr-only"> tools</span>
        </>
      )}
    </p>
  );
  const clearButton = active > 0 && (
    <button type="button" className="ix-btn ix-btn--quiet ix-btn--sm" onClick={clear} aria-label={`Clear ${active} ${active === 1 ? "filter" : "filters"}`} data-testid="button-clear-filters">
      Clear
    </button>
  );

  return (
    <>
      <div className="ix-filterbar hidden md:flex" data-testid="filter-bar">
        {row("Pricing", "pricing", pricingOptions, true)}
        {/* Shares the pricing line when there is room, and drops below it as one group when there isn't. */}
        <div className="flex grow flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {reviewedChip(true)}
            {moreToggle}
            {clearButton}
          </div>
          {count}
        </div>
        {more && row("Capability", "useCases", useCaseOptions, true)}
        {more && row("Company", "companyType", companyOptions, true)}
      </div>

      <div className="md:hidden">
        <div className="flex items-center justify-between gap-3">
          <Sheet onOpenChange={(open) => !open && document.getElementById("results")?.scrollIntoView({ block: "start" })}>
            <SheetTrigger asChild>
              <button type="button" className="ix-btn ix-btn--secondary" data-testid="button-open-filters">
                <SlidersHorizontal size={16} strokeWidth={1.5} aria-hidden="true" />
                Filters{active > 0 ? ` (${active})` : ""}
              </button>
            </SheetTrigger>
            <SheetContent side="bottom" className="ix-sheet max-h-[85vh] overflow-y-auto pb-0">
              <SheetTitle className="headline-3">Filter tools</SheetTitle>
              <div className="mt-4 grid gap-4">
                <div className="ix-chips">{reviewedChip(false)}</div>
                {row("Pricing", "pricing", pricingOptions, false)}
                {more && row("Capability", "useCases", useCaseOptions, false)}
                {more && row("Company", "companyType", companyOptions, false)}
                <div>{moreToggle}</div>
              </div>
              <div className="ix-sheet__footer">
                {clearButton || <span />}
                <SheetClose asChild>
                  <button type="button" className="ix-btn ix-btn--primary" data-testid="button-show-results">
                    Show {showing} {showing === 1 ? "tool" : "tools"}
                  </button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
          {count}
        </div>
        {active > 0 && (
          <ul className="ix-chips mt-3" aria-label="Active filters">
            {activeChips.map((c) => (
              <li key={`${c.facet}-${c.id}`}>
                <button type="button" className="ix-chip" aria-pressed="true" onClick={() => remove(c.facet, c.id)} aria-label={`Remove ${c.name}`}>
                  {c.name}
                  <X size={14} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
