import { cacheLife, cacheTag } from "next/cache";
import { apiGet } from "@/lib/content/client";
import type {
  Article,
  ArticleSummary,
  BreakingNews,
  CategorySlug,
} from "./types";

export const TRENDING_ARTICLES_LIMIT = 4;

interface SearchArticlesParams {
  query?: string;
  category?: CategorySlug;
  limit: number;
}

async function getList<T>(path: string, params?: Record<string, string | number | boolean | undefined>) {
  return (await apiGet<T[]>(path, params)) ?? [];
}

export async function getFeaturedArticles(): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  return getList<ArticleSummary>("/api/articles", { featured: true });
}

export async function getArticleSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  const articles = await getList<ArticleSummary>("/api/articles");
  return articles.map((article) => article.slug);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles", `article:${slug}`);

  return apiGet<Article>(`/api/articles/${encodeURIComponent(slug)}`);
}

export async function getTrendingArticles(
  excludeSlug?: string,
): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("trending");

  return getList<ArticleSummary>("/api/trending", {
    exclude: excludeSlug,
    limit: TRENDING_ARTICLES_LIMIT,
  });
}

export async function searchArticles({
  query,
  category,
  limit,
}: SearchArticlesParams): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  return getList<ArticleSummary>("/api/articles", { q: query, category, limit });
}

export async function getLatestBreakingNews(): Promise<BreakingNews | null> {
  "use cache";
  cacheLife("seconds");
  cacheTag("breaking-news");

  const [latest] = await getList<BreakingNews>("/api/breaking-news");
  return latest ?? null;
}
