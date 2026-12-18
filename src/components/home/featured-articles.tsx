import Link from "next/link";
import { ArticleGrid } from "@/components/article/article-grid";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ArticleSummary } from "@/lib/articles/types";

export function FeaturedArticles({
  articles,
}: {
  articles: ArticleSummary[];
}) {
  return (
    <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-4">
      <Container className="pb-24 pt-8">
        <SectionHeading
          id="featured-heading"
          title="Featured"
          description="Handpicked stories from the team."
          action={
            <Link
              href="/search"
              className="text-base text-ink-muted hover:text-ink"
            >
              View all
            </Link>
          }
        />
        <ArticleGrid articles={articles} label="Featured articles" />
      </Container>
    </section>
  );
}
