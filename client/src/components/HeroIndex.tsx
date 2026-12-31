import { useState, type CSSProperties } from "react";
import { Link, useSearch } from "wouter";
import { carryFilters } from "@/lib/toolFilters";
import type { Category, Tool } from "@/lib/types";
import { displayName, isStage, sentenceCase } from "@/lib/ledger";

const Marks = ({ n, className = "" }: { n: number; className?: string }) => (
  <span className={`ix-marks ${className}`} style={{ "--n": n } as CSSProperties} aria-hidden="true" />
);
const Count = ({ n }: { n: number }) => (
  <span className="ix-heroindex__count ix-tnum">
    {n}
    <span className="sr-only"> {n === 1 ? "tool" : "tools"}</span>
  </span>
);

/** The headline drawn out: one mark per tool, filed under its job. Small screens show the stages; the jobs are listed below the results there. */
export function HeroIndex({ categories, tools }: { categories: Category[]; tools: Tool[] }) {
  const [job, setJob] = useState<{ name: string; tools: Tool[] } | null>(null);
  const carry = carryFilters(useSearch());
  const stages = categories.filter((c) => isStage(c.id)).sort((a, b) => a.order - b.order);
  const general = tools.filter((t) => !isStage(t.category)).length;
  const extra = job ? job.tools.length - 3 : 0;

  return (
    <div className="ix-heroindex">
      <nav aria-label="Stages and jobs" className="ix-heroindex__stages" onPointerLeave={() => setJob(null)} onBlur={() => setJob(null)}>
        {stages.map((s) => {
          const inStage = tools.filter((t) => t.category === s.id);
          return (
            <div key={s.id} style={{ "--stage": `var(--stage-${s.id})` } as CSSProperties}>
              <Link href={`/category/${s.id}${carry}`} className="ix-heroindex__stage" data-testid={`link-heroindex-${s.id}`}>
                <span className="ix-heroindex__name">{s.name}</span>
                <Count n={inStage.length} />
                <Marks n={inStage.length} className="lg:hidden" />
              </Link>
              <ul>
                {s.subcategories.map((sub) => {
                  const filed = inStage.filter((t) => t.subcategory === sub.id);
                  const name = sentenceCase(sub.name);
                  const show = () => setJob({ name, tools: filed });
                  return (
                    <li key={sub.id}>
                      <Link href={`/category/${s.id}/${sub.id}${carry}`} onPointerEnter={show} onFocus={show}>
                        <span className="ix-heroindex__name">{name}</span>
                        <Count n={filed.length} />
                        <Marks n={filed.length} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
      <p className="ix-heroindex__key">
        {job ? (
          <>
            <strong>{job.name}:</strong> {job.tools.slice(0, 3).map(displayName).join(", ")}
            {extra > 0 && ` and ${extra} more`}
          </>
        ) : (
          <>
            Each mark is one tool. The other {general} are filed under <Link href={`/category/general${carry}`}>General</Link>.
          </>
        )}
      </p>
    </div>
  );
}
