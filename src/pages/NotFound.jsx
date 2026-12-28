import { Button } from "@/components/ui";
import { SEO } from "@/components/common/SEO";

export default function NotFound() {
  return (
    <main
      id="main-content"
      style={{
        minHeight: "70vh",
        display: "grid",
        placeItems: "center",
        paddingTop: "var(--nav-height)",
      }}
    >
      <SEO title="404 — Page Not Found | Balakumaran K" />
      <div className="container" style={{ textAlign: "center" }}>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--accent-text)",
            marginBottom: "var(--space-2)",
          }}
        >
          404
        </p>
        <h1>Page not found</h1>
        <p style={{ maxWidth: "44ch", marginInline: "auto", marginBottom: "var(--space-6)" }}>
          The route you requested does not exist or has been moved.
        </p>
        <Button to="/" variant="primary">
          Back to Home
        </Button>
      </div>
    </main>
  );
}
