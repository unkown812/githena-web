import type { Metadata } from "next";
import Link from "next/link";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const TUTORIALS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Tutorials & Guides", href: "/blog/tutorials" },
];

export const metadata: Metadata = buildMetadata({
  title: "Tutorials & Guides — Githena",
  description:
    "Step-by-step tutorials for Githena: connect GitHub via OAuth, filter repositories by topic, run bulk operations, generate Mermaid diagrams, and more.",
  path: "/blog/tutorials",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena tutorials and guides",
    },
  ],
});

export default function TutorialsPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/blog/tutorials",
          name: "Tutorials & Guides — Githena",
          description:
            "Step-by-step tutorials for Githena: connect GitHub, filter repos, bulk operations, Mermaid diagrams.",
          breadcrumb: buildBreadcrumbs(TUTORIALS_BREADCRUMBS),
        }),
      ])}

      <section>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 600, marginBottom: "16px" }}>
          Tutorials & Guides
        </h2>
        <p style={{ color: "var(--ink-muted)", marginBottom: "24px" }}>
          Learn how to use Githena with step-by-step guides for connecting
          GitHub, organizing repositories, and running bulk operations.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "16px" }}>
          {[
            {
              title: "Connect GitHub via OAuth",
              href: "/docs/getting-started",
              desc: "Authenticate with scoped GitHub permissions and sync your repositories.",
            },
            {
              title: "Filter Repositories by Topic/Language",
              href: "/features/custom-folders",
              desc: "Use smart auto-grouping rules to organize repos by topic, language, or prefix.",
            },
            {
              title: "Run Bulk Operations Safely",
              href: "/features/bulk-operations",
              desc: "Execute batch mutations with dry-run preview before anything changes.",
            },
            {
              title: "Generate Mermaid Diagrams",
              href: "/features/mermaid-diagrams",
              desc: "Turn directory trees into flowcharts, sequence diagrams, and module graphs.",
            },
            {
              title: "Ask Repository Questions",
              href: "/features/repo-qa",
              desc: "Query any repository in natural language with file-and-line citations.",
            },
          ].map((t) => (
            <Link
              key={t.title}
              href={t.href}
              className="btn-secondary"
              style={{ padding: "20px", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)", textAlign: "left", display: "block" }}
            >
              <h3 style={{ margin: "0 0 8px", fontSize: "1.1rem", fontWeight: 600 }}>{t.title}</h3>
              <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.9rem" }}>{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
