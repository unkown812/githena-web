import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const PORTIFY_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Comparisons", href: "/comparisons" },
  { label: "vs Portify", href: "/comparisons/portify" },
];

export const metadata: Metadata = buildMetadata({
  title: "Githena vs Portify — GitHub Portfolio Comparison",
  description:
    "Compare Githena with Portify.ca. Features, pricing, and differences for commits-to-career portfolios and GitHub repository management. Githena offers custom folders, dry-run bulk ops, AI architecture analysis, and Mermaid diagrams.",
  path: "/comparisons/portify",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena vs Portify comparison",
    },
  ],
});

export default function PortifyComparison() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/comparisons/portify",
          name: "Githena vs Portify — Comparison",
          description:
            "Feature and pricing comparison between Githena and Portify.ca for GitHub portfolio management.",
          breadcrumb: buildBreadcrumbs(PORTIFY_BREADCRUMBS),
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
            GITHENA VS PORTIFY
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
            Githena vs Portify
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Portify turns commits into career narratives with static portfolio
            sites. Githena is a command center for managing, monitoring, and
            automating repositories at portfolio scale with custom folders,
            health monitoring, bulk operations, and Mermaid diagrams.
          </p>
        </Reveal>
      </section>

      <section
        style={{
          padding: "48px 32px",
          borderBottom: "1px solid var(--hairline)",
          overflowX: "auto",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.92rem",
            minWidth: "640px",
          }}
        >
          <thead>
            <tr
              style={{
                borderBottom: "2px solid var(--hairline)",
                background: "var(--bg-soft)",
                textAlign: "left",
              }}
            >
              <th style={{ padding: "16px 24px", width: "34%" }}>Capability</th>
              <th style={{ padding: "16px 24px" }}>Githena</th>
              <th style={{ padding: "16px 24px" }}>Portify.ca</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--hairline-soft)" }}>
              <td style={{ padding: "14px 24px", fontWeight: 500 }}>
                Primary purpose
              </td>
              <td style={{ padding: "14px 24px" }}>
                GitHub command center & repository management
              </td>
              <td style={{ padding: "14px 24px" }}>
                Commits-to-career portfolio
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--hairline-soft)" }}>
              <td style={{ padding: "14px 24px", fontWeight: 500 }}>
                Custom workspace folders
              </td>
              <td style={{ padding: "14px 24px" }}>Yes</td>
              <td style={{ padding: "14px 24px" }}>No</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--hairline-soft)" }}>
              <td style={{ padding: "14px 24px", fontWeight: 500 }}>
                Bulk operations with dry-run
              </td>
              <td style={{ padding: "14px 24px" }}>Yes</td>
              <td style={{ padding: "14px 24px" }}>No</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--hairline-soft)" }}>
              <td style={{ padding: "14px 24px", fontWeight: 500 }}>
                AI architecture analysis
              </td>
              <td style={{ padding: "14px 24px" }}>Yes</td>
              <td style={{ padding: "14px 24px" }}>No</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--hairline-soft)" }}>
              <td style={{ padding: "14px 24px", fontWeight: 500 }}>
                Mermaid diagram generation
              </td>
              <td style={{ padding: "14px 24px" }}>Yes</td>
              <td style={{ padding: "14px 24px" }}>No</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--hairline-soft)" }}>
              <td style={{ padding: "14px 24px", fontWeight: 500 }}>
                Repository health monitoring
              </td>
              <td style={{ padding: "14px 24px" }}>Yes</td>
              <td style={{ padding: "14px 24px" }}>No</td>
            </tr>
          </tbody>
        </table>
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
          Career narrative vs engineering management
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Portify showcases your career. Githena helps you manage and maintain
          your repositories.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/contact" className="btn-primary">
            Start Free Workspace
          </Link>
          <Link href="/comparisons" className="btn-secondary">
            All Comparisons
          </Link>
        </div>
      </section>
    </div>
  );
}
