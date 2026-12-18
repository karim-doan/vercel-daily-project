import { cx } from "@/lib/utils/cx";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg" | "icon";

const baseStyles =
  "inline-flex items-center justify-center gap-2 font-medium transition-colors disabled:pointer-events-none disabled:opacity-60";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-ink hover:opacity-85",
  secondary: "border border-line bg-canvas text-ink hover:bg-surface",
  ghost: "text-ink-muted hover:bg-surface hover:text-ink",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 rounded-control px-3 text-sm",
  md: "h-10 rounded-control px-4 text-sm",
  lg: "h-12 rounded-xl px-6 text-base",
  icon: "size-10 rounded-control",
};

interface ButtonStylesOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStylesOptions = {}) {
  return cx(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

export type { ButtonSize, ButtonVariant };
