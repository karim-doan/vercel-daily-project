import Link from "next/link";
import { Suspense } from "react";
import {
  SubscribePrompt,
  SubscribePromptFallback,
} from "@/components/subscription/subscribe-prompt";
import { buttonStyles } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site";

export function HeroSection() {
  return (
    <section>
      <Container className="py-16 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink-muted sm:text-base">
          The {siteConfig.name}
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tighter sm:text-7xl">
          {siteConfig.tagline}
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-ink-muted sm:text-2xl">
          Engineering deep dives, AI updates, design notes and community
          stories — all in one place.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link href="#featured" className={buttonStyles({ size: "lg" })}>
            Browse articles
            <ArrowRightIcon width="18" height="18" />
          </Link>
          <Suspense fallback={<SubscribePromptFallback />}>
            <SubscribePrompt />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
