import { Link } from "wouter";
import type { Category } from "@/lib/types";
import { isStage } from "@/lib/ledger";
import categoriesData from "@/data/categories.json";

const stages = (categoriesData as Category[]).filter((c) => isStage(c.id)).sort((a, b) => a.order - b.order);

/** The thumb index: all four stages, always in order, the current one underlined in amber. */
export function StageTabs({ current }: { current?: string }) {
  return (
    <nav aria-label="Stages" className="ix-tabs shrink-0" style={{ borderBottom: 0 }}>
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

export interface Crumb {
  label: string;
  href?: string;
  /** Stage id: the crumb gets its stage swatch and colour. */
  stage?: string;
}

/** Where this page sits in the Index; the last crumb without an href is the current page. */
export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="ix-crumbs" data-testid="nav-breadcrumb">
      <ol>
        {items.map((c, i) => {
          const body = (
            <>
              {c.stage && isStage(c.stage) && <span className="ix-swatch" style={{ background: `var(--stage-${c.stage})` }} aria-hidden="true" />}
              {c.label}
            </>
          );
          return (
            <li key={i}>
              {c.href ? <Link href={c.href}>{body}</Link> : <span aria-current="page">{body}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
