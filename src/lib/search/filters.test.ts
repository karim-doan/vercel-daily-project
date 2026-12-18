import { describe, expect, it } from "vitest";
import {
  buildSearchHref,
  hasActiveFilters,
  parseSearchFilters,
} from "./filters";

describe("parseSearchFilters", () => {
  it("trims the query and keeps a valid category", () => {
    const params = { q: "  caching  ", category: "engineering" };

    const filters = parseSearchFilters(params);

    expect(filters).toEqual({ query: "caching", category: "engineering" });
  });

  it("drops an unknown category", () => {
    const params = { category: "sports" };

    const filters = parseSearchFilters(params);

    expect(filters.category).toBeUndefined();
  });

  it("uses the first value when a param is repeated", () => {
    const params = { q: ["first", "second"] };

    const filters = parseSearchFilters(params);

    expect(filters.query).toBe("first");
  });
});

describe("hasActiveFilters", () => {
  it("is false when nothing is searched", () => {
    expect(hasActiveFilters({ query: "" })).toBe(false);
  });

  it("is true when only a category is selected", () => {
    expect(hasActiveFilters({ query: "", category: "ai" })).toBe(true);
  });
});

describe("buildSearchHref", () => {
  it("omits empty filters so cleared searches return to /search", () => {
    expect(buildSearchHref({ query: "" })).toBe("/search");
  });

  it("encodes the query and category into the URL", () => {
    const href = buildSearchHref({ query: "edge cache", category: "security" });

    expect(href).toBe("/search?q=edge+cache&category=security");
  });
});
