import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[calc(100vh-1px)] items-center justify-center px-5 text-center"
    >
      <section className="container-narrow" aria-labelledby="not-found-heading">
        <p className="eyebrow">404 Error</p>
        <h1 id="not-found-heading" className="h1 mt-6">
          Page not found.
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-body text-secondary">
          The requested page is not available.
        </p>
        <Link
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-sm border border-border-interactive px-6 py-3 text-sm font-semibold text-accent-light"
          href="/"
        >
          Return Home
        </Link>
      </section>
    </main>
  );
}
