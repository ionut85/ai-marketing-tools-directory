import { Link } from "wouter";
import categoriesData from "@/data/categories.json";
import type { Category } from "@/lib/types";
import { sentenceCase } from "@/lib/ledger";
import { ArrowUpRight } from "lucide-react";

const categories = (categoriesData as Category[]).sort((a, b) => a.order - b.order);

const reading = [
  { href: "https://lumapartners.com/lumascapes/", label: "AI Lumascape" },
  { href: "https://uof.digital/introducing-the-u-of-digitals-ai-in-ad-tech-knowledgescape/", label: "AI Knowledgescape" },
  { href: "https://phiture.com/mobilegrowthstack/what-is-the-mobile-growth-stack/", label: "Mobile Growth Stack" },
  {
    href: "https://www.linkedin.com/posts/hugo-gersanois-36633619_ai-marketing-tools-landscape-2023-winter-activity-7135700718711181314-PFMw",
    label: "AI Marketing Tools 2023",
  },
  { href: "https://maddb.ai/", label: "M.A.D" },
  { href: "https://tipsheet.ai", label: "tipsheet" },
  { href: "https://theturingmarketer.substack.com/", label: "Turing Marketer" },
  { href: "https://mobiledevmemo.com/", label: "Mobile Dev Memo" },
];

/** The only place on a standard page that names HYPD: the publisher line. */
export function Footer() {
  return (
    <footer style={{ background: "var(--surface)" }}>
      <div className="ix-wrap">
      <div className="ix-footer">
        <div>
          <img src="/brand/lockup-horizontal-reversed.svg" alt="The AI Marketing Index" className="logo-night h-6 w-auto" width={429} height={48} loading="lazy" />
          <img src="/brand/lockup-horizontal.svg" alt="The AI Marketing Index" className="logo-paper h-6 w-auto" width={429} height={48} loading="lazy" />
          <p className="body-small mt-4 max-w-xs" style={{ color: "var(--graphite)" }}>
            The independent reference for choosing AI in marketing.
          </p>
          <p className="ix-publisher">
            Published by{" "}
            <a href="https://www.hypd.ai/" target="_blank" rel="noopener" data-testid="link-footer-hypd" style={{ color: "var(--ink)", textDecoration: "none" }}>
              <strong>HYPD</strong>
            </a>
          </p>
        </div>

        <div>
          <h5>Browse</h5>
          <ul>
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.id}`} data-testid={`link-footer-category-${c.id}`}>{c.name}</Link>
              </li>
            ))}
            <li><Link href="/landscape" data-testid="link-footer-landscape">Landscape</Link></li>
          </ul>
        </div>

        <div>
          <h5>Read</h5>
          <ul>
            {reading.map((r) => (
              <li key={r.href}>
                <a href={r.href} target="_blank" rel="noopener noreferrer">{r.label} <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" className="inline-block align-[-2px]" /></a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5>The Index</h5>
          <ul>
            <li><Link href="/blog" data-testid="link-footer-blog">Blog</Link></li>
            <li><Link href="/about" data-testid="link-footer-about">About</Link></li>
            <li><Link href="/verified" data-testid="link-footer-verified">Verified profiles</Link></li>
            <li>
              <Link href="/submit" data-testid="link-submit-tool">Submit a tool</Link>
            </li>
          </ul>
        </div>
      </div>

      </div>
      <div className="ix-wrap pb-10">
        <div className="grid grid-cols-2 gap-6 pt-6 sm:grid-cols-4" style={{ borderTop: "1px solid var(--rule)" }}>
          {categories
            .filter((c) => c.subcategories.length > 0)
            .map((c) => (
              <div key={c.id}>
                <Link href={`/category/${c.id}`} className="field-label uppercase" style={{ color: `var(--stage-${c.id})`, textDecoration: "none" }} data-testid={`link-footer-subcat-group-${c.id}`}>
                  {c.name}
                </Link>
                <ul className="mt-2 grid gap-1.5">
                  {c.subcategories.map((s) => (
                    <li key={s.id}>
                      <Link href={`/category/${c.id}/${s.id}`} className="caption" style={{ color: "var(--graphite)", textDecoration: "none" }} data-testid={`link-footer-subcategory-${s.id}`}>
                        {sentenceCase(s.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </div>
    </footer>
  );
}
