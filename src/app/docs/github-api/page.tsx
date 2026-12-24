import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const API_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "GitHub API Integration", href: "/docs/github-api" },
];

export const metadata: Metadata = buildMetadata({
  title: "GitHub API Integration — Githena Developer Guide",
  description:
    "Learn how Githena integrates with the GitHub API: OAuth scopes, webhook listeners, repository sync, and rate-limit aware queues. Developer guide for Githena.",
  path: "/docs/github-api",
  type: "article",
  publishedTime: "2026-12-25T00:00:00Z",
  modifiedTime: "2026-12-25T00:00:00Z",
  authors: ["Githena Inc."],
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena GitHub API integration developer guide",
    },
  ],
});

export default function GithubApiPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/docs/github-api",
          name: "GitHub API Integration — Githena Developer Guide",
          description:
            "Developer guide for GitHub API integration: OAuth scopes, webhooks, sync, and rate limiting.",
          breadcrumb: buildBreadcrumbs(API_BREADCRUMBS),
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
            GITHUB API INTEGRATION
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
            GitHub API integration guide
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Githena integrates with GitHub through scoped OAuth, REST API calls,
            and webhook listeners. This guide covers permissions, sync behavior,
            and rate-limit handling.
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
            OAuth scopes
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Read-only metadata and repository scopes are sufficient for syncing,
            health monitoring, and architecture Q&A. Write permissions are only
            requested for bulk metadata updates or AI documentation PRs.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Webhook listeners
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Incremental webhook sync keeps stars, open PRs, branch protection,
            and visibility up to date without re-fetching everything.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Rate-limit aware queue
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Bulk operations respect GitHub API rate limits with per-repo status
            tracking so nothing fails silently.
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
          Need technical help?
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Contact our engineering team for API questions or custom
          integrations.
        </p>
        <Link href="/contact" className="btn-primary">
          Contact Engineering
        </Link>
      </section>
    </div>
  );
}
