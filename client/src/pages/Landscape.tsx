import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LandscapeGrid } from "@/components/LandscapeGrid";
import { SEO, generateDirectoryJsonLd } from "@/components/SEO";
import type { Tool, Category } from "@/lib/types";

import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";

export default function Landscape() {
  const [, setLocation] = useLocation();

  const tools = toolsData as Tool[];
  const categories = categoriesData as Category[];

  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title="The AI marketing landscape, by stage"
        description="Every tool in the AI Marketing Index on one map, grouped by stage and job: plan, create, activate and measure."
        keywords={["AI marketing landscape", "marketing technology map", "martech ecosystem", "AI advertising landscape"]}
        canonicalUrl="/landscape"
        jsonLd={generateDirectoryJsonLd()}
      />
      <Header />

      <main className="flex-1">
        <div className="ix-wrap py-12">
          <div className="mb-10" style={{ maxWidth: "var(--layout-text)" }}>
            <h1 className="headline-1" style={{ fontSize: "clamp(32px, 5vw, 44px)" }} data-testid="text-landscape-title">
              The AI marketing landscape
            </h1>
            <p className="body mt-3" style={{ color: "var(--graphite)" }}>
              All <span className="ix-tnum">{tools.length}</span> tools in the Index on one page, grouped by stage and by the job
              they do. Select a logo to open its profile.
            </p>
          </div>

          <LandscapeGrid tools={tools} categories={categories} onToolClick={(tool) => setLocation(`/tools/${tool.slug}`)} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
