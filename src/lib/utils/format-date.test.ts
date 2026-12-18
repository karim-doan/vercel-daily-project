import { describe, expect, it } from "vitest";
import { formatPublishDate } from "./format-date";

describe("formatPublishDate", () => {
  it("formats an ISO date in UTC regardless of the local timezone", () => {
    // Given a timestamp late in the day in UTC
    const isoDate = "2026-12-12T23:30:00Z";

    // When it is formatted
    const formatted = formatPublishDate(isoDate);

    // Then the UTC calendar day is shown
    expect(formatted).toBe("Dec 12, 2026");
  });
});
