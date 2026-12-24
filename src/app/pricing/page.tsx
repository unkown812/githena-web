import type { Metadata } from "next";
import Link from "next/link";

import { PricingClient } from "@/components/PricingClient";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const PRICING_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "/pricing" },
];

export const metadata: Metadata = buildMetadata({
  title: "Pricing & Plans — Githena",
  description:
    "Simple, transparent pricing for Githena. Start free with up to 25 repositories or upgrade for unlimited bulk operations, AI documentation PRs, and team governance. No lock-in, cancel anytime.",
  path: "/pricing",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena pricing plans and tiers",
    },
  ],
});

export default function PricingPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/pricing",
          name: "Pricing & Plans — Githena",
          description:
            "Simple, transparent pricing for Githena. Start free with up to 25 repositories.",
          breadcrumb: buildBreadcrumbs(PRICING_BREADCRUMBS),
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
            PLANS & PRICING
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
            Scale from 25 personal repos to enterprise orgs
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "58ch",
              fontSize: "1.06rem",
            }}
          >
            Start organizing your GitHub portfolio for free. Upgrade when you
            need unlimited AI architecture analysis, bulk dry-run operations, or
            shared team workspaces.
          </p>
        </Reveal>
      </section>

      <PricingClient />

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
        <h2 style={{ margin: 0, fontSize: "1.7rem", fontWeight: 600 }}>
          Need a custom plan?
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Contact our engineering team for custom GitHub Enterprise setups,
          multi-org deployments, or volume discounts.
        </p>
        <Link href="/contact" className="btn-primary">
          Contact Sales
        </Link>
      </section>
    </div>
  );
}
