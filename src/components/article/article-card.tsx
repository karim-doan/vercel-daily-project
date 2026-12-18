import Link from "next/link";
import { getCategoryLabel } from "@/lib/articles/categories";
import type { ArticleSummary } from "@/lib/articles/types";
import { formatPublishDate } from "@/lib/utils/format-date";
import { ArticleImage } from "./article-image";

interface ArticleCardProps {
  article: ArticleSummary;
  priority?: boolean;
}

export function ArticleCard({ article, priority }: ArticleCardProps) {
  return (
    <article className="group relative flex h-full flex-col">
      <ArticleImage
        image={article.coverImage}
        priority={priority}
        sizes="(min-width: 1152px) 352px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="mt-5 flex items-center gap-2 text-sm text-ink-muted">
        <span className="font-medium uppercase tracking-wider">
          {getCategoryLabel(article.category)}
        </span>
        <span aria-hidden="true">·</span>
        <time dateTime={article.publishedAt}>
          {formatPublishDate(article.publishedAt)}
        </time>
      </div>
      <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight">
        <Link
          href={`/articles/${article.slug}`}
          className="after:absolute after:inset-0 group-hover:underline"
        >
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-base text-ink-muted">
        {article.excerpt}
      </p>
    </article>
  );
}
