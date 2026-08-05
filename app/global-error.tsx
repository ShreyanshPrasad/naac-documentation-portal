"use client";

/**
 * Next.js convention: only used if the ROOT layout itself throws, in
 * which case app/error.tsx can't help (it renders inside the layout).
 * Must define its own <html>/<body> since it replaces everything.
 * Deliberately minimal — no shared components, no design tokens,
 * nothing that could itself be the source of a rendering failure.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif" }}>
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            The application failed to load
          </h2>
          <p style={{ color: "#666", maxWidth: 360 }}>
            A critical error occurred. Please try again.
          </p>
          <button
            onClick={reset}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: 6,
              border: "1px solid #ccc",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
