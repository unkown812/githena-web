import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const ARCH_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "AI Architecture", href: "/features/ai-architecture" },
];

export const metadata: Metadata = buildMetadata({
  title: "AI Repository Architecture Analysis — Githena",
  description:
    "Analyze repository architecture with Githena AI. Map modules, runtime boundaries, frameworks, and dependency graphs across any codebase. Onboard onto unfamiliar repositories in minutes.",
  path: "/features/ai-architecture",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena AI architecture analysis repository codebase",
    },
  ],
});

export default function AiArchitecturePage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/features/ai-architecture",
          name: "AI Repository Architecture Analysis — Githena",
          description:
            "Parse ASTs, config files, and service boundaries to surface how data and control flow across repositories.",
          breadcrumb: buildBreadcrumbs(ARCH_BREADCRUMBS),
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
            SYSTEM ANALYSIS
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
            Analyze repository architecture
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Map modules, runtime boundaries, frameworks, and dependency graphs
            across any codebase. Onboard onto unfamiliar repositories in
            minutes. Githena parses ASTs, config files, and service boundaries
            to surface how data and control flow.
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
            Framework detection
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Automatically detect frameworks, build tools, and dependencies
            across your repositories.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Module coupling
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Break down entry-point and module coupling to understand how
            services relate to each other.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Cross-repo dependency mapping
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Map service dependencies across multiple repositories in your
            portfolio.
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
          Onboard onto any repository in minutes
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Understand how data and control flow through your codebase with AI
          architecture analysis.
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
