import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO, generateDirectoryJsonLd } from "@/components/SEO";
import { sentenceCase, PRICING_LABELS } from "@/lib/ledger";
import categoriesData from "@/data/categories.json";
import type { Category } from "@/lib/types";
import { Check, Copy, ArrowRight, Sparkles, Clock } from "lucide-react";

const categories = (categoriesData as Category[]).sort((a, b) => a.order - b.order);

const API_URL =
  import.meta.env.VITE_SUBMISSIONS_API_URL ||
  "https://ami-submissions.pedro-949.workers.dev/submit";

const BADGE_SNIPPET = `<a href="https://theaimarketingindex.com/" target="_blank" rel="noopener">
  <img src="https://theaimarketingindex.com/badges/featured.svg" alt="Featured on The AI Marketing Index" width="232" height="48" />
</a>`;

const PRICING_OPTIONS = [
  "free",
  "freemium",
  "subscription",
  "usage-based",
  "enterprise",
  "performance",
  "unknown",
] as const;

interface FormState {
  toolName: string;
  websiteUrl: string;
  categorySelection: string; // "categoryId::subcategoryId" or "general::"
  shortDescription: string;
  pricing: string;
  priceFrom: string;
  contactName: string;
  contactEmail: string;
  backlinkUrl: string;
  company_website_confirm: string; // honeypot
}

const INITIAL_STATE: FormState = {
  toolName: "",
  websiteUrl: "",
  categorySelection: "",
  shortDescription: "",
  pricing: "freemium",
  priceFrom: "",
  contactName: "",
  contactEmail: "",
  backlinkUrl: "",
  company_website_confirm: "",
};

export default function Submit() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    id: string;
    hasBacklink: boolean;
    message: string;
    toolName: string;
  } | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BADGE_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const ta = document.createElement("textarea");
      ta.value = BADGE_SNIPPET;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setFieldErrors({});

    const [category, subcategory] = form.categorySelection.split("::");
    const errors: Record<string, string> = {};
    if (form.toolName.trim().length < 2) errors.toolName = "Enter the tool name.";
    if (!/^https?:\/\//i.test(form.websiteUrl.trim())) {
      errors.websiteUrl = "Include https:// or http:// in the website URL.";
    }
    if (!category) errors.category = "Choose a category for your tool.";
    if (form.shortDescription.trim().length < 20) {
      errors.shortDescription = "Write at least 20 characters describing what the tool does.";
    }
    if (form.contactName.trim().length < 2) errors.contactName = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.contactEmail.trim())) {
      errors.contactEmail = "Enter a valid email address.";
    }
    if (form.backlinkUrl.trim() && !/^https?:\/\//i.test(form.backlinkUrl.trim())) {
      errors.backlinkUrl = "Include https:// or http:// in the backlink page URL.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolName: form.toolName.trim(),
          websiteUrl: form.websiteUrl.trim(),
          category,
          subcategory: subcategory || null,
          shortDescription: form.shortDescription.trim(),
          pricing: form.pricing,
          priceFrom: form.priceFrom.trim() || null,
          contactName: form.contactName.trim(),
          contactEmail: form.contactEmail.trim(),
          backlinkUrl: form.backlinkUrl.trim() || null,
          company_website_confirm: form.company_website_confirm,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields && typeof data.fields === "object") {
          setFieldErrors(data.fields);
        }
        setServerError(data.error || "Could not submit your tool. Please check the form and try again.");
        return;
      }
      setSubmitted({
        id: data.id || "received",
        hasBacklink: Boolean(data.hasBacklink),
        message:
          data.message ||
          (form.backlinkUrl.trim()
            ? "Submission received. We will verify your backlink automatically."
            : "Submission received. Our editorial team will review your tool manually."),
        toolName: form.toolName.trim(),
      });
      setForm(INITIAL_STATE);
    } catch {
      setServerError("Network error while sending your submission. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    background: "var(--surface)",
    border: "1px solid var(--border-control)",
    color: "var(--ink)",
    borderRadius: "var(--radius-sm)",
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SEO
        title="Submit a tool"
        description="Submit an AI marketing tool to The AI Marketing Index for free. Sites that add our badge or link get automatic approval and a homepage highlight; others are reviewed manually."
        keywords={["submit AI marketing tool", "AI marketing directory", "list AI tool"]}
        canonicalUrl="/submit"
        jsonLd={generateDirectoryJsonLd()}
      />
      <Header />

      <section className="ix-glow" style={{ borderBottom: "1px solid var(--rule)" }}>
        <div className="ix-wrap py-10">
          <p className="kicker uppercase" style={{ color: "var(--signal-text)" }}>
            Free listing
          </p>
          <h1
            className="headline-1 mt-2"
            style={{ fontSize: "clamp(32px, 5vw, 46px)", maxWidth: 720 }}
            data-testid="text-submit-title"
          >
            Submit an AI marketing tool
          </h1>
          <p className="body mt-3 max-w-2xl" style={{ color: "var(--graphite)", fontSize: 17 }}>
            Listing in The AI Marketing Index is free. Choose fast-track automatic approval by placing our badge on your
            site, or submit for standard manual editorial review.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2" style={{ maxWidth: 880 }}>
            <div
              className="min-w-0 p-4"
              style={{
                background: "var(--surface-raised)",
                border: "1px solid var(--signal)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <div className="flex items-center gap-2">
                <Sparkles size={16} strokeWidth={1.75} style={{ color: "var(--signal-text)" }} aria-hidden="true" />
                <span className="field-label uppercase" style={{ color: "var(--signal-text)", fontWeight: 600 }}>
                  With badge / backlink
                </span>
              </div>
              <p className="body-small mt-2">
                Place our badge or a plain link to <strong>theaimarketingindex.com</strong> on your site and paste that
                page URL below. Once verified, your tool is <strong>approved automatically</strong> and{" "}
                <strong>highlighted on the homepage</strong>.
              </p>
            </div>

            <div
              className="min-w-0 p-4"
              style={{
                background: "var(--surface-raised)",
                border: "1px solid var(--rule-strong)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <div className="flex items-center gap-2">
                <Clock size={16} strokeWidth={1.75} style={{ color: "var(--graphite)" }} aria-hidden="true" />
                <span className="field-label uppercase" style={{ color: "var(--graphite)" }}>
                  Without backlink
                </span>
              </div>
              <p className="body-small mt-2" style={{ color: "var(--graphite)" }}>
                Leave the backlink field blank to enter the standard queue. Our editorial team reviews every submission
                manually against public sources before publishing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        <div className="ix-wrap py-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 lg:items-start">
            {/* Left column: Submission form */}
            <div className="min-w-0">
              {submitted ? (
                <div
                  className="p-6"
                  style={{
                    background: "var(--surface-raised)",
                    border: "2px solid var(--positive)",
                    borderRadius: "var(--radius-md)",
                  }}
                  data-testid="submit-success"
                >
                  <p className="field-label uppercase" style={{ color: "var(--positive)" }}>
                    {submitted.hasBacklink ? "Fast-track submission received" : "Submission received"}
                  </p>
                  <h2 className="headline-3 mt-2">Thanks — {submitted.toolName} is in the queue</h2>
                  <p className="body mt-3">{submitted.message}</p>
                  <p className="caption mt-3" style={{ color: "var(--graphite)" }}>
                    Reference ID: <code className="index-number">{submitted.id}</code>
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="ix-btn ix-btn--secondary"
                      onClick={() => setSubmitted(null)}
                    >
                      Submit another tool
                    </button>
                    <Link href="/" className="ix-btn ix-btn--primary">
                      Browse the Index <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="min-w-0 space-y-6 p-4 sm:p-8"
                  style={{
                    background: "var(--surface-raised)",
                    border: "1px solid var(--rule-strong)",
                    borderRadius: "var(--radius-md)",
                  }}
                  data-testid="form-submit-tool"
                >
                  <div className="pb-3" style={{ borderBottom: "2px solid var(--ink)" }}>
                    <h2 className="headline-3">Tool details</h2>
                    <p className="caption mt-1" style={{ color: "var(--graphite)" }}>
                      Fields marked * are required. We verify every listing from public pages on your site.
                    </p>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="body-small p-3"
                      style={{
                        background: "var(--surface-sunken)",
                        border: "1px solid var(--negative)",
                        color: "var(--negative)",
                        borderRadius: "var(--radius-sm)",
                      }}
                    >
                      {serverError}
                    </div>
                  )}

                  {/* Honeypot field — hidden from humans */}
                  <div aria-hidden="true" className="sr-only">
                    <label htmlFor="company_website_confirm">Leave this field empty</label>
                    <input
                      id="company_website_confirm"
                      name="company_website_confirm"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.company_website_confirm}
                      onChange={(e) => update("company_website_confirm", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label htmlFor="toolName" className="field-label uppercase block mb-1.5">
                        Tool name *
                      </label>
                      <input
                        id="toolName"
                        type="text"
                        required
                        maxLength={120}
                        placeholder="e.g. Acme Attribution"
                        value={form.toolName}
                        onChange={(e) => update("toolName", e.target.value)}
                        className="w-full px-3 py-2.5 text-[15px]"
                        style={inputStyle}
                        data-testid="input-tool-name"
                      />
                      {fieldErrors.toolName && (
                        <p className="caption mt-1" style={{ color: "var(--negative)" }}>{fieldErrors.toolName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="websiteUrl" className="field-label uppercase block mb-1.5">
                        Website URL *
                      </label>
                      <input
                        id="websiteUrl"
                        type="url"
                        required
                        maxLength={500}
                        placeholder="https://example.com"
                        value={form.websiteUrl}
                        onChange={(e) => update("websiteUrl", e.target.value)}
                        className="w-full px-3 py-2.5 text-[15px]"
                        style={inputStyle}
                        data-testid="input-website-url"
                      />
                      {fieldErrors.websiteUrl && (
                        <p className="caption mt-1" style={{ color: "var(--negative)" }}>{fieldErrors.websiteUrl}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label htmlFor="categorySelection" className="field-label uppercase block mb-1.5">
                        Category *
                      </label>
                      <select
                        id="categorySelection"
                        required
                        value={form.categorySelection}
                        onChange={(e) => {
                          update("categorySelection", e.target.value);
                          setFieldErrors((prev) => {
                            const next = { ...prev };
                            delete next.category;
                            return next;
                          });
                        }}
                        className="w-full px-3 py-2.5 text-[15px]"
                        style={inputStyle}
                        data-testid="select-category"
                      >
                        <option value="">Select a stage &amp; job…</option>
                        {categories.map((cat) =>
                          cat.subcategories.length > 0 ? (
                            <optgroup key={cat.id} label={cat.name}>
                              {cat.subcategories
                                .slice()
                                .sort((a, b) => a.order - b.order)
                                .map((sub) => (
                                  <option key={`${cat.id}::${sub.id}`} value={`${cat.id}::${sub.id}`}>
                                    {cat.name} — {sentenceCase(sub.name)}
                                  </option>
                                ))}
                            </optgroup>
                          ) : (
                            <option key={cat.id} value={`${cat.id}::`}>
                              {cat.name} (cross-stage / suite)
                            </option>
                          ),
                        )}
                      </select>
                      {fieldErrors.category && (
                        <p className="caption mt-1" style={{ color: "var(--negative)" }}>{fieldErrors.category}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="pricing" className="field-label uppercase block mb-1.5">
                        Pricing model *
                      </label>
                      <select
                        id="pricing"
                        required
                        value={form.pricing}
                        onChange={(e) => update("pricing", e.target.value)}
                        className="w-full px-3 py-2.5 text-[15px]"
                        style={inputStyle}
                        data-testid="select-pricing"
                      >
                        {PRICING_OPTIONS.map((p) => (
                          <option key={p} value={p}>
                            {PRICING_LABELS[p] ?? p}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.pricing && (
                        <p className="caption mt-1" style={{ color: "var(--negative)" }}>{fieldErrors.pricing}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="priceFrom" className="field-label uppercase block mb-1.5">
                      Starting price <span style={{ color: "var(--graphite)", textTransform: "none" }}>(optional)</span>
                    </label>
                    <input
                      id="priceFrom"
                      type="text"
                      maxLength={80}
                      placeholder="e.g. From $49/mo, Free tier available, or Contact sales"
                      value={form.priceFrom}
                      onChange={(e) => update("priceFrom", e.target.value)}
                      className="w-full px-3 py-2.5 text-[15px]"
                      style={inputStyle}
                      data-testid="input-price-from"
                    />
                    {fieldErrors.priceFrom && (
                      <p className="caption mt-1" style={{ color: "var(--negative)" }}>{fieldErrors.priceFrom}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between mb-1.5">
                      <label htmlFor="shortDescription" className="field-label uppercase">
                        Short description *
                      </label>
                      <span className="caption ix-tnum" style={{ color: "var(--graphite)" }}>
                        {form.shortDescription.length} / 1000
                      </span>
                    </div>
                    <textarea
                      id="shortDescription"
                      required
                      rows={4}
                      maxLength={1000}
                      placeholder="What marketing job does it do, who is it for, and what makes it distinct?"
                      value={form.shortDescription}
                      onChange={(e) => update("shortDescription", e.target.value)}
                      className="w-full px-3 py-2.5 text-[15px]"
                      style={inputStyle}
                      data-testid="textarea-description"
                    />
                    {fieldErrors.shortDescription && (
                      <p className="caption mt-1" style={{ color: "var(--negative)" }}>{fieldErrors.shortDescription}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 pt-2" style={{ borderTop: "1px solid var(--rule)" }}>
                    <div className="min-w-0">
                      <label htmlFor="contactName" className="field-label uppercase block mb-1.5">
                        Your name *
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        required
                        maxLength={120}
                        placeholder="Jane Doe"
                        value={form.contactName}
                        onChange={(e) => update("contactName", e.target.value)}
                        className="w-full px-3 py-2.5 text-[15px]"
                        style={inputStyle}
                        data-testid="input-contact-name"
                      />
                      {fieldErrors.contactName && (
                        <p className="caption mt-1" style={{ color: "var(--negative)" }}>{fieldErrors.contactName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contactEmail" className="field-label uppercase block mb-1.5">
                        Contact email *
                      </label>
                      <input
                        id="contactEmail"
                        type="email"
                        required
                        maxLength={200}
                        placeholder="jane@example.com"
                        value={form.contactEmail}
                        onChange={(e) => update("contactEmail", e.target.value)}
                        className="w-full px-3 py-2.5 text-[15px]"
                        style={inputStyle}
                        data-testid="input-contact-email"
                      />
                      {fieldErrors.contactEmail && (
                        <p className="caption mt-1" style={{ color: "var(--negative)" }}>{fieldErrors.contactEmail}</p>
                      )}
                    </div>
                  </div>

                  <div
                    className="p-4"
                    style={{
                      background: "var(--surface-sunken)",
                      border: "1px solid var(--rule-strong)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    <label htmlFor="backlinkUrl" className="field-label uppercase block mb-1">
                      Backlink URL{" "}
                      <span style={{ color: "var(--signal-text)", textTransform: "none", fontWeight: 500 }}>
                        (optional — fast-track approval + homepage highlight)
                      </span>
                    </label>
                    <p className="caption mb-2.5" style={{ color: "var(--graphite)" }}>
                      Paste the exact page on your site where you added our badge or link to{" "}
                      <code style={{ overflowWrap: "anywhere" }}>https://theaimarketingindex.com/</code>.
                    </p>
                    <input
                      id="backlinkUrl"
                      type="url"
                      maxLength={500}
                      placeholder="https://example.com/partners or https://example.com/"
                      value={form.backlinkUrl}
                      onChange={(e) => update("backlinkUrl", e.target.value)}
                      className="w-full px-3 py-2.5 text-[15px]"
                      style={inputStyle}
                      data-testid="input-backlink-url"
                    />
                    {fieldErrors.backlinkUrl && (
                      <p className="caption mt-1" style={{ color: "var(--negative)" }}>{fieldErrors.backlinkUrl}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="caption" style={{ color: "var(--graphite)" }}>
                      No fee. We never sell placements or ratings.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="ix-btn ix-btn--primary w-full justify-center sm:w-auto"
                      data-testid="button-submit-tool"
                    >
                      {submitting ? "Submitting…" : "Submit tool"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right column: Badge embed snippet */}
            <aside className="min-w-0 space-y-5 lg:sticky lg:top-28">
              <div
                className="min-w-0 p-4 sm:p-6"
                style={{
                  background: "var(--surface-raised)",
                  border: "1px solid var(--rule-strong)",
                  borderRadius: "var(--radius-md)",
                }}
                data-testid="badge-embed-box"
              >
                <p className="field-label uppercase" style={{ color: "var(--signal-text)" }}>
                  Badge embed
                </p>
                <h2 className="headline-3 mt-1">Featured on the Index</h2>
                <p className="body-small mt-2" style={{ color: "var(--graphite)" }}>
                  Add this badge to your homepage, footer, press page, or partners page. Every tool uses the same plain
                  link.
                </p>

                <div
                  className="mt-4 flex items-center justify-center p-5"
                  style={{
                    background: "var(--surface-sunken)",
                    border: "1px dashed var(--rule-strong)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <img
                    src="/badges/featured.svg"
                    alt="Featured on The AI Marketing Index"
                    width={232}
                    height={48}
                    className="h-12 w-auto"
                  />
                </div>

                <div className="mt-4 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="field-label uppercase" style={{ color: "var(--graphite)" }}>
                      HTML snippet
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="ix-btn ix-btn--secondary ix-btn--sm"
                      data-testid="button-copy-badge"
                    >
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
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--rule)",
                      borderRadius: "var(--radius-sm)",
                      fontFamily: "var(--font-mono)",
                      color: "var(--ink)",
                    }}
                  >
                    <code>{BADGE_SNIPPET}</code>
                  </pre>
                </div>

                <ul className="caption mt-4 space-y-1.5" style={{ color: "var(--graphite)" }}>
                  <li>• Standard followed link (no <code>rel=&quot;nofollow&quot;</code>, <code>sponsored</code>, or <code>ugc</code>).</li>
                  <li>• Placed on a public, indexable page on your domain.</li>
                  <li>• We re-check featured links periodically; if removed, the homepage highlight drops while your listing stays.</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
