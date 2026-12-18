import { cacheLife } from "next/cache";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export async function SiteFooter() {
  "use cache";
  cacheLife("days");

  return (
    <footer className="mt-auto border-t border-line">
      <Container className="flex flex-col gap-2 py-8 text-sm text-ink-muted sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <p>A fictional publication built with Next.js.</p>
      </Container>
    </footer>
  );
}
