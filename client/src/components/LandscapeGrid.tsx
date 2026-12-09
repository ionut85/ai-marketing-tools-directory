import { Link } from "wouter";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { LogoFallback } from "./LogoFallback";
import type { Tool, Category } from "@/lib/types";

interface LandscapeGridProps {
  tools: Tool[];
  categories: Category[];
  onToolClick: (tool: Tool) => void;
}

export function LandscapeGrid({ tools, categories, onToolClick }: LandscapeGridProps) {
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);

  // Stages (with jobs) run as columns; General (no jobs) runs full width below.
  const regularCategories = sortedCategories.filter((cat) => cat.subcategories.length > 0);
  const generalCategory = sortedCategories.find((cat) => cat.id === "general");

  const getToolsBySubcategory = (categoryId: string, subcategoryId: string) => {
    return tools.filter(
      (tool) => tool.category === categoryId && tool.subcategory === subcategoryId
    );
  };

  const getToolsByCategory = (categoryId: string) => {
    return tools.filter((tool) => tool.category === categoryId);
  };

  return (
    <div className="pb-4 flex flex-col items-center gap-4" data-testid="landscape-grid">
      {/* Regular categories: vertical stack on mobile, horizontal scroll on lg+ */}
      <div className="w-full flex justify-center lg:overflow-x-auto">
        <div className="flex flex-col gap-4 w-full lg:inline-flex lg:flex-row lg:min-w-max lg:w-auto">
          {/* Regular categories (Plan, Create, Activate, Measure) */}
          {regularCategories.map((category) => (
          <div key={category.id} className="w-full lg:w-64 lg:flex-shrink-0">
            <Link
              href={`/category/${category.id}`}
              className="mb-3 flex items-center gap-2 px-3 py-2 text-sm font-semibold no-underline"
              style={{ background: `var(--stage-${category.id}-tint)`, color: "var(--ink)", borderRadius: "var(--radius-sm)" }}
              data-testid={`landscape-category-${category.id}`}
            >
              <span className="ix-swatch" style={{ background: `var(--stage-${category.id})` }} aria-hidden="true" />
              {category.name}
            </Link>

            <div className="space-y-3">
              {category.subcategories
                .sort((a, b) => a.order - b.order)
                .map((subcategory) => {
                  const subcategoryTools = getToolsBySubcategory(
                    category.id,
                    subcategory.id
                  );

                  if (subcategoryTools.length === 0) return null;

                  return (
                    <div
                      key={subcategory.id}
                      className="rounded-[var(--radius-lg)] border bg-card p-3"
                      data-testid={`landscape-subcategory-${subcategory.id}`}
                    >
                      <Link
                        href={`/category/${category.id}/${subcategory.id}`}
                        className="field-label mb-2 block uppercase no-underline text-muted-foreground hover:text-foreground"
                        data-testid={`landscape-subcategory-link-${subcategory.id}`}
                      >
                        {subcategory.name}
                      </Link>
                      <div className="flex flex-wrap gap-2">
                        {subcategoryTools.map((tool) => (
                          <Tooltip key={tool.id}>
                            <TooltipTrigger asChild>
                              <button
                                onClick={() => onToolClick(tool)}
                                className="focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md"
                                data-testid={`landscape-tool-${tool.slug}`}
                              >
                                {tool.logo ? (
                                  <img
                                    src={tool.logo}
                                    alt={tool.name}
                                    className="h-8 w-8 rounded-[var(--radius-sm)] object-contain"
                                  />
                                ) : (
                                  <LogoFallback name={tool.name} size="md" />
                                )}
                              </button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="font-medium">{tool.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {tool.tagline}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        ))}
        </div>
      </div>

      {/* General category (Full-width section below) */}
      {generalCategory && (() => {
        const generalTools = getToolsByCategory(generalCategory.id);
        if (generalTools.length === 0) return null;

        return (
          <div
            key={generalCategory.id}
            className="w-full lg:max-w-[1072px]"
            data-testid="landscape-category-general"
          >
            <Link
              href="/category/general"
              className="mb-3 flex items-center px-3 py-2 text-sm font-semibold no-underline"
              style={{ background: "var(--surface-sunken)", color: "var(--ink)", borderRadius: "var(--radius-sm)" }}
            >
              {generalCategory.name}
            </Link>

            {/* Tool container (no subcategory label) */}
            <div className="rounded-[var(--radius-lg)] border bg-card p-3">
              <div className="flex flex-wrap gap-2">
                {generalTools.map((tool) => (
                  <Tooltip key={tool.id}>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => onToolClick(tool)}
                        className="focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md"
                        data-testid={`landscape-tool-${tool.slug}`}
                      >
                        {tool.logo ? (
                          <img
                            src={tool.logo}
                            alt={tool.name}
                            className="h-8 w-8 rounded-[var(--radius-sm)] object-contain"
                          />
                        ) : (
                          <LogoFallback name={tool.name} size="md" />
                        )}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-medium">{tool.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {tool.tagline}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
