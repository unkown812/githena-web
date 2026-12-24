import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const POST_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "How It Works & Architecture", href: "/blog/how-it-work" },
];

export const metadata: Metadata = buildMetadata({
  title: "How Githena Works — Architecture & Workflow",
  description:
    "Learn how Githena connects to GitHub via scoped OAuth, organizes repositories into smart folders, analyzes architecture, and executes safe bulk operations. Four non-destructive steps with dry-run protection.",
  path: "/blog/how-it-work",
  type: "article",
  publishedTime: "2026-12-25T00:00:00Z",
  modifiedTime: "2026-12-25T00:00:00Z",
  authors: ["Githena Inc."],
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "How Githena works architecture and workflow",
    },
  ],
});

export default function HowItWorks() {
  return (
    <div className="reveal-up">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/blog/how-it-work",
          name: "How Githena Works — Architecture & Workflow",
          description:
            "Four-step Githena workflow: connect GitHub, organize folders, analyze architecture, execute bulk operations safely.",
          breadcrumb: buildBreadcrumbs(POST_BREADCRUMBS),
        }),
      ])}
      <Reveal>
        <span className="eyebrow-mono">HOW IT WORKS & ARCHITECTURE</span>
        <h1 style={{ fontSize: "clamp(2.1rem, 4vw, 3.1rem)", fontWeight: 500 }}>
          From scattered GitHub repos to a unified command loop
        </h1>
        <p style={{ margin: 0, color: "var(--ink-muted)" }}>
          Githena layers cleanly over your existing GitHub account in four non-destructive steps—no migrations, no vendor lock-in, and full dry-run protection on every bulk action.
        </p>
      </Reveal>
    </div>
  );
}
