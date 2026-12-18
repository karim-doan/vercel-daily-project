"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useState,
  useTransition,
  type FormEvent,
  type ReactNode,
} from "react";
import { buttonStyles } from "@/components/ui/button-styles";
import { Spinner } from "@/components/ui/spinner";
import type { Category, CategorySlug } from "@/lib/articles/types";
import { isCategorySlug } from "@/lib/articles/categories";
import {
  buildSearchHref,
  SEARCH_DEBOUNCE_MS,
  SEARCH_MIN_QUERY_LENGTH,
  type SearchFilters,
} from "@/lib/search/filters";
import { cx } from "@/lib/utils/cx";

interface SearchPanelProps {
  filters: SearchFilters;
  categories: readonly Category[];
  children: ReactNode;
}

export function SearchPanel({
  filters,
  categories,
  children,
}: SearchPanelProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(filters.query);
  const [category, setCategory] = useState<CategorySlug | undefined>(
    filters.category,
  );

  const applyFilters = useCallback(
    (next: SearchFilters) => {
      startTransition(() => router.replace(buildSearchHref(next)));
    },
    [router],
  );

  useEffect(() => {
    const term = query.trim();
    const isCleared = term === "" && filters.query !== "";
    const isNewSearch =
      term.length >= SEARCH_MIN_QUERY_LENGTH && term !== filters.query;
    if (!isCleared && !isNewSearch) return;

    const timer = setTimeout(
      () => applyFilters({ query: term, category }),
      SEARCH_DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [query, category, filters.query, applyFilters]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applyFilters({ query: query.trim(), category });
  }

  function handleCategoryChange(value: string) {
    const nextCategory = isCategorySlug(value) ? value : undefined;
    setCategory(nextCategory);
    applyFilters({ query: query.trim(), category: nextCategory });
  }

  return (
    <>
      <form
        action="/search"
        role="search"
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <label htmlFor="search-query" className="sr-only">
            Search articles
          </label>
          <input
            id="search-query"
            name="q"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles…"
            autoComplete="off"
            className="h-12 w-full rounded-control border border-line bg-canvas px-4 pr-11 text-base placeholder:text-ink-muted"
          />
          {isPending && (
            <span
              role="status"
              aria-label="Searching"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted"
            >
              <Spinner />
            </span>
          )}
        </div>
        <label htmlFor="search-category" className="sr-only">
          Filter by category
        </label>
        <select
          id="search-category"
          name="category"
          value={category ?? ""}
          onChange={(event) => handleCategoryChange(event.target.value)}
          className="h-12 rounded-control border border-line bg-canvas px-3 text-base"
        >
          <option value="">All categories</option>
          {categories.map(({ slug, label }) => (
            <option key={slug} value={slug}>
              {label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className={buttonStyles({ size: "lg", className: "h-12" })}
        >
          Search
        </button>
      </form>

      <div
        aria-busy={isPending}
        className={cx(
          "mt-10 transition-opacity",
          isPending && "opacity-50",
        )}
      >
        {children}
      </div>
    </>
  );
}
