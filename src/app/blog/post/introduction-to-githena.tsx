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
  { label: "Introduction to Githena", href: "/blog/introduction-to-githena" },
];

export const metadata: Metadata = buildMetadata({
  title: "Introduction to Githena — AI-Powered GitHub Command Center",
  description:
    "Learn what Githena is, how it works, and why engineering teams use it to manage multiple GitHub repositories at portfolio scale. Features include custom folders, health monitoring, bulk operations, AI architecture analysis, and Mermaid diagrams.",
  path: "/blog/introduction-to-githena",
  type: "article",
  publishedTime: "2026-12-25T00:00:00Z",
  modifiedTime: "2026-12-25T00:00:00Z",
  authors: ["Githena Inc."],
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Introduction to Githena AI-powered GitHub command center",
    },
  ],
});

export default function IntroductionToGithena() {
  return (
    <div className="reveal-up">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/blog/introduction-to-githena",
          name: "Introduction to Githena — AI-Powered GitHub Command Center",
          description:
            "Learn what Githena is, how it works, and why engineering teams use it to manage multiple GitHub repositories at portfolio scale.",
          breadcrumb: buildBreadcrumbs(POST_BREADCRUMBS),
        }),
      ])}
      <Reveal>
        <span className="eyebrow-mono">INTRODUCTION TO GITHENA</span>
        <h1 style={{ fontSize: "clamp(2.35rem, 4.8vw, 3.65rem)", fontWeight: 500 }}>
          Githena — Your AI-Powered GitHub Command Center
        </h1>
        <p style={{ margin: 0, color: "var(--ink-muted)" }}>
          From scattered GitHub repos to a unified command loop.
        </p>
      </Reveal>
    </div>
  );
}
