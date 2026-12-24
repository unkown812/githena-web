import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const BLOG_HEALTH_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Health Check Repositories", href: "/blog/health-check-repositories" },
];

export const metadata: Metadata = buildMetadata({
  title: "Health Check GitHub Repositories — Stale Dependencies & CI",
  description:
    "Learn how to health check GitHub repositories with Githena. Spot stale dependencies, failing workflows, missing READMEs, and unprotected branches across your portfolio.",
  path: "/blog/health-check-repositories",
  type: "article",
  publishedTime: "2026-12-25T00:00:00Z",
  modifiedTime: "2026-12-25T00:00:00Z",
  authors: ["Githena Inc."],
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Health check GitHub repositories Githena",
    },
  ],
});

export default function HealthCheckBlog() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/blog/health-check-repositories",
          name: "Health Check GitHub Repositories — Stale Dependencies & CI",
          description:
            "Learn how to health check GitHub repositories with Githena.",
          breadcrumb: buildBreadcrumbs(BLOG_HEALTH_BREADCRUMBS),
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
            Health Check GitHub Repositories at Scale
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Keeping dozens of repositories healthy is hard when they&apos;re
            scattered across GitHub. Githena gives you portfolio-wide health
            scorecards covering CI pass rate, documentation completeness,
            license presence, commit recency, and more.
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
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}
          >CI pass rate</h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Track whether your workflows are passing across all repositories.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Stale dependencies
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Spot outdated dependencies and Dependabot alerts before they become
            security risks.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Missing READMEs
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Flag repos without documentation and generate READMEs via AI.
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
          Keep your repositories healthy
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Monitor CI status, open PRs, and documentation health across your
          entire GitHub portfolio.
        </p>
        <Link href="/features/health-monitoring" className="btn-primary">
          Explore Health Monitoring
        </Link>
      </section>
    </div>
  );
}
