import { NextResponse, type NextRequest } from "next/server";
import { findArticle } from "@/lib/content/store";

/** GET /api/articles/:slug — the full article, or 404. */
export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/api/articles/[slug]">,
) {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }
  return NextResponse.json(article);
}
