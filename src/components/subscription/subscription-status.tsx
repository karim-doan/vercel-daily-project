import { BellIcon } from "@/components/ui/icons";
import { SubmitButton } from "@/components/ui/submit-button";
import { isSubscribed } from "@/lib/subscription/session";
import { subscribe } from "@/lib/subscription/actions";
import { UnsubscribeButton } from "./unsubscribe-button";

export async function SubscriptionStatus() {
  if (!(await isSubscribed())) {
    return (
      <form action={subscribe}>
        <SubmitButton variant="ghost" size="icon" label="Subscribe">
          <BellIcon />
        </SubmitButton>
      </form>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <span className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium">
        <BellIcon width="14" height="14" fill="currentColor" />
        Subscribed
      </span>
      <UnsubscribeButton />
    </div>
  );
}

export function SubscriptionStatusFallback() {
  return <div aria-hidden="true" className="size-10" />;
}
