import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="text-sm font-medium uppercase tracking-wide text-ink-muted">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        We couldn&apos;t find that page
      </h1>
      <p className="mx-auto mt-3 max-w-md text-ink-muted">
        The story may have moved or never existed. Head back to the front page
        or try a search.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className={buttonStyles({ size: "lg" })}>
          Back to home
        </Link>
        <Link
          href="/search"
          className={buttonStyles({ variant: "secondary", size: "lg" })}
        >
          Search
        </Link>
      </div>
    </Container>
  );
}
