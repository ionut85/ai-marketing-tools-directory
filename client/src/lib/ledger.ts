import { getToolContent } from "./content";
import toolsData from "@/data/tools.json";
import type { Tool } from "@/lib/types";

/** The four stages of the thumb index, in order. "general" is a category but not a stage. */
export const STAGES = ["plan", "create", "activate", "measure"] as const;
export const isStage = (id: string) => (STAGES as readonly string[]).includes(id);

const position = new Map((toolsData as Tool[]).map((t, i) => [t.id, i + 1]));

/**
 * "No. 0134". shortcut: the number is the tool's position in tools.json, so it
 * stays fixed only while entries are appended, never removed or reordered;
 * store a `no` field per tool before the first removal.
 */
export function indexNumber(tool: Tool): string {
  return `No. ${String(position.get(tool.id) ?? 0).padStart(4, "0")}`;
}

export const PRICING_LABELS: Record<string, string> = {
  free: "Free",
  freemium: "Free plan",
  subscription: "Subscription",
  "usage-based": "Usage-based",
  enterprise: "Enterprise contract",
  performance: "Pay for performance",
  unknown: "Not stated",
  paid: "Paid",
};

export const COMPANY_LABELS: Record<string, string> = {
  indie: "Indie",
  startup: "Startup",
  private: "Private company",
  public: "Public company",
  established: "Established",
  oss: "Open source",
};

export const pricingLabel = (pricing: string) => PRICING_LABELS[pricing] ?? pricing;
export const useCaseLabel = (id: string) => {
  const s = id.replace(/-/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/** "Email & Outreach" -> "Email & outreach"; keeps acronyms and mixed-case words (SEO, AI, GenAI). */
export const sentenceCase = (s: string) =>
  s
    .split(" ")
    .map((w, i) => (i === 0 || /[A-Z].*[A-Z]/.test(w) ? w : w.toLowerCase()))
    .join(" ");

/** 12 entries share a sparkle emoji as a stand-in logo; show the initial instead. */
export const isPlaceholderLogo = (url: string | null) => !url || /emoji-sparkles/.test(url);

/** Acquired products are still listed, but the status is a tag, not part of the name. */
export const isAcquired = (tool: { name: string }) => /\(acquired\)/i.test(tool.name);
export const displayName = (tool: { name: string }) => tool.name.replace(/\s*\(acquired\)\s*/i, "").trim();

/** True when the tool has a written review (content/tools/<slug>.md). A `profile` body is not a review. */
export const isReviewed = (tool: { slug: string; profile?: boolean }) => !tool.profile && getToolContent(tool.slug) !== null;

/** Agencies sell done-for-you services, not a self-serve tool. */
export const isAgency = (tool: { agency?: boolean }) => tool.agency === true;

/**
 * True when the vendor confirmed the profile's pricing and facts. Needs a valid
 * `verified: { date: "YYYY-MM-DD", by: "vendor" }` record; anything else is ignored.
 */
export const isVerified = (tool: { verified?: { date?: string; by?: string } | null }) =>
  tool.verified?.by === "vendor" && /^\d{4}-\d{2}-\d{2}$/.test(tool.verified.date ?? "");

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-12-28" -> "28 December 2026" (no timezone shift). */
export function formatVerifiedDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1] ?? m[2]} ${m[1]}`;
}

/** Tooltip text for the Verified badge. */
export function verifiedExplanation(tool: { verified?: { date: string } | null }): string {
  const when = tool.verified ? ` on ${formatVerifiedDate(tool.verified.date)}` : "";
  return `The vendor confirmed this profile's pricing and facts${when}. Verification doesn't change our editorial independence or where the tool ranks.`;
}

/** Featured tools are highlighted on the homepage (e.g. verified backlink partners). */
export const isFeatured = (tool: { featured?: boolean }) => tool.featured === true;

/** True for tools made by HYPD, the publisher of the Index. */
export const isPublisher = (tool: { publisher?: boolean }) => tool.publisher === true;

/** Homepage main list only: tools flagged `homeFirst` go first; everything else keeps its order. */
export const homepageOrder = <T extends { homeFirst?: boolean }>(list: T[]) =>
  [...list.filter((t) => t.homeFirst === true), ...list.filter((t) => t.homeFirst !== true)];
const rank = (t: { name: string; slug: string; priceFrom?: string; agency?: boolean; profile?: boolean }) => (isAcquired(t) || isAgency(t) ? 3 : isReviewed(t) ? 0 : t.priceFrom ? 1 : 2);
/** Default order everywhere: reviewed tools, then tools with a published price, then the rest; acquired products last. */
export const editorialOrder = <T extends { name: string; slug: string; priceFrom?: string; agency?: boolean; profile?: boolean }>(list: T[]) =>
  [...list].sort((a, b) => rank(a) - rank(b));
