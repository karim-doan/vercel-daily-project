import { SubmitButton } from "@/components/ui/submit-button";
import { unsubscribe } from "@/lib/subscription/actions";

export function UnsubscribeButton() {
  return (
    <form action={unsubscribe}>
      <SubmitButton variant="ghost" size="sm">
        Unsubscribe
      </SubmitButton>
    </form>
  );
}
