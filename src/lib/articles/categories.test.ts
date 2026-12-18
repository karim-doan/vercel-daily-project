import { describe, expect, it } from "vitest";
import { getCategoryLabel, isCategorySlug } from "./categories";

describe("isCategorySlug", () => {
  it("accepts known slugs and rejects everything else", () => {
    // Given a known slug and unknown values
    // When validating them
    // Then only the known slug passes
    expect(isCategorySlug("design")).toBe(true);
    expect(isCategorySlug("sports")).toBe(false);
    expect(isCategorySlug(undefined)).toBe(false);
  });
});

describe("getCategoryLabel", () => {
  it("returns the display label for a slug", () => {
    expect(getCategoryLabel("ai")).toBe("AI");
  });
});
