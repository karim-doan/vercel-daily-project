import { describe, expect, it } from "vitest";
import articlesJson from "@/content/articles.json";
import type { Article } from "@/lib/articles/types";
import { createArticleMetadata, createOpenGraph } from "./metadata";

describe("createOpenGraph", () => {
  it("falls back to the site-wide image", () => {
    // Given a page that does not provide its own image
    // When Open Graph metadata is created
    const openGraph = createOpenGraph({ title: "Search" });

    // Then the site image is used so shares are never image-less
    expect(openGraph.images).toEqual([
      { url: "/opengraph-image", width: 1200, height: 630 },
    ]);
  });
});

describe("createArticleMetadata", () => {
  it("describes the article for search engines and social sharing", () => {
    // Given an article
    const [article] = articlesJson as Article[];

    // When its metadata is created
    const metadata = createArticleMetadata(article);

    // Then title, canonical URL and the article's own image are set
    expect(metadata.title).toBe(article.title);
    expect(metadata.alternates?.canonical).toBe(`/articles/${article.slug}`);
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      images: [{ url: `/articles/${article.slug}/opengraph-image` }],
    });
  });
});
