import type { Metadata } from "next";
import { Mail, ShieldCheck, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const CONTACT_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
];

export const metadata: Metadata = buildMetadata({
  title: "Contact & Early Access — Githena",
  description:
    "Request early access to Githena, schedule a Team & Enterprise walkthrough, or reach out to our engineering support team. hello@githena.dev",
  path: "/contact",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena contact and early access",
    },
  ],
});

export default function ContactPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/contact",
          name: "Contact & Early Access — Githena",
          description:
            "Request early access to Githena or schedule a Team & Enterprise walkthrough.",
          breadcrumb: buildBreadcrumbs(CONTACT_BREADCRUMBS),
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
            CONTACT & ACCESS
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
            Start unifying your GitHub portfolio
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "58ch",
              fontSize: "1.06rem",
            }}
          >
            Request workspace access, book a technical walkthrough for your
            engineering org, or ask about custom GitHub Enterprise setups.
          </p>
        </Reveal>
      </section>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        }}
      >
        <section
          style={{
            padding: "40px 32px",
            borderRight: "1px solid var(--hairline)",
            borderBottom: "1px solid var(--hairline)",
          }}
        >
          <ContactForm />
        </section>

        <aside
          className="graph-paper"
          style={{
            padding: "40px 32px",
            borderBottom: "1px solid var(--hairline)",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            className="glass-card"
            style={{ padding: "22px", borderRadius: "var(--radius-md)" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
              <Mail size={18} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 600 }}>
                Direct Engineering Contact
              </h2>
            </div>
            <p style={{ margin: "0 0 6px", color: "var(--ink-muted)", fontSize: "0.9rem" }}>
              General & onboarding:{ " "}
              <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--link-color)" }}>
                {SITE_CONFIG.email}
              </a>
            </p>
            <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.9rem" }}>
              Technical support:{" "}
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} style={{ color: "var(--link-color)" }}>
                {SITE_CONFIG.supportEmail}
              </a>
            </p>
          </div>

          <div
            className="glass-card"
            style={{ padding: "22px", borderRadius: "var(--radius-md)" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
              <ShieldCheck size={18} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 600 }}>
                Zero-Training Privacy Guarantee
              </h2>
            </div>
            <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.9rem" }}>
              Private repository files analyzed for Mermaid diagrams or Q&A are
              never stored for model training and remain scoped to your OAuth
              session.
            </p>
          </div>

          <div
            className="glass-card"
            style={{ padding: "22px", borderRadius: "var(--radius-md)" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
              <Terminal size={18} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 600 }}>
                Typical Response Window
              </h2>
            </div>
            <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.9rem" }}>
              We respond to all workspace onboarding and enterprise inquiries
              within 1 business day.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
