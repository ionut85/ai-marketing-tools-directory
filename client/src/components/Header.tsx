import { useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Search } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { StageTabs } from "./StageTabs";

const destinations = [
  { href: "/category/general", label: "General" },
  { href: "/landscape", label: "Landscape" },
  { href: "/blog", label: "Blog" },
  { href: "/submit", label: "Submit" },
  { href: "/about", label: "About" },
];

/** The current stage, from /category/<stage>/... or a tool's stage passed in by the page. */
function stageFrom(location: string) {
  const m = location.match(/^\/category\/([^/]+)/);
  return m?.[1];
}

export function Header({ stage }: { stage?: string }) {
  const [location, navigate] = useLocation();
  const search = useRef<HTMLInputElement>(null);
  // The home page has its own live search box; one search per page.
  const onHome = location === "/";

  // "/" focuses search, as the design system asks: the home box on home, the header box elsewhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      e.preventDefault();
      (document.getElementById("home-search") ?? search.current)?.focus();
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

        <form
          action="/"
          method="get"
          role="search"
          className={`ix-search ${onHome ? "!hidden" : "hidden md:flex"}`}
          onSubmit={(e) => {
            e.preventDefault();
            const q = search.current?.value.trim() ?? "";
            navigate(q ? `/?search=${encodeURIComponent(q)}` : "/");
          }}
        >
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
                aria-current={location === d.href || (d.href === "/blog" && location.startsWith("/blog/")) ? "page" : undefined}
                className="aria-[current=page]:underline underline-offset-[6px] decoration-[color:var(--signal)] decoration-2"
                data-testid={`link-nav-${d.label.toLowerCase()}`}
              >
                {d.label}
              </Link>
            ))}
          </nav>
          {!onHome && (
            <Link href="/?focus=search" className="ix-btn ix-btn--secondary ix-btn--sm md:hidden" style={{ width: 40, height: 40, padding: 0, justifyContent: "center" }} aria-label="Search the Index">
              <Search size={16} strokeWidth={1.5} />
            </Link>
          )}
          <ThemeToggle />
        </div>
      </div>
      {/* On narrow screens the tabs and the other destinations share one row that scrolls sideways. */}
      <div className="ix-wrap ix-noscrollbar flex items-center gap-6 overflow-x-auto">
        <StageTabs current={stage ?? stageFrom(location)} />
        <nav aria-label="More" className="ix-header__nav ml-auto flex shrink-0 gap-4 pr-1 text-[13px] lg:hidden">
          {destinations.map((d) => (
            <Link key={d.href} href={d.href} aria-current={location === d.href || (d.href === "/blog" && location.startsWith("/blog/")) ? "page" : undefined} className="whitespace-nowrap">
              {d.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
