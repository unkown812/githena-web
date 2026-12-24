import type { Metadata } from "next";
import Link from "next/link";
import { FEATURE_NAV } from "@/data/site";
import { FeaturesExplorer } from "@/components/FeaturesExplorer";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const FEATURE_PAGE_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
];

export const metadata: Metadata = buildMetadata({
  title: "Features & Capabilities — 10 Core Engines",
  description:
    "Explore Githena's 10 core engines: GitHub sync, health monitoring, custom folders, bulk operations, AI documentation, architecture analysis, Mermaid diagrams, and metadata governance. Built for portfolio-scale GitHub management.",
  path: "/features",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena features and capabilities overview",
    },
  ],
});

export default function FeaturesPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/features",
          name: "Features & Capabilities — Githena",
          description:
            "Explore Githena's 10 core engines for portfolio-scale GitHub management.",
          breadcrumb: buildBreadcrumbs(FEATURE_PAGE_BREADCRUMBS),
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
            PLATFORM CAPABILITIES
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
            Ten engines built for portfolio-scale GitHub management
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            Every capability in Githena is designed to eliminate repetitive
            repository-by-repository navigation while keeping your GitHub
            upstreams clean and safe.
          </p>
        </Reveal>
      </section>

      <FeaturesExplorer />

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
          Explore each engine in depth
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Dive into individual feature pages for sync, health monitoring, custom
          folders, bulk operations, AI architecture, Mermaid diagrams, and more.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "12px",
            width: "100%",
            maxWidth: "700px",
          }}
        >
          {FEATURE_NAV.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="btn-secondary"
              style={{ width: "100%", textAlign: "center" }}
            >
              {feature.label}
            </Link>
          ))}
        </div>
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
          See how these capabilities connect in practice
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Walk through the 4-step Githena workflow or compare plans for solo
          developers and engineering teams.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/workflow" className="btn-primary">
            Explore Workflow
          </Link>
          <Link href="/pricing" className="btn-secondary">
            View Pricing
          </Link>
        </div>
      </section>
    </div>
  );
}
