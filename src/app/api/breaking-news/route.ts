import { NextResponse } from "next/server";
import { listBreakingNews } from "@/lib/content/store";

/** GET /api/breaking-news — breaking news items, newest first. */
export function GET() {
  return NextResponse.json(listBreakingNews());
}
