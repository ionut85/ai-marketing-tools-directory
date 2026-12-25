import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO, generateDirectoryJsonLd } from "@/components/SEO";

const sections = [
  {
    title: "What you'll find",
    items: [
      ["Directory", "searchable ledger rows with stage, job and price for every tool"],
      ["Landscape", "a map of where tools cluster and how the field is shifting"],
      ["Coverage", "the application layer (marketing workflows and tooling), not the infrastructure or model stack"],
    ],
  },
  {
    title: "What we cover",
    items: [
      ["Plan", "market research, audience intelligence, competitive analysis, AI assistants"],
      ["Create", "ad creative, copywriting and SEO, landing pages, social and influencers"],
      ["Activate", "campaign management, email and outreach, AI ad platforms, shopping assistants"],
      ["Measure", "attribution, analytics, AI visibility (GEO)"],
    ],
  },
  {
    title: "What's next",
    items: [
      ["Data", "the dataset available over MCP and as a ChatGPT app"],
      ["Comparison", "side-by-side comparisons of two to four tools"],
      ["Additions", "faster, more automated discovery of new tools"],
    ],
  },
];

export default function About() {
  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title="About the Index"
        description="About the AI Marketing Index: a curated reference of AI tools for marketing, published by HYPD."
        keywords={["about AI marketing", "marketing tools directory", "AI advertising tools"]}
        canonicalUrl="/about"
        jsonLd={generateDirectoryJsonLd()}
      />
      <Header />

      <main className="flex-1">
        <div className="ix-wrap py-12">
          <div style={{ maxWidth: "var(--layout-text)" }}>
            <h1 className="headline-1" style={{ fontSize: "clamp(32px, 5vw, 44px)" }} data-testid="text-about-title">
              About The AI Marketing Index
            </h1>

            <div className="body mt-6 space-y-4">
              <p>
                The AI Marketing Index is a curated reference of AI tools for marketing. It helps marketers, agencies and
                businesses find the right tool to plan, create, activate and measure their marketing, with less manual work.
              </p>
              <p>
                HYPD built and maintains this index. See{" "}
                <a href="https://www.hypd.ai/" target="_blank" rel="noopener">
                  HYPD
                </a>{" "}
                for what we make.
              </p>
              <p>
                We started by reviewing tools from startups, indie makers, scale-ups and public companies, and sorting them
                into a practical taxonomy. The Index is young and will keep changing.
              </p>
            </div>

            {sections.map((s) => (
              <section key={s.title} className="mt-10">
                <h2 className="headline-3 pb-3" style={{ borderBottom: "2px solid var(--ink)" }}>{s.title}</h2>
                <dl className="m-0">
                  {s.items.map(([k, v]) => (
                    <div key={k} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr]" style={{ borderBottom: "1px solid var(--rule)" }}>
                      <dt className="field-label uppercase" style={{ color: "var(--graphite)" }}>{k}</dt>
                      <dd className="body-small m-0">{v}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}

            <section className="mt-10">
              <h2 className="headline-3 pb-3" style={{ borderBottom: "2px solid var(--ink)" }}>Submit a tool</h2>
              <p className="body mt-3">
                Know a tool the Index should include?{" "}
                <Link href="/submit" data-testid="link-about-submit">Submit it for free</Link> — sites that add our
                badge get automatic approval and a homepage highlight, and all other submissions are reviewed manually.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
