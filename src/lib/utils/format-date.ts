const publishDateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function formatPublishDate(isoDate: string): string {
  return publishDateFormatter.format(new Date(isoDate));
}
