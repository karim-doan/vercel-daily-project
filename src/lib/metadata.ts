import type { Metadata } from "next";
import type { Article } from "@/lib/articles/types";
import { OG_IMAGE_SIZE, siteConfig } from "@/lib/site";

type OpenGraph = NonNullable<Metadata["openGraph"]>;

export function createOpenGraph(overrides: OpenGraph): OpenGraph {
  return {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    images: [{ url: "/opengraph-image", ...OG_IMAGE_SIZE }],
    ...overrides,
  } as OpenGraph;
}

export function createArticleMetadata(article: Article): Metadata {
  const path = `/articles/${article.slug}`;

  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author.name }],
    alternates: { canonical: path },
    openGraph: createOpenGraph({
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: path,
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: [{ url: `${path}/opengraph-image`, ...OG_IMAGE_SIZE }],
    }),
  };
}
