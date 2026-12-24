import type { Metadata } from "next";
import Link from "next/link";
import { FAQ_ITEMS } from "@/data/githena";
import { FaqExplorer } from "@/components/FaqExplorer";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  buildFAQSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const FAQ_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "FAQ", href: "/faq" },
];

export const metadata: Metadata = buildMetadata({
  title: "FAQ & Documentation — Githena",
  description:
    "Answers about Githena GitHub OAuth permissions, private code privacy, Mermaid architecture diagrams, bulk operation dry-runs, pricing, and billing.",
  path: "/faq",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena FAQ and documentation",
    },
  ],
});

export default function FaqPage() {
  const pageFAQs = FAQ_ITEMS.map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/faq",
          name: "FAQ & Documentation — Githena",
          description:
            "Answers about Githena GitHub OAuth permissions, private code privacy, Mermaid diagrams, bulk operations, pricing, and billing.",
          breadcrumb: buildBreadcrumbs(FAQ_BREADCRUMBS),
        }),
        buildFAQSchema(pageFAQs),
      ])}

      <section
        id="security"
        style={{
          padding: "64px 32px 48px",
          borderBottom: "1px solid var(--hairline)",
        }}
      >
        <Reveal>
          <span className="eyebrow-mono">
            KNOWLEDGE BASE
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
            Questions about Githena, security & architecture
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "58ch",
              fontSize: "1.06rem",
            }}
          >
            Everything you need to know about how Githena syncs with GitHub,
            protects private repositories, and executes bulk actions safely.
          </p>
        </Reveal>
      </section>

      <FaqExplorer />

      <section
        className="graph-paper"
        style={{
          padding: "48px 32px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <div>
          <h2 style={{ margin: "0 0 6px", fontSize: "1.4rem", fontWeight: 600 }}>
            Still have a specific question?
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)" }}>
            Reach out directly to our engineering team for security reviews or
            custom org setups.
          </p>
        </div>
        <Link href="/contact" className="btn-primary">
          Contact Engineering
        </Link>
      </section>
    </div>
  );
}
