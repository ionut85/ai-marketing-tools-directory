import { Link } from "wouter";

/** The Index's own not-found body, shared by every missing page. */
export function NotFoundBody({ title, text }: { title: string; text: string }) {
  return (
    <main className="flex-1">
      <div className="ix-wrap ix-measure py-20">
        <h1 className="headline-1">{title}</h1>
        <p className="body mt-4" style={{ color: "var(--graphite)" }}>
          {text} <Link href="/">Browse all tools</Link>.
        </p>
      </div>
    </main>
  );
}
