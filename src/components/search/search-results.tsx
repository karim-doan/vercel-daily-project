import Link from "next/link";
import { ArticleGrid } from "@/components/article/article-grid";
import { buttonStyles } from "@/components/ui/button-styles";
import { getCategoryLabel } from "@/lib/articles/categories";
import type { ArticleSummary } from "@/lib/articles/types";
import { hasActiveFilters, type SearchFilters } from "@/lib/search/filters";

interface SearchResultsProps {
  articles: ArticleSummary[];
  filters: SearchFilters;
}

function describeFilters({ query, category }: SearchFilters): string {
  const parts = [];
  if (query) parts.push(`“${query}”`);
  if (category) parts.push(`in ${getCategoryLabel(category)}`);
  return parts.join(" ");
}

export function SearchResults({ articles, filters }: SearchResultsProps) {
  if (!hasActiveFilters(filters)) {
    return (
      <section aria-labelledby="results-heading">
        <h2 id="results-heading" className="mb-6 text-xl font-semibold">
          Recent articles
        </h2>
        <ArticleGrid articles={articles} label="Recent articles" />
      </section>
    );
  }

  if (articles.length === 0) {
    return (
      <section
        aria-live="polite"
        className="rounded-card border border-dashed border-line px-6 py-16 text-center"
      >
        <h2 className="text-xl font-semibold">No articles found</h2>
        <p className="mx-auto mt-2 max-w-md text-ink-muted">
          Nothing matched {describeFilters(filters)}. Try a different keyword or
          browse every category.
        </p>
        <Link
          href="/search"
          className={buttonStyles({ variant: "secondary", className: "mt-6" })}
        >
          Clear search
        </Link>
      </section>
    );
  }

  return (
    <section aria-labelledby="results-heading">
      <h2
        id="results-heading"
        aria-live="polite"
        className="mb-6 text-xl font-semibold"
      >
        {articles.length} {articles.length === 1 ? "result" : "results"} for{" "}
        {describeFilters(filters)}
      </h2>
      <ArticleGrid articles={articles} label="Search results" />
    </section>
  );
}
