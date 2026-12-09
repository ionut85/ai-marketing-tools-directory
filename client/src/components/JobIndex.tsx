import { Link } from "wouter";
import type { Category, Tool } from "@/lib/types";
import { isStage, sentenceCase } from "@/lib/ledger";

/** The thumb index opened up: every stage with the jobs filed under it. */
export function JobIndex({ categories, tools }: { categories: Category[]; tools: Tool[] }) {
  const stages = categories.filter((c) => isStage(c.id)).sort((a, b) => a.order - b.order);
  const count = (id: string) => tools.filter((t) => t.category === id).length;
  return (
    <nav aria-label="Browse by stage and job" className="ix-jobindex" data-testid="nav-job-index">
      {stages.map((s) => (
        <div key={s.id}>
          <Link href={`/category/${s.id}`} className="ix-jobindex__stage" data-testid={`link-jobindex-${s.id}`}>
            <span className="ix-swatch" style={{ background: `var(--stage-${s.id})` }} aria-hidden="true" />
            {s.name}
            <span className="ix-jobindex__count ix-tnum">{count(s.id)}</span>
          </Link>
          <ul>
            {s.subcategories.map((sub) => (
              <li key={sub.id}>
                <Link href={`/category/${s.id}/${sub.id}`}>{sentenceCase(sub.name)}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
