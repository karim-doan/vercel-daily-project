import type { ArticleSummary } from "@/lib/articles/types";
import { ArticleCard } from "./article-card";

interface ArticleGridProps {
  articles: ArticleSummary[];
  label: string;
}

export function ArticleGrid({ articles, label }: ArticleGridProps) {
  return (
    <ul
      aria-label={label}
      className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
    >
      {articles.map((article) => (
        <li key={article.slug}>
          <ArticleCard article={article} />
        </li>
      ))}
    </ul>
  );
}
