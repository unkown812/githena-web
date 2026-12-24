import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="grid-frame">
      <section
        className="graph-paper"
        style={{
          padding: "96px 32px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <span className="eyebrow-mono">
          ERROR 404 — ROUTE NOT FOUND
          <span className="eyebrow-cursor" aria-hidden="true" />
        </span>
        <h1 style={{ margin: 0, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 600 }}>
          This repository path doesn&apos;t exist
        </h1>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "48ch" }}>
          The page you requested may have moved or been archived. Jump back to
          the Githena command center or explore our capabilities.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px" }}>
          <Link href="/" className="btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link href="/features" className="btn-secondary">
            Explore Features
          </Link>
          <Link href="/pricing" className="btn-secondary">
            View Pricing
          </Link>
        </div>
      </section>
    </div>
  );
}
