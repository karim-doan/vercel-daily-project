import { describe, expect, it } from "vitest";
import { formatPublishDate } from "./format-date";

describe("formatPublishDate", () => {
  it("formats an ISO date in UTC regardless of the local timezone", () => {
    const isoDate = "2026-12-12T23:30:00Z";

    const formatted = formatPublishDate(isoDate);

    expect(formatted).toBe("Dec 12, 2026");
  });
});
