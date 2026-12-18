import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/utils/cx";

export function Skeleton({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cx("animate-pulse rounded-control bg-line", className)}
      {...props}
    />
  );
}
