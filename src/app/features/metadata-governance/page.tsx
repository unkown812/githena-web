import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const METADATA_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Metadata Governance", href: "/features/metadata-governance" },
];

export const metadata: Metadata = buildMetadata({
  title: "Repository Metadata Governance — Githena",
  description:
    "Manage repository metadata at scale with Githena. Standardize descriptions, homepage URLs, topics, licenses, and branch rules across your portfolio. Spreadsheet-style inline metadata editor.",
  path: "/features/metadata-governance",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena repository metadata governance spreadsheet editor",
    },
  ],
});

export default function MetadataGovernancePage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/features/metadata-governance",
          name: "Repository Metadata Governance — Githena",
          description:
            "Standardize descriptions, homepage URLs, topics, licenses, and branch rules across your GitHub portfolio.",
          breadcrumb: buildBreadcrumbs(METADATA_BREADCRUMBS),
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
            GOVERNANCE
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
            Manage repository metadata at scale
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Standardize descriptions, homepage URLs, topics, licenses, and
            branch rules across your portfolio. Keep public and internal
            catalogs clean and discoverable. Audit missing descriptions or
            inconsistent topic tags and fix them in a single table view.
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
            Spreadsheet-style editor
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Inline metadata editing across all repositories in a familiar table
            view.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Topic taxonomy enforcement
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Enforce consistent topic tags and license checks across your
            portfolio.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Template presets
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Apply preset templates for new client or open-source repositories
            so metadata stays consistent from day one.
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
          Keep your repository catalog clean and discoverable
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Standardize descriptions, topics, licenses, and branch rules across
          your entire GitHub portfolio.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/contact" className="btn-primary">
            Start Free Workspace
          </Link>
          <Link href="/features" className="btn-secondary">
            All Features
          </Link>
        </div>
      </section>
    </div>
  );
}
