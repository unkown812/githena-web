import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const BLOG_MERMAID_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Mermaid Diagram Generator", href: "/blog/mermaid-diagrams-generator" },
];

export const metadata: Metadata = buildMetadata({
  title: "What Is a Mermaid Diagram Generator for Repositories?",
  description:
    "Learn how Githena generates Mermaid architecture diagrams from your GitHub repositories. Flowcharts, sequence diagrams, module dependency graphs, and copy-ready Mermaid markdown for READMEs and docs.",
  path: "/blog/mermaid-diagrams-generator",
  type: "article",
  publishedTime: "2026-12-25T00:00:00Z",
  modifiedTime: "2026-12-25T00:00:00Z",
  authors: ["Githena Inc."],
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Mermaid diagram generator for GitHub repositories",
    },
  ],
});

export default function MermaidDiagramsBlog() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/blog/mermaid-diagrams-generator",
          name: "What Is a Mermaid Diagram Generator for Repositories?",
          description:
            "Learn how Githena generates Mermaid architecture diagrams from GitHub repositories.",
          breadcrumb: buildBreadcrumbs(BLOG_MERMAID_BREADCRUMBS),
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
            What Is a Mermaid Diagram Generator for Repositories?
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            A Mermaid diagram generator turns your repository&apos;s directory tree
            and service relationships into clean, editable flowcharts. Githena
            parses your codebase and exports system diagrams, sequence flows,
            and module dependency graphs as copy-ready Mermaid markdown.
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
            Flowcharts
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Visualize system architecture, data flow, and process logic as
            Mermaid flowcharts.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Sequence diagrams
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Map API request flows and service interactions across your
            repositories.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Module dependency graphs
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            See how modules and services depend on each other across your
            portfolio.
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
          Generate diagrams from your code
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Export architecture maps as Mermaid markdown for your READMEs, wikis,
          and design docs.
        </p>
        <Link href="/features/mermaid-diagrams" className="btn-primary">
          Explore Mermaid Diagrams
        </Link>
      </section>
    </div>
  );
}
