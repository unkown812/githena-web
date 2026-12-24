import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const MD_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "Mermaid Diagrams", href: "/docs/mermaid-diagrams" },
];

export const metadata: Metadata = buildMetadata({
  title: "Mermaid Diagrams — Githena Documentation",
  description:
    "Learn how to generate Mermaid architecture diagrams with Githena. Flowcharts, sequence diagrams, module dependency graphs, and copy-ready Mermaid markdown for READMEs.",
  path: "/docs/mermaid-diagrams",
  type: "article",
  publishedTime: "2026-12-25T00:00:00Z",
  modifiedTime: "2026-12-25T00:00:00Z",
  authors: ["Githena Inc."],
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena Mermaid diagrams documentation",
    },
  ],
});

export default function MermaidDiagramsDoc() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/docs/mermaid-diagrams",
          name: "Mermaid Diagrams — Githena Documentation",
          description:
            "Documentation for generating Mermaid architecture diagrams with Githena.",
          breadcrumb: buildBreadcrumbs(MD_BREADCRUMBS),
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
            MERMAID DIAGRAMS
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
            Generate Mermaid architecture diagrams
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Turn complex directory trees and service relationships into clean,
            editable Mermaid flowcharts. Export system diagrams, sequence flows,
            and module dependency graphs as copy-ready Mermaid syntax.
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
            Supported diagram types
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Flowcharts, sequence diagrams, module graphs, API request
            sequences, and multi-repo service maps.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Live preview & copy
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Preview diagrams live and copy clean Mermaid markdown with one
            click.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Auto-sync PRs
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Keep diagrams current as architecture shifts with automatic PR
            creation.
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
          Export architecture as Mermaid
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Create editable system diagrams for your READMEs, wikis, and design
          docs.
        </p>
        <Link href="/features/mermaid-diagrams" className="btn-primary">
          Explore Mermaid Diagrams
        </Link>
      </section>
    </div>
  );
}
