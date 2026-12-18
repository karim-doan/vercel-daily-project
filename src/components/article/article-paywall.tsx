import { SubscribeButton } from "@/components/subscription/subscribe-button";

export function ArticlePaywall({ teaser }: { teaser: string }) {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative">
        <p className="text-lg leading-8">{teaser}</p>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-1 h-16 bg-gradient-to-t from-canvas to-transparent"
        />
      </div>
      <section
        aria-labelledby="paywall-heading"
        className="mt-6 rounded-card border border-line bg-surface p-8 text-center"
      >
        <h2
          id="paywall-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          Keep reading with a free subscription
        </h2>
        <p className="mx-auto mt-2 max-w-md text-ink-muted">
          Subscribe to Vercel Daily to unlock every story. It takes one click,
          and there is nothing to sign up for.
        </p>
        <div className="mt-6 flex justify-center">
          <SubscribeButton size="lg" />
        </div>
      </section>
    </div>
  );
}
