interface PagerProps {
  page: number;
  totalPages: number;
  onPage: (page: number) => void;
}

/** Previous / numbered / next, as quiet ledger buttons; the current page marked in amber. */
export function Pager({ page, totalPages, onPage }: PagerProps) {
  if (totalPages <= 1) return null;
  const start = Math.max(1, Math.min(page - 3, totalPages - 6));
  const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => start + i);
  const go = (p: number) => {
    onPage(p);
    window.scrollTo({ top: 0 });
  };
  return (
    <nav className="ix-pager" aria-label="Pages" data-testid="pagination-controls">
      <button type="button" className="ix-btn ix-btn--secondary ix-btn--sm" disabled={page === 1} onClick={() => go(page - 1)} data-testid="button-prev-page">
        Previous
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          className="ix-btn ix-btn--secondary ix-btn--sm ix-tnum"
          style={p === page ? { borderColor: "var(--signal)", boxShadow: "inset 0 -2px 0 var(--signal)" } : undefined}
          aria-current={p === page ? "page" : undefined}
          onClick={() => go(p)}
          data-testid={`button-page-${p}`}
        >
          {p}
        </button>
      ))}
      <button type="button" className="ix-btn ix-btn--secondary ix-btn--sm" disabled={page === totalPages} onClick={() => go(page + 1)} data-testid="button-next-page">
        Next
      </button>
    </nav>
  );
}
