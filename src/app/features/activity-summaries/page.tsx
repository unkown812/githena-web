import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const SUMMARIES_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Activity Summaries", href: "/features/activity-summaries" },
];

export const metadata: Metadata = buildMetadata({
  title: "Repository Activity Summaries & Changelogs — Githena",
  description:
    "Summarize repository activity with Githena. Generate crisp changelogs, sprint digests, and commit summaries across multiple repositories. Daily or weekly multi-repo release digests.",
  path: "/features/activity-summaries",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena repository activity summaries changelogs",
    },
  ],
});

export default function ActivitySummariesPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/features/activity-summaries",
          name: "Repository Activity Summaries — Githena",
          description:
            "Roll up merged PRs, releases, and hotfixes into weekly briefs for stakeholders and maintainers.",
          breadcrumb: buildBreadcrumbs(SUMMARIES_BREADCRUMBS),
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
            ACTIVITY DIGESTS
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
            Summarize repository activity
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Generate crisp changelogs, sprint digests, and commit summaries
            across multiple repositories. Keep stakeholders and maintainers
            aligned without reading hundreds of commit messages. Roll up merged
            PRs, releases, and hotfixes into weekly briefs.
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
            Daily or weekly digests
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Multi-repo release digests delivered on your schedule so everyone
            stays informed.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            PR & commit clustering
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Group changes by feature or bugfix so digests are organized and
            scannable.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Markdown & Slack exports
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Export summaries as Markdown or Slack-ready briefs for your team&apos;s
            preferred channels.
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
          Keep stakeholders aligned without reading every commit
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Roll up merged PRs, releases, and hotfixes into weekly briefs across
          your repository portfolio.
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
