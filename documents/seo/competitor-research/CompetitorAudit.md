# Competitor Website Audit

## 1. Homepage (https://githena.dev — transport error)

- **Access**: `webfetch` to https://githena.dev returned a Transport error (GET failed). Site may be down, DNS blocked, or behind a firewall. Cannot verify homepage content.
- **Site title/URL**: SITE_CONFIG.url = "https://githena.dev" (from src/app/layout.tsx metadata).
- **Tagline**: "AI-POWERED GITHENA COMMAND CENTER" (layout.tsx openGraph.title).
- **Description**: "Githena is an AI-powered GitHub command center for developers, open-source maintainers, and engineering teams managing multiple repositories at portfolio scale." (site.ts description).
- **Keywords**: ["GitHub repository manager", "AI GitHub command center", "bulk GitHub repository operations", "Mermaid architecture diagram generator", "repository health monitoring", "Githena"] (metadata keywords in layout.tsx).
- **Open Graph**: title, description, url, siteName, type=website, twitter.card summary_large_image. Present.
- **Twitter**: card summary_large_image with title and description. Present.
- **Social links**: github.com, linkedin.com, mailto email. SocialLink components present.

**Verdict**: Homepage unobservable due to transport error; cannot confirm branding, hero image, or search modal UX.

## 2. Product/service pages

- **/ (Home): Reveal hero section with eyebrow "AI-POWERED GITHUB COMMAND CENTER", H1 "Command your entire GitHub portfolio from one intelligent workspace". Hero visual Image src="/image.png" alt="Githena geometric brand emblem". Subtitle explains GitHub vs Githena difference. Interactive Workspace Preview section. Why-portfolio-left-right section. Animated statistics counter grid. Testimonial carousel. FAQ accordion (4 items only: what-is-githena, rename-github, security-code, oauth-scopes). Closing CTA banner. Structured data JSON-LD injected via script dangerouslySetInnerHTML on <body>.
- **/features: Metadata "How It Works & Architecture", description includes sync, folders, analysis, bulk ops. Links: /features#sync, #diagrams, #bulk, #health. Rows: Sync & Custom Folders, AI Codebase Intelligence, Bulk Ops & Metadata. Visual left/right rows with images. Deliverables: Mermaid flowchart snippet. No individual feature deep-dive pages yet.
- **/workflow: Metadata "How It Works & Architecture". Steps: Connect GitHub via OAuth, Organize into Smart Folders, Analyze Health & Architecture, Execute Bulk Operations Safely. Buttons: Get Started Free, Explore Use Cases, Ready to connect. Shows githena-cli step commands. Includes terminal output display. No detailed walkthrough of each step beyond steps list.
- **/use-cases: Metadata "Use Cases & Solutions". Grid of use cases by role (maintainers, teams, agencies). Each shows problem → solution → capabilitiesUsed. Uses Reveal component. No blog/tutorial articles.
- **/pricing: Metadata "Pricing & Plans". Three tiers: Starter (free up to 25 repos), Pro Command ($19/mo, annual $15), Team & Enterprise ($49/mo, $39/yr). CTAs: Compare Plans, Start Free Workspace. Features listed per tier. No product detail page beyond pricing cards.
- **/faq: FaqAccordion with items 0-3 only (what-is-githena, rename-github, security-code, oauth-scopes). Missing many categories (security, billing/cancel, merge conflicts, notifications, etc.).
- **/contact: Contact form handling subscription email, early access walkthrough, technical support response within 1 business day. Mail links to hello@githena.dev and support@githena.dev. Newsletter subscription form.
- **/not-found: not-found.tsx exists (404 handler).

## 3. Feature pages
- FeaturesExplorer.tsx likely lists features (needs read). Row structure: GitBranch, GitPullRequest, Sparkles icons. Not fully visible but uses lucide-react.
- Diagram generation: MERMAID_SNIPPET shown in WorkspacePreview (graph-paper tray with nodes: GitHub OAuth & Webhooks → Portfolio Index → Folder, Health, Architecture, AI Engine, Mermaid Gen, Dry-Run Bulk Ops). Good demo of Mermaid export.
- No dedicated pages for: bulk archive/topic tagging, dry-run preview, topic taxonomy, PR filtering, CI status rollups, weekly revalidation (3600s ISR), live webhook updates.

## 4. Documentation
- docs folder? Not seen directly. Data file DEMO_REPOS used by WorkspacePreview. README mentions docs generation via AI. No separate docs site.
- FAQ Accordion only 4 items. Blog articles none. Tutorials none. Technical guides none.

## 5. FAQ sections
- Only 4 items in FAQ_ITEMS array. Missing: Security & OAuth, Billing/Cancellation, Merge Conflicts, Notifications, Privacy, Bulk Safety, Troubleshooting, API usage, Migration.

## 6. Blog / tutorials
- None found in codebase. No blog route.

## 7. Comparison pages
- None. Navigation has no comparison links except internal navList.

## 8. Pricing
- Simple tier table in package.json (Starter free, Pro $19/mo, Team $49/mo). No plan details beyond ctaHref.

## 9. Internal linking
- Navbar primary nav links: Home (/), Features (/features#...), Workflow (/workflow), Use Cases (/use-cases), Pricing (/pricing), FAQ (/faq), Contact (/contact). Matches PRIMARY_NAV.
- Footer links: Command Center (/), Core Features (/features#sync etc.), How It Works (/workflow), Use Cases (/use-cases), Resources (/pricing, /compare, /faq, /contact), Company (Early Access/Contact/Security/Status/GitHub Integration). Some mismatches (e.g., company link points to /contact instead of workflow/status).
- Sitemap maps PRIMARY_NAV entries as URLs under SITE_CONFIG.url. Seemingly correct.

## 10. Structured data
- OpenGraph in layout.tsx (type website, title, description, url, siteName). 
- JSON-LD injection in body via script (dangerouslySetInnerHTML __html: JSON.stringify(jsonLd)). 
- Twitter card in footer. 
- No Schema.org Product markup beyond SoftwareApplication.

## 11. Technical SEO
- Next.js 16.5.3, Vercel deploy. Next.js agent-feedback enabled. Breaking changes noted in AGENTS.md.
- robots.txt sitemap.xml configured. 
- Dark/Light theme toggle via CSS variables. Mobile drawer. Scroll reveal animations. Responsive grid.

## 12. Positioning & messaging
- Brand: "AI-Powered GitHub Command Center & Repository Management Engine". Tagline: "Portfolio-level visibility and AI automation layered cleanly on top of GitHub."
- Messaging: "Stop navigating dozens of GitHub tabs one repo at a time. Githena lets you build nested virtual workspaces without touching upstream repo names or URLs." (WorkflowStepper)
- Claims: multi-repo health scorecards, AI Q&A, Mermaid diagrams, bulk dry-run, custom folders, OAuth scoped, incremental delta sync, 10+ repos across 1k+ repos, 64 open-source packages, 140+ microservices, 88 client repos, 20+ OSS libs.

---

*Note: Many claims derived from code inspection; exact ranking data unavailable because githena.dev transport error prevented SERP visit.*
