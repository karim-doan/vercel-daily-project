import Link from "next/link";
import { Container } from "@/components/ui/container";
import { WarningIcon } from "@/components/ui/icons";
import { getLatestBreakingNews } from "@/lib/articles/repository";

const bannerStyles = "border-b border-line bg-[#0a0a0a] text-white";

export async function BreakingNewsBanner() {
  const news = await getLatestBreakingNews();
  if (!news) return null;

  return (
    <div className={bannerStyles}>
      <Container className="flex items-center gap-3 py-4">
        <WarningIcon className="shrink-0" />
        <span className="shrink-0 rounded-md bg-white px-2 py-0.5 text-sm font-bold uppercase text-[#0a0a0a]">
          Breaking
        </span>
        <Link
          href={`/articles/${news.articleSlug}`}
          className="truncate text-base font-medium hover:underline sm:text-lg"
        >
          {news.headline}
        </Link>
      </Container>
    </div>
  );
}

export function BreakingNewsBannerFallback() {
  return <div aria-hidden="true" className={`${bannerStyles} h-[57px] sm:h-[61px]`} />;
}
