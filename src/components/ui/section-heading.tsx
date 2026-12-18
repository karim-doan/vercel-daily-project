import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  description?: string;
  action?: ReactNode;
  id?: string;
}

export function SectionHeading({
  title,
  description,
  action,
  id,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 id={id} className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-base text-ink-muted sm:text-lg">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
