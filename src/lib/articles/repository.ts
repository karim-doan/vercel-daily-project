import { cacheLife, cacheTag } from "next/cache";
import { articles } from "@/data/articles";
import { breakingNews } from "@/data/breaking-news";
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

function toSummary({ content, ...summary }: Article): ArticleSummary {
  return summary;
}

function byNewestFirst(a: Article, b: Article): number {
  return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
}

function matchesQuery(article: Article, query: string): boolean {
  const haystack = [article.title, article.excerpt, ...article.content]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export async function getFeaturedArticles(): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  return articles
    .filter((article) => article.isFeatured)
    .sort(byNewestFirst)
    .map(toSummary);
}

export async function getArticleSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  return articles.map((article) => article.slug);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles", `article:${slug}`);

  return articles.find((article) => article.slug === slug) ?? null;
}

export async function getTrendingArticles(
  excludeSlug?: string,
): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("trending");

  return articles
    .filter((article) => article.slug !== excludeSlug)
    .sort((a, b) => a.trendingRank - b.trendingRank)
    .slice(0, TRENDING_ARTICLES_LIMIT)
    .map(toSummary);
}

export async function searchArticles({
  query,
  category,
  limit,
}: SearchArticlesParams): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  return articles
    .filter((article) => !category || article.category === category)
    .filter((article) => !query || matchesQuery(article, query))
    .sort(byNewestFirst)
    .slice(0, limit)
    .map(toSummary);
}

export async function getLatestBreakingNews(): Promise<BreakingNews | null> {
  "use cache";
  cacheLife("seconds");
  cacheTag("breaking-news");

  const [latest] = [...breakingNews].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
  return latest ?? null;
}
