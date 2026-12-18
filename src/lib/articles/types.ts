export type CategorySlug =
  | "engineering"
  | "ai"
  | "design"
  | "security"
  | "community";

export interface Category {
  slug: CategorySlug;
  label: string;
}

export interface ArticleAuthor {
  name: string;
  role: string;
}

export interface ArticleImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  author: ArticleAuthor;
  publishedAt: string;
  coverImage: ArticleImage;
  content: string[];
  isFeatured: boolean;
  trendingRank: number;
}

export type ArticleSummary = Omit<Article, "content">;

export interface BreakingNews {
  id: string;
  headline: string;
  articleSlug: string;
  publishedAt: string;
}
