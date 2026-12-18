import { getCategoryLabel } from "@/lib/articles/categories";
import { getArticleBySlug } from "@/lib/articles/repository";
import { createOgImage } from "@/lib/og-image";
import { OG_IMAGE_SIZE } from "@/lib/site";
import { generateArticleStaticParams } from "./article-route-helpers";

export const alt = "Vercel Daily article";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export const generateStaticParams = generateArticleStaticParams;

export default async function ArticleOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  return createOgImage({
    title: article?.title ?? "Vercel Daily",
    eyebrow: article ? getCategoryLabel(article.category) : undefined,
  });
}
