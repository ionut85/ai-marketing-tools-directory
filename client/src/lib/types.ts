/** A vendor's confirmation of its profile. */
export interface ToolVerification {
  /** ISO date (YYYY-MM-DD) the vendor confirmed the profile. */
  date: string;
  /** Who confirmed. Only the vendor itself can verify a profile. */
  by: "vendor";
}

export interface Tool {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** Review-page overrides; tools with a content/tools/<slug>.md review set these. */
  seoTitle?: string;
  seoDescription?: string;
  headline?: string;
  /** Short price line under the pricing badge, e.g. "From $1,250/mo". */
  priceFrom?: string;
  logo: string | null;
  screenshot: string | null;
  website: string;
  category: string;
  subcategory: string | null;
  /**
   * Optional cross-listings. Lets a tool surface under additional
   * category / subcategory views (e.g. an AI Assistant that also executes in
   * Activate) without duplicating the entry. The primary `category` /
   * `subcategory` above stays the tool's canonical home (detail page + URL).
   */
  secondaryCategories?: { category: string; subcategory: string | null }[];
  useCases: string[];
  pricing: "free" | "freemium" | "subscription" | "usage-based" | "enterprise" | "performance" | "unknown";
  companyType: "indie" | "startup" | "private" | "public" | "established" | "oss";
  /** Added in the December 2026 expansion. Without a written profile its page is noindex,follow. */
  addedRecently?: boolean;
  /** The page body is a desk-researched profile, not a review: no Reviewed tag, filter or sort boost. */
  profile?: boolean;
  /** Sells services (done-for-you work), not a self-serve tool. */
  agency?: boolean;
  /** Highlighted on the homepage (verified backlink partner). */
  featured?: boolean;
  /** Made by HYPD, which publishes the Index: shows the small "Publisher · HYPD" tag. */
  publisher?: boolean;
  /** Listed first in the homepage's main tool list. */
  homeFirst?: boolean;
  /** ISO date (YYYY-MM-DD) when the tool became featured. */
  featuredSince?: string;
  /** URL on the vendor's site where the Index badge/link is placed. */
  backlinkUrl?: string;
  /**
   * Set when the vendor confirmed the profile's pricing and facts from its own domain.
   * Absent until then. See /verified.
   */
  verified?: ToolVerification;
  founded: number | null;
  social: {
    // Company-level handles
    linkedin?: string | null;
    twitter?: string | null;
    github?: string | null;
    // Author-level handles (for tools published by an individual rather than a company)
    authorName?: string | null;
    authorLinkedin?: string | null;
    authorTwitter?: string | null;
    authorGithub?: string | null;
  };
}

export interface Subcategory {
  id: string;
  name: string;
  order: number;
}

export interface Category {
  id: string;
  name: string;
  /** Base category color, used in the light and dark themes. */
  color: string;
  /**
   * Summer-theme override: the color of the IAB category this one maps to.
   * Only applied when the summer theme is active; other themes use `color`.
   */
  iabColor?: string;
  order: number;
  subcategories: Subcategory[];
}

export interface UseCase {
  id: string;
  name: string;
}

export interface FilterState {
  useCases: string[];
  pricing: string[];
  companyType: string[];
  /** Only tools with a written review. */
  reviewed: boolean;
  search: string;
}
