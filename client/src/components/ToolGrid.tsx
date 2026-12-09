import { Link } from "wouter";
import { ToolLogo } from "./LogoFallback";
import { indexNumber, pricingLabel } from "@/lib/ledger";
import type { Tool, Category } from "@/lib/types";

interface ToolGridProps {
  tools: Tool[];
  categories: Category[];
  onToolClick: (tool: Tool) => void;
}

/** Ledger rows: every list in the Index shows a tool the same way. */
export function ToolGrid({ tools, categories, onToolClick }: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="ix-rows py-12 text-center">
        <p className="body" data-testid="text-no-results">No tools match these filters.</p>
        <p className="body-small ix-muted mt-1">Remove a filter or search for something broader.</p>
      </div>
    );
  }

  return (
    <div className="ix-rows" data-testid="grid-tools">
      {tools.map((tool) => {
        const category = categories.find((c) => c.id === tool.category);
        const subcategory = category?.subcategories.find((s) => s.id === tool.subcategory);
        return (
          <article
            key={tool.id}
            className="ix-row ix-row--ledger cursor-pointer"
            onClick={() => onToolClick(tool)}
            data-testid={`card-tool-${tool.slug}`}
          >
            <span className="ix-row__no">{indexNumber(tool)}</span>
            <ToolLogo tool={tool} />
            <div className="min-w-0">
              <Link
                href={`/tools/${tool.slug}`}
                className="ix-row__name hover:underline"
                onClick={(e) => e.stopPropagation()}
                data-testid={`text-tool-name-${tool.slug}`}
              >
                {tool.name}
              </Link>
              <div className="ix-row__vendor uppercase" style={{ letterSpacing: "0.04em" }}>
                <span style={{ color: category && category.id !== "general" ? `var(--stage-${category.id})` : undefined }}>
                  {category?.name}
                </span>
                {subcategory ? ` · ${subcategory.name}` : ""}
              </div>
              <p className="ix-row__desc" data-testid={`text-tool-tagline-${tool.slug}`}>{tool.tagline}</p>
            </div>
            <div className="ix-row__price">
              {tool.priceFrom ?? pricingLabel(tool.pricing)}
              {tool.priceFrom ? <small>{pricingLabel(tool.pricing)}</small> : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
