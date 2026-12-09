import { useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Search } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { StageTabs } from "./StageTabs";

const destinations = [
  { href: "/category/general", label: "General" },
  { href: "/landscape", label: "Landscape" },
  { href: "/about", label: "About" },
];

/** The current stage, from /category/<stage>/... or a tool's stage passed in by the page. */
function stageFrom(location: string) {
  const m = location.match(/^\/category\/([^/]+)/);
  return m?.[1];
}

export function Header({ stage }: { stage?: string }) {
  const [location] = useLocation();
  const search = useRef<HTMLInputElement>(null);

  // "/" focuses search, as the design system asks.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      e.preventDefault();
      search.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="ix-header sticky top-0 z-50" style={{ borderBottom: "1px solid var(--rule)" }}>
      <div className="ix-header__top ix-wrap" style={{ borderBottom: "1px solid var(--rule)", paddingLeft: undefined }}>
        <Link href="/" className="flex shrink-0 items-center" aria-label="The AI Marketing Index, home" data-testid="text-logo">
          <img src="/brand/lockup-horizontal-reversed.svg" alt="The AI Marketing Index" className="logo-night h-6 w-auto sm:h-7" width={429} height={48} />
          <img src="/brand/lockup-horizontal.svg" alt="The AI Marketing Index" className="logo-paper h-6 w-auto sm:h-7" width={429} height={48} />
        </Link>

        <form action="/" method="get" role="search" className="ix-search hidden md:flex" onSubmit={() => search.current?.blur()}>
          <Search size={16} strokeWidth={1.5} aria-hidden="true" />
          <label htmlFor="header-search" className="sr-only">Search the Index</label>
          <input
            ref={search}
            id="header-search"
            name="search"
            type="search"
            placeholder="Search the Index"
            className="min-w-0 flex-1 bg-transparent text-[14px] text-[color:var(--ink)] outline-none placeholder:text-[color:var(--graphite)]"
            data-testid="input-header-search"
          />
          <kbd aria-hidden="true">/</kbd>
        </form>

        <div className="flex items-center gap-5">
          <nav aria-label="Main" className="ix-header__nav hidden lg:flex">
            {destinations.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                aria-current={location === d.href ? "page" : undefined}
                className="aria-[current=page]:underline underline-offset-[6px] decoration-[color:var(--signal)] decoration-2"
                data-testid={`link-nav-${d.label.toLowerCase()}`}
              >
                {d.label}
              </Link>
            ))}
          </nav>
          <Link href="/?focus=search" className="ix-btn ix-btn--secondary ix-btn--sm md:hidden" style={{ width: 32, padding: 0, justifyContent: "center" }} aria-label="Search the Index">
            <Search size={16} strokeWidth={1.5} />
          </Link>
          <ThemeToggle />
        </div>
      </div>
      <div className="ix-wrap flex items-center justify-between gap-4">
        <StageTabs current={stage ?? stageFrom(location)} />
        <nav aria-label="More" className="ix-header__nav hidden gap-4 text-[13px] sm:flex lg:hidden">
          {destinations.map((d) => (
            <Link key={d.href} href={d.href} className="whitespace-nowrap">
              {d.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
