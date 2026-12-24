import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const FOLDERS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Custom Folders", href: "/features/custom-folders" },
];

export const metadata: Metadata = buildMetadata({
  title: "Custom Workspace Folders — Organize GitHub Repositories",
  description:
    "Group sprawling GitHub accounts into structured folders by client, stack, product, or lifecycle with Githena. Nested virtual workspaces without touching upstream repo names or URLs.",
  path: "/features/custom-folders",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena custom workspace folders repository organization",
    },
  ],
});

export default function CustomFoldersPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/features/custom-folders",
          name: "Custom Workspace Folders — Githena",
          description:
            "Organize repositories into nested virtual workspaces by client, stack, product, or lifecycle.",
          breadcrumb: buildBreadcrumbs(FOLDERS_BREADCRUMBS),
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
            TAXONOMY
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
            Organize repositories into custom folders
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "62ch",
              fontSize: "1.08rem",
            }}
          >
            GitHub flattens everything into a single chronological list. Githena
            lets you build nested virtual workspaces—without touching upstream
            repo names or URLs. Group by client, stack, product, or lifecycle.
          </p>
        </Reveal>
      </section>

      <section
        style={{
          padding: "48px 32px",
          borderBottom: "1px solid var(--hairline)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}
      >
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Nested folders
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Create folders for clients, experiments, and archives. Hierarchy
            reflects how you actually work, not how GitHub lists repos.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Smart auto-grouping
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Auto-group repositories by topic, language, or prefix so new repos
            land in the right folder automatically.
          </p>
        </div>
        <div className="graph-paper" style={{ padding: "32px", borderRadius: "var(--radius-md)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "1.4rem", fontWeight: 600 }}>
            Pinned workspaces
          </h2>
          <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            Pin active sprint folders for instant focus on the repositories that
            matter right now.
          </p>
        </div>
      </section>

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
        <h2 style={{ margin: 0, fontSize: "1.8rem", fontWeight: 600 }}>
          Stop scrolling through flat repo lists
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Build nested virtual workspaces that match how your team actually
          organizes code.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link href="/contact" className="btn-primary">
            Start Free Workspace
          </Link>
          <Link href="/features" className="btn-secondary">
            All Features
          </Link>
        </div>
      </section>
    </div>
  );
}
