import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

import {
  getArticleBySlug,
  getArticleSlugs,
  getFeaturedArticles,
  getLatestBreakingNews,
  getTrendingArticles,
  searchArticles,
  TRENDING_ARTICLES_LIMIT,
} from "./repository";

const API = "https://api.test";
const fetchMock = vi.fn<(input: URL, init?: RequestInit) => Promise<Response>>();

function lastRequestedUrl(): URL {
  return fetchMock.mock.lastCall![0];
}

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", API);
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockResolvedValue(Response.json([]));
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("getFeaturedArticles", () => {
  it("requests featured articles from the articles endpoint", async () => {
    // Given an API that returns one featured article
    fetchMock.mockResolvedValue(Response.json([{ slug: "a" }]));

    // When featured articles are loaded
    const featured = await getFeaturedArticles();

    // Then the endpoint is called with the featured filter and the data is returned
    expect(lastRequestedUrl().href).toBe(`${API}/api/articles?featured=true`);
    expect(featured).toEqual([{ slug: "a" }]);
  });
});

describe("getArticleSlugs", () => {
  it("maps the article list to slugs", async () => {
    fetchMock.mockResolvedValue(Response.json([{ slug: "a" }, { slug: "b" }]));

    expect(await getArticleSlugs()).toEqual(["a", "b"]);
  });
});

describe("getArticleBySlug", () => {
  it("returns the article from the slug endpoint", async () => {
    fetchMock.mockResolvedValue(Response.json({ slug: "a", content: ["x"] }));

    const article = await getArticleBySlug("a");

    expect(lastRequestedUrl().href).toBe(`${API}/api/articles/a`);
    expect(article?.content).toEqual(["x"]);
  });

  it("returns null when the API responds with 404", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));

    expect(await getArticleBySlug("does-not-exist")).toBeNull();
  });

  it("encodes the slug in the request path", async () => {
    await getArticleBySlug("a/b");

    expect(lastRequestedUrl().pathname).toBe("/api/articles/a%2Fb");
  });
});

describe("getTrendingArticles", () => {
  it("excludes the current article and passes the limit", async () => {
    await getTrendingArticles("current");

    const { searchParams } = lastRequestedUrl();
    expect(searchParams.get("exclude")).toBe("current");
    expect(searchParams.get("limit")).toBe(String(TRENDING_ARTICLES_LIMIT));
  });
});

describe("searchArticles", () => {
  it("sends the query, category and limit", async () => {
    await searchArticles({ query: "caching", category: "ai", limit: 5 });

    const { searchParams } = lastRequestedUrl();
    expect(searchParams.get("q")).toBe("caching");
    expect(searchParams.get("category")).toBe("ai");
    expect(searchParams.get("limit")).toBe("5");
  });

  it("omits filters that were not provided", async () => {
    await searchArticles({ limit: 6 });

    expect(lastRequestedUrl().searchParams.has("q")).toBe(false);
    expect(lastRequestedUrl().searchParams.has("category")).toBe(false);
  });
});

describe("getLatestBreakingNews", () => {
  it("returns the first item of the list", async () => {
    fetchMock.mockResolvedValue(Response.json([{ id: "bn-002" }, { id: "bn-001" }]));

    expect((await getLatestBreakingNews())?.id).toBe("bn-002");
  });

  it("returns null when there is no breaking news", async () => {
    expect(await getLatestBreakingNews()).toBeNull();
  });
});

describe("API failures", () => {
  it("throws instead of rendering empty pages when the API errors", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));

    await expect(getFeaturedArticles()).rejects.toThrow(/500/);
  });
});
