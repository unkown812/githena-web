import type { Metadata } from "next";
import Link from "next/link";
import { DOC_NAV } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const DOCS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
];

export const metadata: Metadata = buildMetadata({
  title: "Documentation — Githena Technical Guides",
  description:
    "Githena documentation: getting started, GitHub API integration, architecture analysis, Mermaid diagrams, bulk operations, single sign-on, and troubleshooting.",
  path: "/docs",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena documentation technical guides",
    },
  ],
});

export default function DocsPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/docs",
          name: "Documentation — Githena",
          description:
            "Technical guides, API reference, and setup tutorials for Githena.",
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
            DOCUMENTATION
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
            Technical guides & API reference
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Get started with Githena, learn how GitHub API integration works,
            understand architecture analysis, and troubleshoot common issues.
          </p>
        </Reveal>
      </section>

      <section
        style={{
          padding: "48px 32px",
          borderBottom: "1px solid var(--hairline)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
        }}
      >
        {DOC_NAV.map((doc) => (
          <Link
            key={doc.href}
            href={doc.href}
            className="btn-secondary"
            style={{ width: "100%", textAlign: "left", padding: "16px 20px" }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: "1.05rem" }}>
                {doc.label}
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--ink-muted)" }}>
                {doc.description}
              </div>
            </div>
          </Link>
        ))}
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
          Need more help?
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Browuse our FAQ, contact engineering, or explore use cases for your
          role.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/faq" className="btn-secondary">
            View FAQs
          </Link>
          <Link href="/contact" className="btn-primary">
            Contact Engineering
          </Link>
        </div>
      </section>
    </div>
  );
}
