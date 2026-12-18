import Link from "next/link";
import { getCategoryLabel } from "@/lib/articles/categories";
import type { ArticleSummary } from "@/lib/articles/types";
import { buildSearchHref } from "@/lib/search/filters";
import { formatPublishDate } from "@/lib/utils/format-date";

export function ArticleHeader({ article }: { article: ArticleSummary }) {
  return (
    <header className="mx-auto max-w-3xl">
      <Link
        href={buildSearchHref({ query: "", category: article.category })}
        className="text-xs font-medium uppercase tracking-wide text-ink-muted hover:text-ink"
      >
        {getCategoryLabel(article.category)}
      </Link>
      <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 text-lg text-ink-muted">{article.excerpt}</p>
      <p className="mt-6 text-sm text-ink-muted">
        <span className="font-medium text-ink">{article.author.name}</span>
        {", "}
        {article.author.role}
        <span aria-hidden="true"> · </span>
        <time dateTime={article.publishedAt}>
          {formatPublishDate(article.publishedAt)}
        </time>
      </p>
    </header>
  );
}
