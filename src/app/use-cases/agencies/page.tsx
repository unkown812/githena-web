import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const AGENCIES_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Agencies & Consultants", href: "/use-cases/agencies" },
];

export const metadata: Metadata = buildMetadata({
  title: "GitHub Portfolio for Agencies & Consultants — Githena",
  description:
    "Githena helps agencies separate client codebases cleanly and ship polished handoffs. Isolate every client in dedicated folders, run pre-handoff health checks, and generate complete README docs via AI pull requests.",
  path: "/use-cases/agencies",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena agency client repository folders documentation handoff",
    },
  ],
});

export default function AgenciesPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/use-cases/agencies",
          name: "Agencies & Consultants — Githena Use Case",
          description:
            "Isolate client codebases in dedicated folders, run pre-handoff health checks, and generate README docs via AI pull requests.",
          breadcrumb: buildBreadcrumbs(AGENCIES_BREADCRUMBS),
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
            CLIENT PORTFOLIOS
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
            Separate client codebases cleanly and ship polished handoffs
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Client repositories, internal starters, and prototypes blur together
            in GitHub&apos;s flat list, and documentation often slips before handoff.
            Isolate every client in dedicated folders, run pre-handoff health
            checks, and generate complete README & setup docs via AI pull
            requests.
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
            Custom workspace folders
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Isolate every client in dedicated folders without altering upstream
            GitHub URLs or remotes.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            AI documentation PRs
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Generate complete README and setup docs grounded in each client&apos;s
            repository files.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Bulk archive & visibility
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Archive completed projects and toggle visibility across client
            repos with dry-run safety.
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
          Ship polished client handoffs
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Keep client codebases isolated, documented, and healthy from kickoff
          to handoff.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/contact?plan=team" className="btn-primary">
            Contact Sales
          </Link>
          <Link href="/use-cases" className="btn-secondary">
            All Use Cases
          </Link>
        </div>
      </section>
    </div>
  );
}
