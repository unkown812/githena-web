import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const TEAMS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Engineering Teams", href: "/use-cases/teams" },
];

export const metadata: Metadata = buildMetadata({
  title: "GitHub Portfolio for Engineering Teams — Githena",
  description:
    "Githena helps engineering teams onboard engineers and audit microservices in minutes. AI architecture analyzer, Mermaid diagram generator, and cross-repo Q&A keep living system maps up to date.",
  path: "/use-cases/teams",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena engineering team Mermaid architecture diagram microservices",
    },
  ],
});

export default function TeamsPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/use-cases/teams",
          name: "Engineering Teams — Githena Use Case",
          description:
            "Onboard engineers and audit microservices with AI architecture analysis, Mermaid diagrams, and cross-repo Q&A.",
          breadcrumb: buildBreadcrumbs(TEAMS_BREADCRUMBS),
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
            ENGINEERING TEAMS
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
            Onboard engineers and audit microservices in minutes
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            As service counts grow, architectural knowledge fragments. New hires
            spend days tracing which repo owns which API or queue. Use Githena&apos;s
            AI architecture analyzer and Mermaid diagram generator to keep
            living system maps up to date, paired with cross-repo Q&A.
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
            AI architecture analysis
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Parse ASTs, config files, and service boundaries to surface how
            data and control flow through your microservices.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Mermaid diagram generation
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Export system diagrams, sequence flows, and module dependency
            graphs as copy-ready Mermaid markdown.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Cross-repo Q&A
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Ask which services share a schema or where authentication is
            enforced across your entire folder.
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
          Keep living system maps up to date
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Reduce onboarding time with AI-generated architecture maps and
          cross-repo Q&A for your engineering org.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/contact?plan=team" className="btn-primary">
            Request Team Walkthrough
          </Link>
          <Link href="/use-cases" className="btn-secondary">
            All Use Cases
          </Link>
        </div>
      </section>
    </div>
  );
}
