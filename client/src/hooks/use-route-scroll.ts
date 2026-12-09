import { useLayoutEffect, useRef } from "react";
import { useLocation } from "wouter";

const positions = new Map<string, number>();
let poppedState = false;
const entryKey = () => window.location.pathname + window.location.search;

if (typeof window !== "undefined") {
  window.history.scrollRestoration = "manual";
  window.addEventListener("popstate", () => (poppedState = true));
  let queued = false;
  window.addEventListener(
    "scroll",
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        positions.set(entryKey(), window.scrollY);
        queued = false;
      });
    },
    { passive: true },
  );
}

/**
 * A new page opens at the top with focus on its h1 (so screen readers hear the change);
 * Back and Forward return to where the reader left that page.
 */
export function useRouteScroll() {
  const [path] = useLocation();
  const firstRender = useRef(true);
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (poppedState) {
      poppedState = false;
      const y = positions.get(entryKey()) ?? 0;
      requestAnimationFrame(() => window.scrollTo(0, y));
      return;
    }
    window.scrollTo(0, 0);
    const heading = document.querySelector<HTMLElement>("main h1, h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }, [path]);
}
