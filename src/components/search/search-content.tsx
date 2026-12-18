import { CATEGORIES } from "@/lib/articles/categories";
import { searchArticles } from "@/lib/articles/repository";
import {
  hasActiveFilters,
  parseSearchFilters,
  RECENT_ARTICLES_LIMIT,
  SEARCH_RESULTS_LIMIT,
} from "@/lib/search/filters";
import { SearchPanel } from "./search-panel";
import { SearchResults } from "./search-results";

interface SearchContentProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function SearchContent({ searchParams }: SearchContentProps) {
  const filters = parseSearchFilters(await searchParams);
  const articles = await searchArticles({
    query: filters.query || undefined,
    category: filters.category,
    limit: hasActiveFilters(filters)
      ? SEARCH_RESULTS_LIMIT
      : RECENT_ARTICLES_LIMIT,
  });

  return (
    <SearchPanel filters={filters} categories={CATEGORIES}>
      <SearchResults articles={articles} filters={filters} />
    </SearchPanel>
  );
}
