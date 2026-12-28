import { useState } from "react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Check, Copy } from "lucide-react";

// Mirrors renderVerified() in server/prerender.ts.
export const VERIFIED_BADGE_SNIPPET = `<a href="https://theaimarketingindex.com/tools/your-tool-slug">
  <img src="https://theaimarketingindex.com/badges/verified.svg" alt="Verified by vendor on The AI Marketing Index" width="232" height="48" />
</a>`;

const steps: [string, string][] = [
  ["By email", "Reply to our email about your profile, from an address on your own domain, confirming that every fact is right or sending corrections with a public source."],
  ["Via the submit form", "If your tool isn't listed yet, submit it on the submit page. Once it's published, confirm the facts on your profile the same way."],
];

const rules: [string, string][] = [
  ["What it means", "The vendor confirmed the pricing and facts on its profile on the date shown. We check that the confirmation comes from the vendor's own domain."],
  ["What it doesn't change", "Verified doesn't buy ranking, placement or a better description. Order and editorial judgement stay the same, and we still list limits and drawbacks."],
  ["Re-checks", "When a vendor changes its pricing or plans, we re-check the profile. If the vendor doesn't confirm the new facts, the mark comes off until it does."],
  ["Corrections", "Anyone can report an error from the profile page. A correction is made whether or not the profile is verified."],
];

export default function Verified() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(VERIFIED_BADGE_SNIPPET);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = VERIFIED_BADGE_SNIPPET;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title="Verified profiles"
        description="What the Verified by vendor mark on The AI Marketing Index means, how vendors get it, and why it doesn't buy ranking."
        keywords={["verified AI marketing tools", "vendor verified profile"]}
        canonicalUrl="/verified"
      />
      <Header />

      <main className="flex-1">
        <div className="ix-wrap py-12">
          <div style={{ maxWidth: "var(--layout-text)" }}>
            <h1 className="headline-1" style={{ fontSize: "clamp(32px, 5vw, 44px)" }} data-testid="text-verified-title">
              Verified profiles
            </h1>

            <div className="body mt-6 space-y-4">
              <p>
                Some tool profiles carry a <span className="ix-tag ix-tag--verified" style={{ marginLeft: 0 }}><Check size={12} strokeWidth={2.5} aria-hidden="true" /> Verified by vendor</span>{" "}
                mark next to the tool's name. It means the vendor confirmed the pricing and facts on that profile on the date shown.
              </p>
              <p>
                Profiles without the mark are researched the same way. The mark only records that the vendor checked our facts.
              </p>
            </div>

            <section className="mt-10">
              <h2 className="headline-3 pb-3" style={{ borderBottom: "2px solid var(--ink)" }}>How vendors get it</h2>
              <dl className="m-0">
                {steps.map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr]" style={{ borderBottom: "1px solid var(--rule)" }}>
                    <dt className="field-label uppercase" style={{ color: "var(--graphite)" }}>{k}</dt>
                    <dd className="body-small m-0">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="body-small mt-3" style={{ color: "var(--graphite)" }}>
                Verification is free. <Link href="/submit">Submit a tool</Link> if yours isn't listed yet.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="headline-3 pb-3" style={{ borderBottom: "2px solid var(--ink)" }}>The rules</h2>
              <dl className="m-0">
                {rules.map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr]" style={{ borderBottom: "1px solid var(--rule)" }}>
                    <dt className="field-label uppercase" style={{ color: "var(--graphite)" }}>{k}</dt>
                    <dd className="body-small m-0">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-10" data-testid="verified-badge-embed">
              <h2 className="headline-3 pb-3" style={{ borderBottom: "2px solid var(--ink)" }}>Verified badge for vendors</h2>
              <p className="body mt-3">
                A vendor whose profile is verified can show this badge on its own site. Replace{" "}
                <code>your-tool-slug</code> with the slug of your profile, so the badge links to your tool page on the Index.
              </p>

              <div
                className="mt-4 flex items-center justify-center p-5"
                style={{ background: "var(--surface-sunken)", border: "1px dashed var(--rule-strong)", borderRadius: "var(--radius-sm)" }}
              >
                <img src="/badges/verified.svg" alt="Verified by vendor on The AI Marketing Index" width={232} height={48} className="h-12 w-auto" />
              </div>

              <div className="mt-4 min-w-0">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="field-label uppercase" style={{ color: "var(--graphite)" }}>HTML snippet</span>
                  <button type="button" onClick={handleCopy} className="ix-btn ix-btn--secondary ix-btn--sm" data-testid="button-copy-verified-badge">
                    {copied ? (
                      <>
                        <Check size={14} strokeWidth={2} aria-hidden="true" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} strokeWidth={1.75} aria-hidden="true" /> Copy HTML
                      </>
                    )}
                  </button>
                </div>
                <pre
                  className="max-w-full overflow-x-auto p-3 text-[12px] leading-relaxed"
                  style={{ background: "var(--surface)", border: "1px solid var(--rule)", borderRadius: "var(--radius-sm)", fontFamily: "var(--font-mono)", color: "var(--ink)" }}
                >
                  <code>{VERIFIED_BADGE_SNIPPET}</code>
                </pre>
              </div>
              <p className="caption mt-3" style={{ color: "var(--graphite)" }}>
                The snippet is a standard followed link. Please remove the badge if your profile loses the Verified mark.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
