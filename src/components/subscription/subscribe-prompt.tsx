import { isSubscribed } from "@/lib/subscription/session";
import { SubscribeButton } from "./subscribe-button";

export async function SubscribePrompt() {
  if (await isSubscribed()) return null;
  return <SubscribeButton size="lg" variant="secondary" />;
}

export function SubscribePromptFallback() {
  return <div aria-hidden="true" className="h-12 w-32" />;
}
