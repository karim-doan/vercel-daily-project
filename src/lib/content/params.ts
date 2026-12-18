import { isCategorySlug } from "@/lib/articles/categories";
import type { CategorySlug } from "@/lib/articles/types";

const MAX_LIMIT = 50;

export function parseLimit(value: string | null): number | undefined {
  if (value === null) return undefined;
  const limit = Number.parseInt(value, 10);
  if (!Number.isInteger(limit) || limit < 1) return undefined;
  return Math.min(limit, MAX_LIMIT);
}

export function parseCategory(value: string | null): CategorySlug | undefined | null {
  if (value === null || value === "") return undefined;
  return isCategorySlug(value) ? value : null;
}
