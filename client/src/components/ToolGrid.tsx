import { Link } from "wouter";
import { ToolLogo } from "./LogoFallback";
import { VerifiedCheck } from "./VerifiedBadge";
import { PublisherBadge } from "./PublisherBadge";
import { displayName, indexNumber, isAcquired, isAgency, isFeatured, isReviewed, pricingLabel, sentenceCase } from "@/lib/ledger";
import type { Tool, Category } from "@/lib/types";

interface ToolGridProps {
  tools: Tool[];
  categories: Category[];
  onToolClick: (tool: Tool) => void;
  /** Shown as a one-click way out of an empty result. */
  onClear?: () => void;
  /** The page's own place: "stage" drops the stage from each row, "job" drops stage and job. */
  scope?: "stage" | "job";
}

/** Ledger rows: every list in the Index shows a tool the same way. */
export function ToolGrid({ tools, categories, onToolClick, onClear, scope }: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="ix-rows py-12 text-center">
        <p className="body" data-testid="text-no-results">No tools match these filters.</p>
        <p className="body-small ix-muted mt-1">Remove a filter or search for something broader.</p>
        {onClear && (
          <button type="button" className="ix-btn ix-btn--secondary ix-btn--sm mt-4" onClick={onClear} data-testid="button-empty-clear">
            Clear search and filters
          </button>
        )}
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
                {displayName(tool)}
              </Link>
              <VerifiedCheck tool={tool} />
              {isFeatured(tool) && <span className="ix-tag ix-tag--featured">Featured</span>}
              <PublisherBadge tool={tool} />
              {isReviewed(tool) && <span className="ix-tag ix-tag--reviewed">Reviewed</span>}
              {isAcquired(tool) && <span className="ix-tag">Acquired</span>}
              {isAgency(tool) && <span className="ix-tag">Agency</span>}
              {scope !== "job" && (
                <div className="ix-row__vendor uppercase" style={{ letterSpacing: "0.04em" }}>
                  {scope !== "stage" && (
                    <span style={{ color: category && category.id !== "general" ? `var(--stage-${category.id})` : undefined }}>
                      {category?.name}
                      {subcategory ? " · " : ""}
                    </span>
                  )}
                  {subcategory ? sentenceCase(subcategory.name) : ""}
                </div>
              )}
              <p className="ix-row__desc" data-testid={`text-tool-tagline-${tool.slug}`}>{tool.tagline}</p>
            </div>
            {/* A figure when the vendor publishes one; otherwise only the pricing model, set quieter so it doesn't read as a price. */}
            <div className="ix-row__price">
              {tool.priceFrom ? (
                <>
                  {tool.priceFrom}
                  <small>{pricingLabel(tool.pricing)}</small>
                </>
              ) : (
                <small style={{ marginTop: 0 }}>{pricingLabel(tool.pricing)}</small>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
