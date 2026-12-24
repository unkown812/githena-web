import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const BO_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "Bulk Operations", href: "/docs/bulk-operations" },
];

export const metadata: Metadata = buildMetadata({
  title: "Bulk Operations — Githena Documentation",
  description:
    "Learn how to perform bulk GitHub repository operations with Githena. Dry-run preview, batch mutations, rate-limit aware queue, and audit logs.",
  path: "/docs/bulk-operations",
  type: "article",
  publishedTime: "2026-12-25T00:00:00Z",
  modifiedTime: "2026-12-25T00:00:00Z",
  authors: ["Githena Inc."],
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena bulk operations documentation",
    },
  ],
});

export default function BulkOperationsDoc() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/docs/bulk-operations",
          name: "Bulk Operations — Githena Documentation",
          description:
            "Documentation for bulk repository operations with dry-run preview.",
          breadcrumb: buildBreadcrumbs(BO_BREADCRUMBS),
        }),
      ])}

      <section
        style={{
          padding: "64px 32px 48px",
          borderBottom: "1px solid var(--hairline)",
        }}
      >
        <Reveal>
          <span className="eyebrow-mono">
            BULK OPERATIONS
            <span className="eyebrow-cursor" aria-hidden="true" />
          </span>
          <h1
            style={{
              fontSize: "clamp(2.1rem, 4vw, 3.1rem)",
              fontWeight: 500,
              lineHeight: 1.1,
              margin: "14px 0 16px",
              maxWidth: "20ch",
            }}
          >
            Bulk repository operations guide
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Archive old experiments, toggle visibility, apply topic tags, and
            update settings across dozens of repos at once with dry-run
            protection.
          </p>
        </Reveal>
      </section>

      <section
        style={{
          padding: "48px 32px",
          borderBottom: "1px solid var(--hairline)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}
      >
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Dry-run diff preview
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Preview affected repositories and field diffs before confirming.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Supported operations
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Archive, unarchive, topic tagging, visibility changes, and metadata
            updates.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Rate-limit aware queue
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Per-repo status tracking respects GitHub API rate limits.
          </p>
        </div>
      </section>

      <section
        className="graph-paper"
        style={{
          padding: "56px 32px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "1.8rem", fontWeight: 600 }}>
          Safely manage dozens of repositories
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Execute batched GitHub mutations with dry-run protection.
        </p>
        <Link href="/features/bulk-operations" className="btn-primary">
          Explore Bulk Operations
        </Link>
      </section>
    </div>
  );
}
