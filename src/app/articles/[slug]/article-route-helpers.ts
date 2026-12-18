import type { Metadata } from "next";
import { getArticleBySlug, getArticleSlugs } from "@/lib/articles/repository";
import { createArticleMetadata } from "@/lib/metadata";

interface ArticleRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateArticleStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateArticleMetadata({
  params,
}: ArticleRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  return article ? createArticleMetadata(article) : {};
}
