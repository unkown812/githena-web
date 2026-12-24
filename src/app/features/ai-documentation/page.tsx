import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const DOCS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "AI Documentation", href: "/features/ai-documentation" },
];

export const metadata: Metadata = buildMetadata({
  title: "AI Documentation Generator — README & API Docs",
  description:
    "Generate and improve documentation with Githena AI. Draft accurate READMEs, setup guides, and API overviews grounded directly in your repository files. One-click pull request creation for review.",
  path: "/features/ai-documentation",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena AI documentation generator README API docs",
    },
  ],
});

export default function AiDocumentationPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/features/ai-documentation",
          name: "AI Documentation Generator — Githena",
          description:
            "Draft accurate READMEs, setup guides, and API overviews grounded directly in your repository files.",
          breadcrumb: buildBreadcrumbs(DOCS_BREADCRUMBS),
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
            AI DOCUMENTATION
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
            Generate and improve documentation with AI
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Draft accurate READMEs, setup guides, and API overviews grounded
            directly in your repository files. Instead of generic boilerplate,
            Githena inspects package manifests, directory trees, and entry
            points to propose documentation PRs you can review and merge.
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
            Context-aware README generation
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Draft READMEs and CONTRIBUTING guides that reflect your actual repository structure and contents.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Undocumented env var detection
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Detect missing environment variables and scripts so nothing goes undocumented.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            One-click PR creation
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Open a pull request with proposed docs so your team can review and merge.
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
          Document your repositories automatically
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Grounded documentation PRs generated from your actual repository files, not boilerplate.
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
