import { NextRequest } from "next/server";

type QueryParams = Record<string, string | number | boolean | undefined>;

const BUILD_PHASE = "phase-production-build";

function getApiBaseUrl(): string {
  if (process.env.API_BASE_URL) return process.env.API_BASE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

function buildUrl(base: string, path: string, params: QueryParams): URL {
  const url = new URL(path, base);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }
  return url;
}

/**
 * `next build` prerenders pages before any server is listening, so an HTTP
 * request to this app's own API cannot succeed. During the build only, call the
 * same Route Handlers in-process so prerendered output matches what the API
 * serves at runtime.
 */
async function callRouteHandler(url: URL): Promise<Response> {
  const request = new NextRequest(url);
  const { pathname } = url;

  if (pathname === "/api/articles") {
    return (await import("@/app/api/articles/route")).GET(request);
  }
  if (pathname === "/api/trending") {
    return (await import("@/app/api/trending/route")).GET(request);
  }
  if (pathname === "/api/breaking-news") {
    return (await import("@/app/api/breaking-news/route")).GET();
  }

  const article = pathname.match(/^\/api\/articles\/([^/]+)$/);
  if (article) {
    const slug = decodeURIComponent(article[1]);
    return (await import("@/app/api/articles/[slug]/route")).GET(request, {
      params: Promise.resolve({ slug }),
    });
  }

  return new Response(null, { status: 404 });
}

/**
 * GETs JSON from this app's content API. Resolves to `null` on 404 and throws
 * on any other failure, so a broken API fails loudly instead of rendering empty
 * pages. Callers are `use cache` functions, so Next.js caches the result
 * according to their `cacheLife`.
 */
export async function apiGet<T>(
  path: string,
  params: QueryParams = {},
): Promise<T | null> {
  const url = buildUrl(getApiBaseUrl(), path, params);
  const response =
    process.env.NEXT_PHASE === BUILD_PHASE
      ? await callRouteHandler(url)
      : await fetch(url, { headers: { accept: "application/json" } });

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${url.pathname}${url.search}`);
  }
  return (await response.json()) as T;
}
