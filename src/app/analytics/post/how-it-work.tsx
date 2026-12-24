import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const ANALYTICS_POST_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Analytics", href: "/analytics" },
  { label: "How It Works", href: "/analytics/post/how-it-work" },
];

export const metadata: Metadata = buildMetadata({
  title: "How Githena Analytics Works",
  description:
    "Portfolio-wide CI/CD and Dependabot alert rollups, custom health rules, and repository analytics for engineering teams.",
  path: "/analytics/post/how-it-work",
  type: "article",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena analytics how it works",
    },
  ],
});

export default function HowItWork() {
  return (
    <div className="reveal-up">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/analytics/post/how-it-work",
          name: "How Githena Analytics Works",
          description:
            "Portfolio-wide CI/CD and Dependabot alert rollups for engineering teams.",
          breadcrumb: buildBreadcrumbs(ANALYTICS_POST_BREADCRUMBS),
        }),
      ])}
      <Reveal>
        <span className="eyebrow-mono">HOW IT WORKS</span>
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
