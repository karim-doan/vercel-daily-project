import { notFound } from "next/navigation";
import { ArticleView } from "@/components/article/article-view";
import { getArticleBySlug } from "@/lib/articles/repository";

export {
  generateArticleMetadata as generateMetadata,
  generateArticleStaticParams as generateStaticParams,
} from "../article-route-helpers";

export default async function ArticlePreviewPage({
  params,
}: PageProps<"/articles/[slug]/preview">) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  return <ArticleView article={article} hasFullAccess={false} />;
}
