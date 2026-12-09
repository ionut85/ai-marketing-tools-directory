import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SEO title="Page not found" noindex />
      <Header />
      <main className="flex-1">
        <div className="ix-wrap py-20" style={{ maxWidth: "var(--layout-text)" }}>
          <h1 className="headline-1">This page isn't in the Index</h1>
          <p className="body mt-4" style={{ color: "var(--graphite)" }}>
            The link may be old, or the tool may have moved. <Link href="/">Browse all tools</Link>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
