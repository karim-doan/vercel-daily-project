import { describe, expect, it } from "vitest";
import articlesJson from "@/content/articles.json";
import type { Article } from "@/lib/articles/types";
import { createArticleMetadata, createOpenGraph } from "./metadata";

describe("createOpenGraph", () => {
  it("falls back to the site-wide image", () => {
    const openGraph = createOpenGraph({ title: "Search" });

    expect(openGraph.images).toEqual([
      { url: "/opengraph-image", width: 1200, height: 630 },
    ]);
  });
});

describe("createArticleMetadata", () => {
  it("describes the article for search engines and social sharing", () => {
    const [article] = articlesJson as Article[];

    const metadata = createArticleMetadata(article);

    expect(metadata.title).toBe(article.title);
    expect(metadata.alternates?.canonical).toBe(`/articles/${article.slug}`);
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      images: [{ url: `/articles/${article.slug}/opengraph-image` }],
    });
  });
});
