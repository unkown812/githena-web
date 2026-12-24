import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { USE_CASES } from "@/data/githena";
import { USE_CASE_NAV } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import {
  buildMetadata,
  buildWebPageSchema,
  renderJsonLdAll,
  buildBreadcrumbs,
} from "@/lib/seo";

const USE_CASES_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Use Cases", href: "/use-cases" },
];

export const metadata: Metadata = buildMetadata({
  title: "Use Cases & Solutions — Githena",
  description:
    "How open-source maintainers, engineering teams, agencies, and personal developers use Githena to organize, audit, and automate multi-repository GitHub portfolios.",
  path: "/use-cases",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena use cases by role",
    },
  ],
});

export default function UseCasesPage() {
  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/use-cases",
          name: "Use Cases & Solutions — Githena",
          description:
            "Solutions for open-source maintainers, engineering teams, agencies, and personal developers managing multi-repo GitHub portfolios.",
          breadcrumb: buildBreadcrumbs(USE_CASES_BREADCRUMBS),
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
            SOLUTIONS BY ROLE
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
            Built for everyone managing more than one repository
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--ink-muted)",
              maxWidth: "60ch",
              fontSize: "1.06rem",
            }}
          >
            Whether you maintain open-source ecosystems, lead microservice
            teams, or deliver client codebases, Githena adapts to your folder
            and governance workflow.
          </p>
        </Reveal>
      </section>

      <section
        style={{
          padding: "40px 32px",
          borderBottom: "1px solid var(--hairline)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "1.7rem", fontWeight: 600 }}>
          Choose your role
        </h2>
        <p style={{ margin: 0, color: "var(--ink-muted)", maxWidth: "52ch" }}>
          Each role has specific challenges. Find the one that matches yours and
          see how Githena solves it.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "12px",
            width: "100%",
            maxWidth: "700px",
          }}
        >
          {USE_CASE_NAV.map((uc) => (
            <Link
              key={uc.href}
              href={uc.href}
              className="btn-secondary"
              style={{ width: "100%", textAlign: "center" }}
            >
              {uc.label}
            </Link>
          ))}
        </div>
      </section>

      {USE_CASES.map((uc, idx) => (
        <section
          key={uc.id}
          id={uc.id}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            borderBottom: "1px solid var(--hairline)",
          }}
        >
          <Reveal
            style={{
              padding: "44px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "14px",
              order: idx % 2 === 1 ? 2 : 1,
            }}
          >
            <span className="eyebrow-mono">{uc.eyebrow}</span>
            <h2 style={{ margin: 0, fontSize: "1.65rem", fontWeight: 600 }}>
              {uc.headline}
            </h2>
            <p style={{ margin: 0, color: "var(--ink-muted)" }}>
              <strong style={{ color: "var(--ink)" }}>The challenge: </strong>
              {uc.problem}
            </p>
            <p style={{ margin: 0, color: "var(--ink-muted)" }}>
              <strong style={{ color: "var(--ink)" }}>With Githena: </strong>
              {uc.solution}
            </p>
            <ul
              style={{
                margin: "6px 0 0",
                padding: 0,
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "0.9rem",
              }}
            >
              {uc.capabilitiesUsed.map((cap) => (
                <li
                  key={cap}
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <CheckCircle2
                    size={16}
                    style={{ color: "var(--accent-primary)", flexShrink: 0 }}
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delayMs={90}
            className="graph-paper"
            style={{
              padding: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderLeft: "1px solid var(--hairline)",
              order: idx % 2 === 1 ? 1 : 2,
            }}
          >
            <Image
              src={uc.imageUrl}
              alt={uc.imageAlt}
              width={800}
              height={500}
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--hairline-strong)",
              }}
            />
          </Reveal>
        </section>
      ))}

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
          Find the right plan for your portfolio
        </h2>
        <div style={{ display: "flex", gap: "12px" }}>
          <Link href="/pricing" className="btn-primary">
            Compare Plans
          </Link>
          <Link href="/contact" className="btn-secondary">
            Request Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
