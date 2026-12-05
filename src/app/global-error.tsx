"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#080808",
          color: "#f5f1e8",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <main style={{ maxWidth: "560px" }}>
          <p
            style={{
              margin: 0,
              color: "#e8d5ae",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            Application error
          </p>
          <h1
            style={{ margin: "16px 0", fontSize: "2.25rem", lineHeight: 1.1 }}
          >
            Unable to render this page.
          </h1>
          <p style={{ margin: "0 0 28px", color: "#a3a3a3", lineHeight: 1.6 }}>
            Please retry loading the page or return to the homepage.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "12px",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                minHeight: "44px",
                padding: "10px 22px",
                border: "1px solid #c9a96e",
                background: "#c9a96e",
                color: "#080808",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try Again
            </button>
            <Link
              href="/"
              style={{
                minHeight: "44px",
                display: "inline-flex",
                alignItems: "center",
                padding: "10px 22px",
                border: "1px solid #c9a96e",
                color: "#e8d5ae",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Return Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
