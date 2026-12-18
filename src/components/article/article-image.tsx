import Image from "next/image";
import type { ArticleImage as ArticleImageData } from "@/lib/articles/types";
import { cx } from "@/lib/utils/cx";

interface ArticleImageProps {
  image: ArticleImageData;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export function ArticleImage({
  image,
  sizes,
  priority,
  className,
}: ArticleImageProps) {
  return (
    <div
      className={cx(
        "relative aspect-video overflow-hidden rounded-card border border-line bg-surface",
        className,
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
