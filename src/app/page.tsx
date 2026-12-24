import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { FAQ_ITEMS, STATS_ITEMS } from "@/data/githena";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/Reveal";

import { WorkspacePreview } from "@/components/WorkspacePreview";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  buildMetadata,
  buildWebPageSchema,
  buildFAQSchema,
  renderJsonLdAll,
  homeBreadcrumb,
  buildBreadcrumbs,
} from "@/lib/seo";
import styles from "./home.module.css";

const HOME_PAGE_FAQS = FAQ_ITEMS.filter(
  (f) => f.category === "General" || f.category === "Security",
);

export const metadata: Metadata = buildMetadata({
  title: `${SITE_CONFIG.name} — AI-Powered GitHub Command Center`,
  description:
    "Command your entire GitHub portfolio from one intelligent workspace. Githena brings custom folders, health monitoring, bulk operations, and AI architecture analysis to every repo you own. Start free with up to 25 repositories.",
  path: "/",
  type: "website",
  images: [
    {
      url: "/image.png",
      width: 1200,
      height: 630,
      alt: "Githena AI-powered GitHub command center hero",
    },
  ],
});

export default function HomePage() {
  const breadcrumbs: { label: string; href: string }[] = [homeBreadcrumb];

  return (
    <div className="grid-frame">
      {renderJsonLdAll([
        buildWebPageSchema({
          path: "/",
          name: `${SITE_CONFIG.name} — Homepage`,
          description:
            "AI-powered GitHub command center for developers, open-source maintainers, and engineering teams managing multiple repositories at portfolio scale.",
          breadcrumb: buildBreadcrumbs(breadcrumbs),
        }),
        buildFAQSchema(HOME_PAGE_FAQS),
      ])}

      {/* 1. HERO SECTION */}
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <Reveal>
          <span className="eyebrow-mono">
            AI-POWERED GITHUB COMMAND CENTER
            <span className="eyebrow-cursor" aria-hidden="true" />
          </span>

          <h1 id="home-hero-title" className={styles.heroTitle}>
            Command your entire GitHub portfolio from one intelligent workspace.
          </h1>

          <p className={styles.heroSubtitle}>
            GitHub is built for managing one repository at a time. Githena sits
            as an intelligent management engine on top of GitHub—bringing custom
            folders, health monitoring, bulk operations, and AI architecture
            analysis to every repo you own.
          </p>

          <div className={styles.heroActions}>
            <Link href="/features" className="btn-secondary">
              Explore 10 Core Engines
            </Link>
          </div>
        </Reveal>

        <Reveal delayMs={120} className={styles.heroVisual}>
          <Image
            src="/image.png"
            alt="Githena geometric brand emblem"
            width={320}
            height={240}
            priority
            style={{ width: "100%", maxWidth: "240px", height: "auto" }}
          />
          <span className={styles.heroVisualCaption}>
            UNIFIED PORTFOLIO ENGINE • V1.0
          </span>
        </Reveal>
      </section>

      {/* Segmented Brand Rule */}
      <div className="segmented-rule" aria-hidden="true" />

      {/* 2. INTERACTIVE WORKSPACE PREVIEW */}
      <section aria-label="Interactive Githena workspace preview">
        <WorkspacePreview />
      </section>

      {/* 3. WHY GITHENA — ALTERNATING LEFT-RIGHT SECTIONS */}
      <section aria-labelledby="why-githena-heading">
        <div className={styles.sectionHeader}>
          <Reveal>
            <span className="eyebrow-mono">
              PORTFOLIO ARCHITECTURE
              <span className="eyebrow-cursor" aria-hidden="true" />
            </span>
            <h2 id="why-githena-heading" className={styles.sectionTitle}>
              Stop navigating dozens of GitHub tabs one repo at a time
            </h2>
          </Reveal>
        </div>

        {/* Row 1: Text Left, Visual Right */}
        <div className={styles.altRow}>
          <Reveal className={styles.altTextCell}>
            <span className="eyebrow-mono">01 / SYNC & CUSTOM FOLDERS</span>
            <h3 style={{ margin: 0, fontSize: "1.6rem", fontWeight: 600 }}>
              Unify personal, org, and client repositories into structured folders
            </h3>
            <p style={{ margin: 0, color: "var(--ink-muted)" }}>
              Synchronize repositories from GitHub with live webhook updates.
              Organize sprawling portfolios into virtual folders by client,
              stack, or lifecycle—without altering upstream GitHub URLs.
            </p>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                color: "var(--ink-body)",
                fontSize: "0.94rem",
              }}
            >
              {[
                "Monitor CI status, open PRs, and documentation health",
                "Filter instantly across 10 to 1,000+ repositories",
                "Zero destructive changes to your GitHub remotes",
              ].map((pt) => (
                <li
                  key={pt}
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <CheckCircle2
                    size={16}
                    style={{ color: "var(--accent-primary)", flexShrink: 0 }}
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div>
              <Link href="/features/sync" className="btn-secondary">
                <span>See Sync & Health</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className={`${styles.altMediaCell} graph-paper`}>
            <Image
              src="https://picsum.photos/seed/githena-folders/720/460"
              alt="Githena folder taxonomy and repository health view"
              width={720}
              height={460}
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--hairline-strong)",
              }}
            />
          </Reveal>
        </div>

        {/* Row 2: Visual Left, Text Right */}
        <div className={`${styles.altRow} ${styles.altRowReverse}`}>
          <Reveal className={styles.altTextCell}>
            <span className="eyebrow-mono">02 / AI CODEBASE INTELLIGENCE</span>
            <h3 style={{ margin: 0, fontSize: "1.6rem", fontWeight: 600 }}>
              Analyze architecture, ask questions, and generate Mermaid diagrams
            </h3>
            <p style={{ margin: 0, color: "var(--ink-muted)" }}>
              Onboard onto any repository in seconds. Githena inspects modules,
              manifests, and entry points to answer technical questions, draft
              accurate READMEs, and export editable Mermaid architecture maps.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link href="/features/mermaid-diagrams" className="btn-secondary">
                <Sparkles size={15} />
                <span>Explore AI Engine</span>
              </Link>
              <Link href="/workflow" className="btn-secondary">
                <span>See How It Works</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className={`${styles.altMediaCell} graph-paper`}>
            <Image
              src="https://picsum.photos/seed/githena-mermaid/720/460"
              alt="AI repository architecture analysis and Mermaid diagram output"
              width={720}
              height={460}
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--hairline-strong)",
              }}
            />
          </Reveal>
        </div>

        {/* Row 3: Text Left, Visual Right */}
        <div className={styles.altRow}>
          <Reveal className={styles.altTextCell}>
            <span className="eyebrow-mono">03 / BULK OPERATIONS & METADATA</span>
            <h3 style={{ margin: 0, fontSize: "1.6rem", fontWeight: 600 }}>
              Execute safe bulk mutations and metadata governance at scale
            </h3>
            <p style={{ margin: 0, color: "var(--ink-muted)" }}>
              Archive stale experiments, standardize topics, update descriptions,
              and summarize multi-repo activity in one pass—always protected by a
              dry-run diff preview before touching GitHub.
            </p>
            <div>
              <Link href="/features/bulk-operations" className="btn-secondary">
                <Layers size={15} />
                <span>Explore Bulk Engine</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className={`${styles.altMediaCell} graph-paper`}>
            <Image
              src="https://picsum.photos/seed/githena-bulk/720/460"
              alt="Bulk repository metadata editor with dry-run preview"
              width={720}
              height={460}
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--hairline-strong)",
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* 4. ANIMATED STATISTICS COUNTER SECTION */}
      <section aria-label="Platform performance benchmarks">
        <div className={styles.statsGrid}>
          {STATS_ITEMS.map((stat, idx) => (
            <Reveal key={stat.label} delayMs={idx * 70} className={styles.statCell}>
              <div className={styles.statNumber}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="eyebrow-mono" style={{ fontSize: "0.72rem" }}>
                {stat.label}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.88rem",
                  color: "var(--ink-muted)",
                }}
              >
                {stat.caption}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. TESTIMONIAL CAROUSEL */}
      <section aria-label="Engineering voices">
        <div className={styles.sectionHeader}>
          <Reveal>
            <span className="eyebrow-mono">
              BUILT FOR MULTI-REPO BUILDERS
              <span className="eyebrow-cursor" aria-hidden="true" />
            </span>
            <h2 className={styles.sectionTitle}>
              Trusted by maintainers, leads, and agencies
            </h2>
          </Reveal>
        </div>
        <TestimonialCarousel />
      </section>

      {/* 6. FAQ PREVIEW */}
      <section aria-labelledby="home-faq-title">
        <div
          className={styles.sectionHeader}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <Reveal>
            <span className="eyebrow-mono">ANSWERS</span>
            <h2 id="home-faq-title" className={styles.sectionTitle}>
              Frequently asked questions
            </h2>
          </Reveal>
          <Link href="/faq" className="btn-secondary">
            View all FAQs
          </Link>
        </div>
        <FaqAccordion items={HOME_PAGE_FAQS} />
      </section>

      {/* 7. CLOSING CTA BANNER */}
      <section className={`${styles.ctaBanner} graph-paper`}>
        <Reveal>
          <span className="eyebrow-mono">
            READY FOR PORTFOLIO CLARITY
            <span className="eyebrow-cursor" aria-hidden="true" />
          </span>
          <h2
            style={{
              margin: "12px auto 8px",
              fontSize: "clamp(1.85rem, 3.4vw, 2.6rem)",
              fontWeight: 600,
              maxWidth: "22ch",
            }}
          >
            Turn scattered repositories into one command center.
          </h2>
          <p
            style={{
              margin: "0 auto 24px",
              color: "var(--ink-muted)",
              maxWidth: "52ch",
            }}
          >
            Start free with up to 25 repositories, or talk with us about Team &
            Enterprise multi-org deployments.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "12px",
            }}
          >
            <Link href="/contact" className="btn-primary">
              Start Free Workspace
            </Link>
            <Link href="/pricing" className="btn-secondary">
              Compare Plans
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
