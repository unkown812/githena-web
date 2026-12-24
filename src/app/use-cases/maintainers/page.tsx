import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const MAINT_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Open-Source Maintainers", href: "/use-cases/maintainers" },
];

export const metadata: Metadata = buildMetadata({
  title: "GitHub Portfolio for Open-Source Maintainers — Githena",
  description:
    "Githena helps open-source maintainers keep dozens of packages healthy without burnout. Monitor CI & release health, auto-summarize weekly activity, and standardize metadata across every repo.",
  path: "/use-cases/maintainers",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena open-source maintainer repository health dashboard",
    },
  ],
});

export default function MaintainersPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/use-cases/maintainers",
          name: "Open-Source Maintainers — Githena Use Case",
          description:
            "Keep dozens of packages healthy without burnout with CI monitoring, activity summaries, and metadata standardization.",
          breadcrumb: buildBreadcrumbs(MAINT_BREADCRUMBS),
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
            OPEN SOURCE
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
            Keep dozens of packages healthy without burnout
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Maintaining 20+ OSS libraries means juggling issue backlogs, stale
            Dependabot PRs, inconsistent README badges, and scattered release
            notes. Group packages by ecosystem, monitor CI & release health in
            one table, auto-summarize weekly activity, and standardize metadata
            across every repo.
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
            Repository health monitoring
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Spot stale dependencies, failing workflows, missing READMEs, and
            unprotected branches across all your packages.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Bulk metadata management
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Standardize descriptions, topics, licenses, and branch rules across
            every repo in a single table view.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            AI activity summaries
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Weekly digest of merged PRs, releases, and hotfixes clustered by
            feature or bugfix.
          </p>
        </div>
      </section>

      <section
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
          Maintain more, burn out less
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Start free with up to 25 repositories. Perfect for open-source
          maintainers managing multiple packages.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/contact?plan=starter" className="btn-primary">
            Start Free Workspace
          </Link>
          <Link href="/use-cases" className="btn-secondary">
            All Use Cases
          </Link>
        </div>
      </section>
    </div>
  );
}
