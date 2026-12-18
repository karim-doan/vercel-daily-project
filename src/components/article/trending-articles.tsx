import { SectionHeading } from "@/components/ui/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import { getTrendingArticles } from "@/lib/articles/repository";
import { ArticleGrid } from "./article-grid";

export async function TrendingArticles({
  excludeSlug,
}: {
  excludeSlug: string;
}) {
  const articles = await getTrendingArticles(excludeSlug);

  return (
    <section aria-labelledby="trending-heading">
      <SectionHeading
        id="trending-heading"
        title="Trending now"
        description="What readers are opening right now."
      />
      <ArticleGrid articles={articles} label="Trending articles" />
    </section>
  );
}

export function TrendingArticlesSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading trending articles">
      <Skeleton className="mb-6 h-8 w-48" />
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="aspect-video rounded-card" />
        ))}
      </div>
    </section>
  );
}
