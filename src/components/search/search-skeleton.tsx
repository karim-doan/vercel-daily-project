import { Skeleton } from "@/components/ui/skeleton";

export function SearchSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading search">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Skeleton className="h-12 flex-1" />
        <Skeleton className="h-12 sm:w-48" />
        <Skeleton className="h-12 sm:w-28" />
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="aspect-video rounded-card" />
        ))}
      </div>
    </div>
  );
}
