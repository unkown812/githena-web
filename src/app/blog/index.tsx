import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const BLOG_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

export const metadata: Metadata = buildMetadata({
  title: "Blog & Tutorials — Githena",
  description:
    "How Githena works, how it analyzes repositories, and how to get started. Tutorials, announcements, and engineering insights for GitHub portfolio management.",
  path: "/blog",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena blog and tutorials",
    },
  ],
});

export default function BlogIndex() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/blog",
          name: "Blog & Tutorials — Githena",
          description:
            "Tutorials, announcements, and engineering insights for GitHub portfolio management.",
          breadcrumb: buildBreadcrumbs(BLOG_BREADCRUMBS),
        }),
      ])}

      <Reveal>
        <Link href="/blog/introduction-to-githena" className="btn-secondary">
          Introduction to Githena
        </Link>
        <Link href="/blog/how-it-work" className="btn-secondary">
          How It Works & Architecture
        </Link>
        <Link href="/blog/tutorials" className="btn-secondary">
          Tutorials & Guides
        </Link>
      </Reveal>
    </div>
  );
}
