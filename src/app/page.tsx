import type { Metadata } from "next";
import { Suspense } from "react";
import {
  BreakingNewsBanner,
  BreakingNewsBannerFallback,
} from "@/components/home/breaking-news-banner";
import { FeaturedArticles } from "@/components/home/featured-articles";
import { HeroSection } from "@/components/home/hero-section";
import { getFeaturedArticles } from "@/lib/articles/repository";
import { createOpenGraph } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

const FEATURED_GRID_SIZE = 6;

const title = `${siteConfig.name} — ${siteConfig.tagline}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: createOpenGraph({
    title,
    description: siteConfig.description,
    url: "/",
  }),
};

export default async function HomePage() {
  const featuredArticles = await getFeaturedArticles();

  return (
    <>
      <Suspense fallback={<BreakingNewsBannerFallback />}>
        <BreakingNewsBanner />
      </Suspense>
      <HeroSection />
      <FeaturedArticles articles={featuredArticles.slice(0, FEATURED_GRID_SIZE)} />
    </>
  );
}
