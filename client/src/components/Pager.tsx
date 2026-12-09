interface PagerProps {
  page: number;
  totalPages: number;
  onPage: (page: number) => void;
}

/** First, last and the pages around the current one; phones get previous / "Page x of y" / next. */
export function Pager({ page, totalPages, onPage }: PagerProps) {
  if (totalPages <= 1) return null;
  const nearby = [1, totalPages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= totalPages);
  const pages = Array.from(new Set(nearby)).sort((a, b) => a - b);
  const go = (p: number) => {
    onPage(p);
    const results = document.getElementById("results");
    if (results) results.scrollIntoView({ block: "start" });
    else window.scrollTo({ top: 0 });
  };
  return (
    <nav className="ix-pager" aria-label="Pages" data-testid="pagination-controls">
      <button type="button" className="ix-btn ix-btn--secondary ix-btn--sm" disabled={page === 1} onClick={() => go(page - 1)} data-testid="button-prev-page">
        Previous
      </button>
      <span className="field-label ix-tnum px-2 sm:hidden" style={{ color: "var(--graphite)" }}>
        Page {page} of {totalPages}
      </span>
      {pages.map((p, i) => (
        <span key={p} className="hidden items-center gap-2 sm:inline-flex">
          {i > 0 && p - pages[i - 1] > 1 && <span aria-hidden="true" style={{ color: "var(--graphite)" }}>…</span>}
          <button
            type="button"
            className="ix-btn ix-btn--sm ix-tnum ix-pager__page"
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
            onClick={() => go(p)}
            data-testid={`button-page-${p}`}
          >
            {p}
          </button>
        </span>
      ))}
      <button type="button" className="ix-btn ix-btn--secondary ix-btn--sm" disabled={page === totalPages} onClick={() => go(page + 1)} data-testid="button-next-page">
        Next
      </button>
    </nav>
  );
}
