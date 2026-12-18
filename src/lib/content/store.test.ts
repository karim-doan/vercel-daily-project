import { describe, expect, it } from "vitest";
import {
  findArticle,
  listArticles,
  listBreakingNews,
  listTrending,
} from "./store";

describe("findArticle", () => {
  it("returns the full article for a known slug", () => {
    // Given a slug that exists
    // When the article is looked up
    const article = findArticle("streaming-first-rendering-goes-mainstream");

    // Then it includes its body content
    expect(article?.content.length).toBeGreaterThan(0);
  });

  it("returns null for an unknown slug", () => {
    expect(findArticle("does-not-exist")).toBeNull();
  });
});

describe("listArticles", () => {
  it("returns summaries without body content, newest first", () => {
    // Given the featured articles in the dataset
    // When they are listed
    const featured = listArticles({ featured: true });

    // Then bodies are stripped and dates are descending
    expect(featured.length).toBeGreaterThanOrEqual(6);
    expect(featured.every((article) => !("content" in article))).toBe(true);
    const dates = featured.map((article) => Date.parse(article.publishedAt));
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });

  it("matches the query case-insensitively", () => {
    // Given an upper-case query
    // When searching
    const results = listArticles({ query: "CACHING", limit: 5 });

    // Then matching articles are found
    expect(results.map((article) => article.slug)).toContain(
      "caching-is-a-product-decision-not-a-flag",
    );
  });

  it("filters by category", () => {
    const results = listArticles({ category: "security", limit: 5 });

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((article) => article.category === "security")).toBe(true);
  });

  it("caps the number of results at the limit", () => {
    expect(listArticles({ limit: 2 })).toHaveLength(2);
  });

  it("returns an empty list when nothing matches", () => {
    expect(listArticles({ query: "zzzzzz", limit: 5 })).toEqual([]);
  });
});

describe("listTrending", () => {
  it("excludes the current article and respects the limit", () => {
    // Given the article being read
    const currentSlug = "streaming-first-rendering-goes-mainstream";

    // When trending articles are requested for it
    const trending = listTrending({ excludeSlug: currentSlug, limit: 4 });

    // Then it is not recommended to itself
    expect(trending).toHaveLength(4);
    expect(trending.some((article) => article.slug === currentSlug)).toBe(false);
  });
});

describe("listBreakingNews", () => {
  it("returns items newest first", () => {
    expect(listBreakingNews()[0]?.id).toBe("bn-002");
  });
});
