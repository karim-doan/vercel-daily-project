import type {
  ButtonSize,
  ButtonVariant,
} from "@/components/ui/button-styles";
import { SubmitButton } from "@/components/ui/submit-button";
import { subscribe } from "@/lib/subscription/actions";

interface SubscribeButtonProps {
  size?: ButtonSize;
  variant?: ButtonVariant;
}

export function SubscribeButton({
  size = "md",
  variant = "primary",
}: SubscribeButtonProps) {
  return (
    <form action={subscribe}>
      <SubmitButton size={size} variant={variant}>
        Subscribe
      </SubmitButton>
    </form>
  );
}
