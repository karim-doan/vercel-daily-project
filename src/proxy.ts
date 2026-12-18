import { NextResponse, type NextRequest } from "next/server";
import {
  SUBSCRIPTION_ACTIVE_VALUE,
  SUBSCRIPTION_COOKIE_NAME,
} from "@/lib/subscription/constants";

const PREVIEW_SEGMENT = "/preview";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isSubscribed =
    request.cookies.get(SUBSCRIPTION_COOKIE_NAME)?.value ===
    SUBSCRIPTION_ACTIVE_VALUE;
  const isPreviewPath = pathname.endsWith(PREVIEW_SEGMENT);

  if (isSubscribed && isPreviewPath) {
    const fullArticleUrl = request.nextUrl.clone();
    fullArticleUrl.pathname = pathname.slice(0, -PREVIEW_SEGMENT.length);
    return NextResponse.redirect(fullArticleUrl);
  }

  if (!isSubscribed && !isPreviewPath) {
    const previewUrl = request.nextUrl.clone();
    previewUrl.pathname = `${pathname}${PREVIEW_SEGMENT}`;
    return NextResponse.rewrite(previewUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    {
      source: "/articles/:slug",
      missing: [{ type: "header", key: "next-action" }],
    },
    {
      source: "/articles/:slug/preview",
      missing: [{ type: "header", key: "next-action" }],
    },
  ],
};
