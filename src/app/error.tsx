"use client";

import { buttonStyles } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/container";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <Container className="py-32 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="mx-auto mt-3 max-w-md text-ink-muted">
        An unexpected error occurred while loading this page. Please try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className={buttonStyles({ size: "lg", className: "mt-8" })}
      >
        Try again
      </button>
    </Container>
  );
}
