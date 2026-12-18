import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import type { Article } from "@/lib/articles/types";
import { ArticleBody } from "./article-body";
import { ArticleHeader } from "./article-header";
import { ArticleImage } from "./article-image";
import { ArticlePaywall } from "./article-paywall";
import {
  TrendingArticles,
  TrendingArticlesSkeleton,
} from "./trending-articles";

interface ArticleViewProps {
  article: Article;
  hasFullAccess: boolean;
}

export function ArticleView({ article, hasFullAccess }: ArticleViewProps) {
  const [teaser] = article.content;

  return (
    <Container className="space-y-12 py-12">
      <ArticleHeader article={article} />
      <ArticleImage
        image={article.coverImage}
        priority
        sizes="(min-width: 1152px) 1088px, 100vw"
      />
      {hasFullAccess ? (
        <ArticleBody paragraphs={article.content} />
      ) : (
        <ArticlePaywall teaser={teaser} />
      )}
      <Suspense fallback={<TrendingArticlesSkeleton />}>
        <TrendingArticles excludeSlug={article.slug} />
      </Suspense>
    </Container>
  );
}
