import { useEffect, useRef, useState } from "react";

/** Filters, search and page live in the query string so Back and shared links restore the view. */
export const getParam = (key: string) =>
  typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get(key);

export const getList = (key: string) => getParam(key)?.split(",").filter(Boolean) ?? [];

/** Rewrites the current history entry (replace, not push), so a chip click doesn't add a Back step. */
export function setParams(values: Record<string, string | number | string[] | undefined>) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(values)) {
    const s = Array.isArray(value) ? value.join(",") : value == null ? "" : String(value);
    if (s) params.set(key, s);
    else params.delete(key);
  }
  const query = params.toString();
  const url = window.location.pathname + (query ? `?${query}` : "");
  if (url !== window.location.pathname + window.location.search) window.history.replaceState(window.history.state, "", url);
}

/** Page number kept in ?page=, back to 1 whenever `resetOn` changes (a new filter set or a new category). */
export function useUrlPage(resetOn: unknown) {
  const [page, setPage] = useState(() => Math.max(1, Number(getParam("page")) || 1));
  const previous = useRef(resetOn);
  useEffect(() => {
    if (previous.current === resetOn) return;
    previous.current = resetOn;
    setPage(1);
  }, [resetOn]);
  useEffect(() => setParams({ page: page > 1 ? page : undefined }), [page]);
  return [page, setPage] as const;
}
