import type { Category, CategorySlug } from "./types";

export const CATEGORIES: readonly Category[] = [
  { slug: "engineering", label: "Engineering" },
  { slug: "ai", label: "AI" },
  { slug: "design", label: "Design" },
  { slug: "security", label: "Security" },
  { slug: "community", label: "Community" },
];

export function isCategorySlug(value: unknown): value is CategorySlug {
  return CATEGORIES.some((category) => category.slug === value);
}

export function getCategoryLabel(slug: CategorySlug): string {
  return CATEGORIES.find((category) => category.slug === slug)?.label ?? slug;
}
