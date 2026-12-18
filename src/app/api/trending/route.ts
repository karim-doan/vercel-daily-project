import { NextResponse, type NextRequest } from "next/server";
import { parseLimit } from "@/lib/content/params";
import { listTrending } from "@/lib/content/store";

/** GET /api/trending?exclude=slug&limit=4 — summaries ordered by trending rank. */
export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  return NextResponse.json(
    listTrending({
      excludeSlug: params.get("exclude") || undefined,
      limit: parseLimit(params.get("limit")),
    }),
  );
}
