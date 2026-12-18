import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET as getArticles } from "./articles/route";
import { GET as getArticle } from "./articles/[slug]/route";
import { GET as getBreakingNews } from "./breaking-news/route";
import { GET as getTrending } from "./trending/route";

const request = (path: string) => new NextRequest(`http://localhost${path}`);
const slugContext = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("GET /api/articles", () => {
  it("lists featured article summaries", async () => {
    // Given a request for featured articles
    // When the endpoint responds
    const response = await getArticles(request("/api/articles?featured=true"));
    const body = await response.json();

    // Then it returns summaries without bodies
    expect(response.status).toBe(200);
    expect(body.length).toBeGreaterThanOrEqual(6);
    expect(body[0]).not.toHaveProperty("content");
  });

  it("applies the search query, category and limit", async () => {
    const response = await getArticles(
      request("/api/articles?q=caching&category=engineering&limit=1"),
    );
    const body = await response.json();

    expect(body.length).toBeLessThanOrEqual(1);
  });

  it("rejects an unknown category with 400", async () => {
    const response = await getArticles(request("/api/articles?category=nope"));

    expect(response.status).toBe(400);
  });
});

describe("GET /api/articles/:slug", () => {
  it("returns the full article", async () => {
    const response = await getArticle(
      request("/api/articles/x"),
      slugContext("streaming-first-rendering-goes-mainstream"),
    );

    expect(response.status).toBe(200);
    expect((await response.json()).content.length).toBeGreaterThan(0);
  });

  it("returns 404 for an unknown slug", async () => {
    const response = await getArticle(
      request("/api/articles/x"),
      slugContext("does-not-exist"),
    );

    expect(response.status).toBe(404);
  });
});

describe("GET /api/trending", () => {
  it("excludes the given slug and honours the limit", async () => {
    const slug = "streaming-first-rendering-goes-mainstream";
    const response = await getTrending(
      request(`/api/trending?exclude=${slug}&limit=3`),
    );
    const body = await response.json();

    expect(body).toHaveLength(3);
    expect(body.some((article: { slug: string }) => article.slug === slug)).toBe(false);
  });
});

describe("GET /api/breaking-news", () => {
  it("returns the newest item first", async () => {
    const body = await (await getBreakingNews()).json();

    expect(body[0].id).toBe("bn-002");
  });
});
