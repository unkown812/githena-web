import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const BLOG_BULK_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Bulk Operations Dry-Run", href: "/blog/bulk-operations-dry-run" },
];

export const metadata: Metadata = buildMetadata({
  title: "Bulk Repository Operations with Dry-Run Preview",
  description:
    "Learn how Githena performs bulk GitHub repository operations with dry-run preview. Archive, tag, and update settings across dozens of repos safely before anything changes.",
  path: "/blog/bulk-operations-dry-run",
  type: "article",
  publishedTime: "2026-12-25T00:00:00Z",
  modifiedTime: "2026-12-25T00:00:00Z",
  authors: ["Githena Inc."],
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Bulk repository operations dry-run preview Githena",
    },
  ],
});

export default function BulkOperationsBlog() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/blog/bulk-operations-dry-run",
          name: "Bulk Repository Operations with Dry-Run Preview",
          description:
            "Learn how Githena performs bulk GitHub operations with dry-run preview.",
          breadcrumb: buildBreadcrumbs(BLOG_BULK_BREADCRUMBS),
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
            BLOG POST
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
            Bulk Repository Operations with Dry-Run Preview
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Managing dozens of GitHub repositories one at a time is slow and
            error-prone. Githena&apos;s bulk operations let you archive old
            experiments, toggle visibility, apply topic tags, and update
            settings across your entire portfolio—always protected by a dry-run
            diff preview.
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
            See the exact list of affected repositories and field diffs before
            confirming any batch mutation.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Rate-limit aware
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            The queue respects GitHub API rate limits with per-repo status
            tracking.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Full audit log
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Every bulk operation is logged so you can review what changed and
            when.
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
          Manage dozens of repos safely
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Execute batched GitHub mutations with full dry-run protection and
          audit logging.
        </p>
        <Link href="/features/bulk-operations" className="btn-primary">
          Explore Bulk Operations
        </Link>
      </section>
    </div>
  );
}
