import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WorkflowStepper } from "@/components/WorkflowStepper";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const WORKFLOW_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Workflow", href: "/workflow" },
];

export const metadata: Metadata = buildMetadata({
  title: "How It Works & Architecture — Githena Workflow",
  description:
    "See how Githena connects to GitHub via scoped OAuth, organizes repositories into smart folders, analyzes architecture, and executes safe bulk operations. Four non-destructive steps with dry-run protection.",
  path: "/workflow",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena workflow and architecture overview",
    },
  ],
});

export default function WorkflowPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/workflow",
          name: "How It Works & Architecture — Githena",
          description:
            "Four-step Githena workflow: connect GitHub, organize folders, analyze architecture, execute bulk operations safely.",
          breadcrumb: buildBreadcrumbs(WORKFLOW_BREADCRUMBS),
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
            ARCHITECTURE & PIPELINE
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
            From scattered GitHub repos to a unified command loop
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "60ch",
              fontSize: "1.06rem",
            }}
          >
            Githena layers cleanly over your existing GitHub account in four
            non-destructive steps—no migrations, no vendor lock-in, and full
            dry-run protection on every bulk action.
          </p>
        </Reveal>
      </section>

      <WorkflowStepper />

      <section
        style={{
          padding: "56px 32px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <div>
          <h2 style={{ margin: "0 0 8px", fontSize: "1.55rem", fontWeight: 600 }}>
            Ready to connect your GitHub workspace?
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)" }}>
            Start on the free Starter tier or request a team walkthrough.
          </p>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <Link href="/contact" className="btn-primary">
            Get Started Free
          </Link>
          <Link href="/use-cases" className="btn-secondary">
            Explore Use Cases
          </Link>
        </div>
      </section>
    </div>
  );
}
