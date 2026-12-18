import Link from "next/link";
import { Suspense } from "react";
import {
  SubscriptionStatus,
  SubscriptionStatusFallback,
} from "@/components/subscription/subscription-status";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";
import { MainNav } from "./main-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <Container className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3 sm:py-4">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <svg
            width="18"
            height="18"
            viewBox="0 0 76 65"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
          </svg>
          {siteConfig.name}
        </Link>
        <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1 sm:px-6">
          <MainNav />
        </div>
        <Suspense fallback={<SubscriptionStatusFallback />}>
          <SubscriptionStatus />
        </Suspense>
      </Container>
    </header>
  );
}
