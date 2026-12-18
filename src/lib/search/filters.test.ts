import { describe, expect, it } from "vitest";
import {
  buildSearchHref,
  hasActiveFilters,
  parseSearchFilters,
} from "./filters";

describe("parseSearchFilters", () => {
  it("trims the query and keeps a valid category", () => {
    // Given raw URL params with padded query and a known category
    const params = { q: "  caching  ", category: "engineering" };

    // When they are parsed
    const filters = parseSearchFilters(params);

    // Then the query is trimmed and the category is kept
    expect(filters).toEqual({ query: "caching", category: "engineering" });
  });

  it("drops an unknown category", () => {
    // Given a category that does not exist
    const params = { category: "sports" };

    // When they are parsed
    const filters = parseSearchFilters(params);

    // Then no category filter is applied
    expect(filters.category).toBeUndefined();
  });

  it("uses the first value when a param is repeated", () => {
    // Given a repeated query param
    const params = { q: ["first", "second"] };

    // When they are parsed
    const filters = parseSearchFilters(params);

    // Then only the first value is used
    expect(filters.query).toBe("first");
  });
});

describe("hasActiveFilters", () => {
  it("is false when nothing is searched", () => {
    // Given empty filters
    // When checking for active filters
    // Then the default (recent articles) state applies
    expect(hasActiveFilters({ query: "" })).toBe(false);
  });

  it("is true when only a category is selected", () => {
    expect(hasActiveFilters({ query: "", category: "ai" })).toBe(true);
  });
});

describe("buildSearchHref", () => {
  it("omits empty filters so cleared searches return to /search", () => {
    // Given no query and no category
    // When building the href
    // Then it is the bare search route
    expect(buildSearchHref({ query: "" })).toBe("/search");
  });

  it("encodes the query and category into the URL", () => {
    // Given a query with a space and a category
    const href = buildSearchHref({ query: "edge cache", category: "security" });

    // Then both are persisted in the URL
    expect(href).toBe("/search?q=edge+cache&category=security");
  });
});
