import { describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

import {
  getArticleBySlug,
  getFeaturedArticles,
  getLatestBreakingNews,
  getTrendingArticles,
  searchArticles,
  TRENDING_ARTICLES_LIMIT,
} from "./repository";

describe("getArticleBySlug", () => {
  it("returns the full article for a known slug", async () => {
    // Given a slug that exists
    // When the article is requested
    const article = await getArticleBySlug(
      "streaming-first-rendering-goes-mainstream",
    );

    // Then it includes its body content
    expect(article?.content.length).toBeGreaterThan(0);
  });

  it("returns null for an unknown slug", async () => {
    expect(await getArticleBySlug("does-not-exist")).toBeNull();
  });
});

describe("getFeaturedArticles", () => {
  it("returns summaries without body content, newest first", async () => {
    // Given featured articles in the dataset
    // When they are listed
    const featured = await getFeaturedArticles();

    // Then bodies are stripped and dates are descending
    expect(featured.length).toBeGreaterThanOrEqual(6);
    expect(featured.every((article) => !("content" in article))).toBe(true);
    const dates = featured.map((article) => Date.parse(article.publishedAt));
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });
});

describe("getTrendingArticles", () => {
  it("excludes the current article and respects the limit", async () => {
    // Given the article being read
    const currentSlug = "streaming-first-rendering-goes-mainstream";

    // When trending articles are requested for it
    const trending = await getTrendingArticles(currentSlug);

    // Then it is not recommended to itself
    expect(trending).toHaveLength(TRENDING_ARTICLES_LIMIT);
    expect(trending.some((article) => article.slug === currentSlug)).toBe(false);
  });
});

describe("searchArticles", () => {
  it("matches the query case-insensitively", async () => {
    // Given an upper-case query
    // When searching
    const results = await searchArticles({ query: "CACHING", limit: 5 });

    // Then matching articles are found
    expect(results.map((article) => article.slug)).toContain(
      "caching-is-a-product-decision-not-a-flag",
    );
  });

  it("filters by category", async () => {
    const results = await searchArticles({ category: "security", limit: 5 });

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((article) => article.category === "security")).toBe(true);
  });

  it("caps the number of results at the limit", async () => {
    const results = await searchArticles({ limit: 2 });

    expect(results).toHaveLength(2);
  });

  it("returns an empty list when nothing matches", async () => {
    const results = await searchArticles({ query: "zzzzzz", limit: 5 });

    expect(results).toEqual([]);
  });
});

describe("getLatestBreakingNews", () => {
  it("returns the most recent item", async () => {
    const news = await getLatestBreakingNews();

    expect(news?.id).toBe("bn-002");
  });
});
