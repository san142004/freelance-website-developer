"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("Segment error:", error.message);
    }
  }, [error]);

  return (
    <main
      id="main-content"
      className="flex min-h-[calc(100vh-1px)] items-center justify-center px-5 text-center"
    >
      <section className="container-narrow" aria-labelledby="error-heading">
        <p className="eyebrow">Unexpected error</p>
        <h1 id="error-heading" className="h1 mt-6">
          Something went wrong.
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-body text-secondary">
          This section encountered a temporary problem. You can try loading it
          again or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-accent bg-accent px-6 py-3 text-sm font-semibold text-background hover:bg-accent-light"
          >
            Try Again
          </button>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-interactive px-6 py-3 text-sm font-semibold text-accent-light"
            href="/"
          >
            Return Home
          </Link>
        </div>
      </section>
    </main>
  );
}
