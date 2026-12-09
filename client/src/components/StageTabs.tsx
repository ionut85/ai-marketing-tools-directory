import { Link } from "wouter";
import type { Category } from "@/lib/types";
import { isStage } from "@/lib/ledger";
import categoriesData from "@/data/categories.json";

const stages = (categoriesData as Category[]).filter((c) => isStage(c.id)).sort((a, b) => a.order - b.order);

/** The thumb index: all four stages, always in order, the current one underlined in amber. */
export function StageTabs({ current }: { current?: string }) {
  return (
    <nav aria-label="Stages" className="ix-tabs overflow-x-auto" style={{ borderBottom: 0 }}>
      {stages.map((s) => (
        <Link
          key={s.id}
          href={`/category/${s.id}`}
          className="ix-tab shrink-0"
          data-stage={s.id}
          aria-current={current === s.id ? "page" : undefined}
          data-testid={`tab-stage-${s.id}`}
        >
          <span className="ix-tab__swatch" aria-hidden="true" />
          {s.name}
        </Link>
      ))}
    </nav>
  );
}

/** "PLAN · MARKET RESEARCH" in the stage colour; plain graphite for General. */
export function StageKicker({ category, subcategory }: { category?: Category; subcategory?: string }) {
  if (!category) return null;
  const color = isStage(category.id) ? `var(--stage-${category.id})` : "var(--graphite)";
  return (
    <p className="kicker uppercase" style={{ color, margin: 0 }} data-testid="text-stage-kicker">
      {category.name}
      {subcategory ? <span style={{ color: "var(--graphite)" }}> · {subcategory}</span> : null}
    </p>
  );
}
