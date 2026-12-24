import type { Metadata } from "next";
import Link from "next/link";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const ANALYTICS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Analytics", href: "/analytics" },
];

export const metadata: Metadata = buildMetadata({
  title: "Portfolio Analytics — Githena",
  description:
    "Portfolio-wide CI/CD & Dependabot alert rollups, custom health rules, and repository analytics for engineering teams using Githena.",
  path: "/analytics",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena portfolio analytics dashboard",
    },
  ],
});

export default function Analytics() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/analytics",
          name: "Portfolio Analytics — Githena",
          description:
            "Portfolio-wide CI/CD and Dependabot alert rollups for engineering teams.",
          breadcrumb: buildBreadcrumbs(ANALYTICS_BREADCRUMBS),
        }),
      ])}

      <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/features#sync" className="btn-secondary">
          Sync & AI Architecture Analysis
        </Link>
        <Link href="/features#architecture" className="btn-secondary">
          Architecture Analysis
        </Link>
        <Link href="/pricing#compare" className="btn-secondary">
          Compare Plans
        </Link>
      </main>
    </div>
  );
}
