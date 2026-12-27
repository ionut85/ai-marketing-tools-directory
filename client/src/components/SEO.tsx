import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogType?: "website" | "article" | "product";
  canonicalUrl?: string;
  jsonLd?: object;
  /** Keep the page out of search results (not-found states). */
  noindex?: boolean;
  /** Robots directive to use when noindex is set. Defaults to "noindex". */
  robots?: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

const BASE_TITLE = "The AI Marketing Index";
const BASE_DESCRIPTION = "The AI Marketing Index is the independent reference for choosing AI in marketing: tools to plan, create, activate and measure campaigns.";
const BASE_URL = typeof window !== "undefined" ? window.location.origin : "";
const PUBLISHER_ORG = {
  "@type": "Organization",
  "@id": "https://hypd.ai/#organization",
  "name": "HYPD",
  "url": "https://hypd.ai",
};

export function SEO({
  title,
  description = BASE_DESCRIPTION,
  keywords = [],
  ogType = "website",
  canonicalUrl,
  jsonLd,
  noindex = false,
  robots = "noindex",
}: SEOProps) {
  const fullTitle = title ? `${title} | ${BASE_TITLE}` : BASE_TITLE;
  const fullUrl = canonicalUrl ? `${BASE_URL}${canonicalUrl}` : BASE_URL;

  useEffect(() => {
    document.title = fullTitle;

    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let meta = document.querySelector(`meta[${attr}="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    updateMeta("description", description);

    // The server sets robots=noindex on 404s; clear it again when the visitor
    // navigates on to a real page.
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (noindex) {
      updateMeta("robots", robots);
    } else if (robotsMeta) {
      robotsMeta.remove();
    }
    const keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (keywords.length > 0) {
      updateMeta("keywords", keywords.join(", "));
    } else if (keywordsMeta) {
      keywordsMeta.remove();
    }

    updateMeta("og:title", fullTitle, true);
    updateMeta("og:description", description, true);
    updateMeta("og:type", ogType, true);
    updateMeta("og:url", fullUrl, true);

    updateMeta("twitter:card", "summary_large_image");
    updateMeta("twitter:title", fullTitle);
    updateMeta("twitter:description", description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", fullUrl);

    if (jsonLd) {
      let existingScript = document.querySelector('script[data-seo-jsonld]');
      if (existingScript) {
        existingScript.remove();
      }
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-jsonld", "true");
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const jsonLdScript = document.querySelector('script[data-seo-jsonld]');
      if (jsonLdScript) {
        jsonLdScript.remove();
      }
    };
  }, [fullTitle, description, keywords, ogType, fullUrl, jsonLd, noindex, robots]);

  return null;
}

function breadcrumbNode(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  };
}

export function generateToolJsonLd(
  tool: {
    name: string;
    description: string;
    tagline: string;
    website: string;
    logo?: string;
    pricing: string;
  },
  breadcrumbs?: BreadcrumbItem[],
) {
  const softwareNode = {
    "@type": "SoftwareApplication",
    "name": tool.name,
    "description": tool.description,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "url": tool.website,
    "image": tool.logo,
    "offers": {
      "@type": "Offer",
      "price": tool.pricing === "free" ? "0" : undefined,
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
    },
  };

  if (breadcrumbs && breadcrumbs.length > 0) {
    return {
      "@context": "https://schema.org",
      "@graph": [softwareNode, breadcrumbNode(breadcrumbs)],
    };
  }

  return {
    "@context": "https://schema.org",
    ...softwareNode,
  };
}

export function generateCategoryJsonLd(category: {
  name: string;
  description: string;
  tools: { name: string; url: string }[];
  breadcrumbs?: BreadcrumbItem[];
}) {
  const itemListNode = {
    "@type": "ItemList",
    "name": `${category.name} - AI Marketing Tools`,
    "description": category.description,
    "numberOfItems": category.tools.length,
    "itemListElement": category.tools.map((tool, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": tool.name,
      "url": tool.url,
    })),
  };

  if (category.breadcrumbs && category.breadcrumbs.length > 0) {
    return {
      "@context": "https://schema.org",
      "@graph": [itemListNode, breadcrumbNode(category.breadcrumbs)],
    };
  }

  return {
    "@context": "https://schema.org",
    ...itemListNode,
  };
}

export function generateDirectoryJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        "name": BASE_TITLE,
        "url": BASE_URL,
        "logo": `${BASE_URL}/brand/share.png`,
        "parentOrganization": PUBLISHER_ORG,
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        "name": BASE_TITLE,
        "description": BASE_DESCRIPTION,
        "url": BASE_URL,
        "publisher": PUBLISHER_ORG,
        "potentialAction": {
          "@type": "SearchAction",
          "target": `${BASE_URL}/?search={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}
