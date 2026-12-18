import articlesJson from "@/content/articles.json";
import breakingNewsJson from "@/content/breaking-news.json";
import type {
  Article,
  ArticleSummary,
  BreakingNews,
  CategorySlug,
} from "@/lib/articles/types";

/**
 * Server-side content store. Only the Route Handlers under `app/api` read from
 * here; the rest of the app goes through the HTTP API via the repository.
 */

const articles = articlesJson as Article[];
const breakingNews = breakingNewsJson as BreakingNews[];

export interface ListArticlesParams {
  featured?: boolean;
  category?: CategorySlug;
  query?: string;
  limit?: number;
}

export interface ListTrendingParams {
  excludeSlug?: string;
  limit?: number;
}

function toSummary({ content, ...summary }: Article): ArticleSummary {
  return summary;
}

function byNewestFirst(a: { publishedAt: string }, b: { publishedAt: string }) {
  return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
}

function matchesQuery(article: Article, query: string): boolean {
  const haystack = [article.title, article.excerpt, ...article.content]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export function listArticles({
  featured,
  category,
  query,
  limit,
}: ListArticlesParams = {}): ArticleSummary[] {
  return articles
    .filter((article) => !featured || article.isFeatured)
    .filter((article) => !category || article.category === category)
    .filter((article) => !query || matchesQuery(article, query))
    .sort(byNewestFirst)
    .slice(0, limit)
    .map(toSummary);
}

export function findArticle(slug: string): Article | null {
  return articles.find((article) => article.slug === slug) ?? null;
}

export function listTrending({
  excludeSlug,
  limit,
}: ListTrendingParams = {}): ArticleSummary[] {
  return articles
    .filter((article) => article.slug !== excludeSlug)
    .sort((a, b) => a.trendingRank - b.trendingRank)
    .slice(0, limit)
    .map(toSummary);
}

export function listBreakingNews(): BreakingNews[] {
  return [...breakingNews].sort(byNewestFirst);
}
