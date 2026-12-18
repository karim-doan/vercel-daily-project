import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { proxy } from "./proxy";
import {
  SUBSCRIPTION_ACTIVE_VALUE,
  SUBSCRIPTION_COOKIE_NAME,
} from "@/lib/subscription/constants";

function createRequest(path: string, { subscribed = false } = {}) {
  const headers = subscribed
    ? { cookie: `${SUBSCRIPTION_COOKIE_NAME}=${SUBSCRIPTION_ACTIVE_VALUE}` }
    : undefined;
  return new NextRequest(`http://localhost:3000${path}`, { headers });
}

describe("proxy paywall", () => {
  it("rewrites a non-subscriber to the article preview", () => {
    // Given a visitor without a subscription cookie
    const request = createRequest("/articles/my-story");

    // When they request the full article
    const response = proxy(request);

    // Then the request is rewritten to the preview route
    expect(response.headers.get("x-middleware-rewrite")).toContain(
      "/articles/my-story/preview",
    );
  });

  it("lets a subscriber reach the full article", () => {
    // Given a subscribed visitor
    const request = createRequest("/articles/my-story", { subscribed: true });

    // When they request the full article
    const response = proxy(request);

    // Then nothing is rewritten or redirected
    expect(response.headers.get("x-middleware-rewrite")).toBeNull();
    expect(response.status).toBe(200);
  });

  it("redirects a subscriber away from the preview", () => {
    // Given a subscribed visitor on the preview URL
    const request = createRequest("/articles/my-story/preview", {
      subscribed: true,
    });

    // When the proxy runs
    const response = proxy(request);

    // Then they are sent to the full article
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "http://localhost:3000/articles/my-story",
    );
  });

  it("keeps a non-subscriber on the preview", () => {
    const response = proxy(createRequest("/articles/my-story/preview"));

    expect(response.headers.get("x-middleware-rewrite")).toBeNull();
    expect(response.status).toBe(200);
  });
});
