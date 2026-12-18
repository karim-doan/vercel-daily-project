import { isCategorySlug } from "@/lib/articles/categories";
import type { CategorySlug } from "@/lib/articles/types";

export const SEARCH_MIN_QUERY_LENGTH = 3;
export const SEARCH_DEBOUNCE_MS = 400;
export const SEARCH_RESULTS_LIMIT = 5;
export const RECENT_ARTICLES_LIMIT = 6;

export interface SearchFilters {
  query: string;
  category?: CategorySlug;
}

type RawSearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export function parseSearchFilters(params: RawSearchParams): SearchFilters {
  const category = firstValue(params.category);
  return {
    query: firstValue(params.q).trim(),
    category: isCategorySlug(category) ? category : undefined,
  };
}

export function hasActiveFilters({ query, category }: SearchFilters): boolean {
  return query !== "" || category !== undefined;
}

export function buildSearchHref({ query, category }: SearchFilters): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (category) params.set("category", category);
  const queryString = params.toString();
  return queryString ? `/search?${queryString}` : "/search";
}
