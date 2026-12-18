import { NextResponse } from "next/server";
import { listBreakingNews } from "@/lib/content/store";

export function GET() {
  return NextResponse.json(listBreakingNews());
}
