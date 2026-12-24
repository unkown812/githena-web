import type { Metadata } from "next";
import Link from "next/link";
import { COMPARISON_NAV } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const COMPARISONS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Comparisons", href: "/comparisons" },
];

export const metadata: Metadata = buildMetadata({
  title: "Comparisons — Githena vs Alternatives",
  description:
    "Compare Githena with Forkfolio, Devfolio Sync, SerisLab, Portify, and AI Command Center. Fair feature, pricing, and integration comparisons for GitHub repository management.",
  path: "/comparisons",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena competitor comparisons",
    },
  ],
});

export default function ComparisonsPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/comparisons",
          name: "Comparisons — Githena vs Alternatives",
          description:
            "Compare Githena with competing GitHub repository management tools.",
          breadcrumb: buildBreadcrumbs(COMPARISONS_BREADCRUMBS),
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
            COMPARISONS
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
            Compare Githena with alternatives
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            See how Githena stacks up against other GitHub portfolio and
            repository management tools. Fair comparisons based on features,
            pricing, integrations, and target audience.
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
        {COMPARISON_NAV.map((comp) => (
          <Link
            key={comp.href}
            href={comp.href}
            className="btn-secondary"
            style={{ width: "100%", textAlign: "left", padding: "16px 20px" }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: "1.05rem" }}>
                {comp.label}
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--ink-muted)" }}>
                {comp.description}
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
          What makes Githena different
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Custom folders, dry-run bulk operations, AI architecture analysis,
          Mermaid diagrams, and zero-training privacy—all in one command
          center.
        </p>
        <Link href="/features" className="btn-primary">
          Explore All Features
        </Link>
      </section>
    </div>
  );
}
