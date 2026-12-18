import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchContent } from "@/components/search/search-content";
import { SearchSkeleton } from "@/components/search/search-skeleton";
import { Container } from "@/components/ui/container";
import { createOpenGraph } from "@/lib/metadata";

const description =
  "Search Vercel Daily by keyword or category and find the stories you care about.";

export const metadata: Metadata = {
  title: "Search",
  description,
  alternates: { canonical: "/search" },
  openGraph: createOpenGraph({
    title: "Search",
    description,
    url: "/search",
  }),
};

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <Container className="py-12">
      <h1 className="text-4xl font-semibold tracking-tight">Search</h1>
      <p className="mb-8 mt-2 text-ink-muted">
        Find stories by keyword, or narrow them down by category.
      </p>
      <Suspense fallback={<SearchSkeleton />}>
        <SearchContent searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
