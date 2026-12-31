import { Link } from "wouter";
import { ToolLogo } from "./LogoFallback";
import { Markdown } from "./Markdown";
import { ToolGrid } from "./ToolGrid";
import { Crumbs } from "./StageTabs";
import { VerifiedBadge } from "./VerifiedBadge";
import { PublisherBadge } from "./PublisherBadge";
import { getToolContent } from "@/lib/content";
import { displayName, indexNumber, isAcquired, isAgency, isFeatured, pricingLabel, useCaseLabel, sentenceCase, COMPANY_LABELS } from "@/lib/ledger";
import type { Tool, Category } from "@/lib/types";
import { ArrowUpRight } from "lucide-react";

interface ToolDetailProps {
  tool: Tool;
  categories: Category[];
  relatedTools: Tool[];
  onRelatedToolClick: (tool: Tool) => void;
}

const NOT_STATED = "Not stated";

/** A tool profile: name and job up top, the review in the main column, facts in the panel. */
export function ToolDetail({ tool, categories, relatedTools, onRelatedToolClick }: ToolDetailProps) {
  const category = categories.find((c) => c.id === tool.category);
  const subcategory = category?.subcategories.find((s) => s.id === tool.subcategory);

  // Holiday themes are gone; strip their legacy emojis from old descriptions.
  const displayDescription = tool.description.replace(/🎄|🐣|🎅/g, "").trim();
  const review = getToolContent(tool.slug);

  const { linkedin, twitter, github, authorName, authorLinkedin, authorTwitter, authorGithub } = tool.social;
  const links = [
    { href: tool.website, label: "Website" },
    { href: linkedin || authorLinkedin, label: linkedin ? "LinkedIn" : "LinkedIn (author)" },
    { href: twitter || authorTwitter, label: twitter ? "X" : "X (author)" },
    { href: github || authorGithub, label: github ? "GitHub" : "GitHub (author)" },
  ].filter((l): l is { href: string; label: string } => Boolean(l.href));

  const facts: { label: string; value: React.ReactNode }[] = [
    // The model is always known (or "Not stated"); a figure shows only when the vendor publishes one.
    { label: "Pricing model", value: pricingLabel(tool.pricing) },
    ...(tool.priceFrom ? [{ label: "Price from", value: tool.priceFrom }] : []),
    {
      label: "Stage",
      value: category ? (
        <Link href={`/category/${category.id}`} data-testid="link-tool-category">{category.name}</Link>
      ) : (
        NOT_STATED
      ),
    },
    {
      label: "Job",
      value: subcategory ? (
        <Link href={`/category/${tool.category}/${subcategory.id}`} data-testid="link-tool-subcategory">
          {sentenceCase(subcategory.name)}
        </Link>
      ) : (
        "General"
      ),
    },
    { label: "Capabilities", value: tool.useCases.length ? tool.useCases.map(useCaseLabel).join(", ") : NOT_STATED },
    { label: "Company", value: `${COMPANY_LABELS[tool.companyType] ?? tool.companyType}${tool.founded ? `, founded ${tool.founded}` : ""}` },
    {
      label: "Links",
      value: (
        <span className="flex flex-wrap gap-x-3 gap-y-1">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel={l.label === "Website" ? "noopener" : "noopener noreferrer"}>
              {l.label} <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" className="inline-block align-[-2px]" />
            </a>
          ))}
          {authorName && (links.some((l) => l.label.includes("author")) ? <span className="ix-muted">by {authorName}</span> : null)}
        </span>
      ),
    },
  ];

  return (
    <div className="ix-wrap py-10">
      <div className="flex flex-wrap items-start justify-between gap-6 pb-8" style={{ borderBottom: "2px solid var(--ink)" }}>
        <div className="flex min-w-0 items-start gap-4">
          <ToolLogo tool={tool} size="lg" />
          <div className="min-w-0">
            <Crumbs
              items={[
                { label: "Index", href: "/" },
                ...(category ? [{ label: category.name, href: `/category/${category.id}`, stage: category.id }] : []),
                ...(category && subcategory ? [{ label: sentenceCase(subcategory.name), href: `/category/${category.id}/${subcategory.id}` }] : []),
              ]}
            />
            <h1 className="headline-1 mt-2" style={{ fontSize: "clamp(30px, 4.5vw, 44px)" }} data-testid="text-tool-detail-name">
              {tool.headline ?? displayName(tool)}
              {isFeatured(tool) && <span className="ix-tag ix-tag--featured">Featured</span>}
              {isAcquired(tool) && <span className="ix-tag">Acquired</span>}
              {isAgency(tool) && <span className="ix-tag">Agency</span>}
              <VerifiedBadge tool={tool} />
              <PublisherBadge tool={tool} />
            </h1>
            <p className="body mt-2 max-w-2xl" style={{ color: "var(--graphite)" }} data-testid="text-tool-detail-tagline">
              {tool.tagline}
            </p>
          </div>
        </div>
        <a href={tool.website} target="_blank" rel="noopener" className="ix-btn ix-btn--secondary" data-testid="button-visit-website">
          Visit website <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" className="inline-block align-[-2px]" />
        </a>
      </div>

      {/* The text column holds a readable measure; the facts panel takes the rest, so no empty gutter opens between them. */}
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,640px)_minmax(320px,1fr)] lg:gap-16">
        <div className="min-w-0">
          {review ? (
            <Markdown content={review} className="text-[17px]" />
          ) : (
            <div className="prose max-w-none text-[17px]">
              <p data-testid="text-tool-description">{displayDescription}</p>
            </div>
          )}
        </div>

        {/* Sticks below the sticky header on desktop, where the review column is taller. */}
        <aside className="ix-facts ix-facts--stack lg:sticky lg:top-28 lg:self-start" aria-label={`${tool.name} facts`} data-testid="card-facts">
          <div className="ix-facts__head">
            <span className="kicker uppercase" style={{ color: "var(--graphite)" }}>Facts</span>
            <span className="index-number" style={{ color: "var(--graphite)" }}>{indexNumber(tool)}</span>
          </div>
          <dl className="ix-facts__grid" style={{ margin: 0 }}>
            {facts.map((f) => (
              <div key={f.label} className="ix-fact">
                <dt className="ix-fact__label">{f.label}</dt>
                <dd className="ix-fact__value" style={{ margin: 0, marginTop: 4, color: f.value === NOT_STATED ? "var(--graphite)" : undefined }}>
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="ix-facts__foot" style={{ margin: 0 }}>
            Spotted an error? <a href={`mailto:contact@hypd.ai?subject=${encodeURIComponent(`Correction: ${tool.name}`)}`}>Send a correction</a>
          </p>
        </aside>
      </div>

      {relatedTools.length > 0 && (
        <section className="mt-14">
          <h2 className="headline-2 mb-4">Similar to {displayName(tool)}</h2>
          <ToolGrid tools={relatedTools} categories={categories} onToolClick={onRelatedToolClick} />
        </section>
      )}
    </div>
  );
}
