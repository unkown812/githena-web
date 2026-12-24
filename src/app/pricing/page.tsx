import type { Metadata } from "next";
import { PricingClient } from "@/components/PricingClient";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description:
    "Simple, transparent pricing for Githena. Start free with up to 25 repositories or upgrade for unlimited bulk operations, AI documentation PRs, and team governance.",
};

export default function PricingPage() {
  return (
    <div className="grid-frame">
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
    </div>
  );
}
