import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const GS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "Getting Started", href: "/docs/getting-started" },
];

export const metadata: Metadata = buildMetadata({
  title: "Getting Started with Githena — Setup Guide",
  description:
    "Connect GitHub via OAuth, organize repositories into smart folders, and run your first analysis. Step-by-step getting started guide for Githena.",
  path: "/docs/getting-started",
  type: "article",
  publishedTime: "2026-12-25T00:00:00Z",
  modifiedTime: "2026-12-25T00:00:00Z",
  authors: ["Githena Inc."],
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena getting started setup guide",
    },
  ],
});

export default function GettingStartedPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/docs/getting-started",
          name: "Getting Started with Githena — Setup Guide",
          description:
            "Step-by-step guide to connecting GitHub, organizing folders, and running your first analysis.",
          breadcrumb: buildBreadcrumbs(GS_BREADCRUMBS),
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
            GETTING STARTED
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
            Connect GitHub and organize your repositories
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Get started with Githena in four steps: connect your GitHub account
            via scoped OAuth, organize repositories into custom folders, analyze
            health and architecture, and execute safe bulk operations.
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
            Step 1: Connect GitHub
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Authenticate with scoped GitHub permissions. Choose personal
            accounts, specific organizations, or individual repository
            collections.
          </p>
          <pre style={{ margin: "12px 0 0", fontSize: "0.85rem", overflowX: "auto" }}>
            githena auth connect --scope repo,read:org
          </pre>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Step 2: Organize into folders
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Group repositories into custom folders by client, product,
            language, or archive status without altering upstream GitHub URLs.
          </p>
          <pre style={{ margin: "12px 0 0", fontSize: "0.85rem", overflowX: "auto" }}>
            githena folder create &apos;Client Work&apos; --match &apos;topic:client-*&apos;
          </pre>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Step 3: Analyze & diagram
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Run health checks, ask codebase questions, and generate Mermaid
            architecture diagrams grounded in real files.
          </p>
          <pre style={{ margin: "12px 0 0", fontSize: "0.85rem", overflowX: "auto" }}>
            githena analyze --diagram mermaid --health-audit
          </pre>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Step 4: Bulk operations
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Standardize topics, update descriptions, or archive stale
            experiments with dry-run preview before anything changes.
          </p>
          <pre style={{ margin: "12px 0 0", fontSize: "0.85rem", overflowX: "auto" }}>
            githena bulk apply --folder &apos;Archive 2024&apos; --archive --dry-run
          </pre>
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
          Ready to start?
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          The Starter plan is free forever for up to 25 repositories.
        </p>
        <Link href="/contact?plan=starter" className="btn-primary">
          Start Free Workspace
        </Link>
      </section>
    </div>
  );
}
