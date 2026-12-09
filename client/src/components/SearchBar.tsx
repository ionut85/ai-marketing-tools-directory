import { forwardRef } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(function SearchBar(
  { value, onChange, placeholder = "Search tools, jobs or vendors", className },
  ref,
) {
  return (
    <div className={`ix-search w-full ${className ?? ""}`} style={{ height: 48, width: "100%", maxWidth: 560 }}>
      <Search size={18} strokeWidth={1.5} aria-hidden="true" />
      <label htmlFor="home-search" className="sr-only">Search the Index</label>
      <input
        ref={ref}
        id="home-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[15px] text-[color:var(--ink)] outline-none placeholder:text-[color:var(--graphite)]"
        data-testid="input-search"
      />
      {!value && (
        <kbd aria-hidden="true" className="hidden md:inline-block">
          /
        </kbd>
      )}
      {value && (
        <button type="button" onClick={() => onChange("")} aria-label="Clear search" className="ix-muted" data-testid="button-clear-search">
          <X size={16} strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
});
