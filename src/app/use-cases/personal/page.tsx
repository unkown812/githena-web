import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const PERSONAL_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Personal Developers", href: "/use-cases/personal" },
];

export const metadata: Metadata = buildMetadata({
  title: "GitHub Portfolio for Personal Developers — Githena",
  description:
    "Githena helps personal developers organize their GitHub portfolio for free. Custom folders, portfolio search, repository health scorecards, and Mermaid diagram preview. Starter plan is free forever for up to 25 repositories.",
  path: "/use-cases/personal",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena personal developer GitHub portfolio organization",
    },
  ],
});

export default function PersonalPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/use-cases/personal",
          name: "Personal Developers — Githena Use Case",
          description:
            "Organize your personal GitHub portfolio for free with custom folders, health scorecards, and Mermaid diagrams.",
          breadcrumb: buildBreadcrumbs(PERSONAL_BREADCRUMBS),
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
            PERSONAL DEVELOPERS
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
            Organize your personal GitHub portfolio for free
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Whether you&apos;re building side projects, maintaining open-source libraries, or managing freelance client work, Githena helps you organize your GitHub repositories into custom folders with health monitoring and AI tools—free for up to 25 repositories.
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
            Free forever Starter plan
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Up to 25 synced repositories, custom folders, portfolio search, and health scorecards at no cost.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Mermaid diagram preview
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Generate and preview architecture diagrams for your projects to include in READMEs and portfolios.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            10 AI Q&A queries per month
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Ask questions about your repositories in natural language with file-and-line citations.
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
          Start organizing your repos today
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Free forever for up to 25 repositories. Upgrade when you need more.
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
