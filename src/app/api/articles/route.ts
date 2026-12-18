import { NextResponse, type NextRequest } from "next/server";
import { parseCategory, parseLimit } from "@/lib/content/params";
import { listArticles } from "@/lib/content/store";

/**
 * GET /api/articles?featured=true&category=ai&q=caching&limit=5
 * Article summaries (no body), newest first.
 */
export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const category = parseCategory(params.get("category"));

  if (category === null) {
    return NextResponse.json({ error: "Unknown category" }, { status: 400 });
  }

  return NextResponse.json(
    listArticles({
      featured: params.get("featured") === "true",
      category,
      query: params.get("q")?.trim() || undefined,
      limit: parseLimit(params.get("limit")),
    }),
  );
}
