/**
 * Central site configuration for Githena.
 * Holds navigation, routes, footer structure, and brand metadata.
 */

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const SITE_CONFIG = {
  name: "Githena",
  tagline: "AI-Powered GitHub Command Center & Repository Management Engine",
  description:
    "Githena is an AI-powered GitHub command center for developers, open-source maintainers, and engineering teams managing multiple repositories at portfolio scale.",
  url: "https://githena.dev",
  email: "hello@githena.dev",
  supportEmail: "support@githena.dev",
  twitterHandle: "@githena_dev",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com/company/githena",
};

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Features",
    href: "/features",
    description: "Sync, AI architecture analysis, Mermaid diagrams, and bulk ops",
  },
  {
    label: "Workflow",
    href: "/workflow",
    description: "How Githena layers portfolio intelligence on top of GitHub",
  },
  { label: "Use Cases", href: "/use-cases", description: "Built for maintainers, engineering teams, and agencies" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Comparisons", href: "/comparisons", description: "Compare Githena with Forkfolio, Devfolio Sync, SerisLab..." },
  { label: "Docs", href: "/docs", description: "Technical guides, API reference, and setup tutorials" },
  { label: "Blog", href: "/blog", description: "Tutorials, announcements, and engineering insights" },
  { label: "Analytics", href: "/analytics", description: "Portfolio-wide CI/CD & Dependabot alert rollups, custom health rules..." },
];

export const FEATURE_NAV: NavItem[] = [
  { label: "Portfolio Sync", href: "/features/sync", description: "Multi-org GitHub OAuth & incremental delta sync" },
  { label: "Health Monitoring", href: "/features/health-monitoring", description: "CI/CD rollups, Dependabot alerts, health scorecards" },
  { label: "Custom Folders", href: "/features/custom-folders", description: "Nested virtual workspaces by client, stack, or lifecycle" },
  { label: "Bulk Operations", href: "/features/bulk-operations", description: "Batch mutations with dry-run preview & audit log" },
  { label: "AI Architecture", href: "/features/ai-architecture", description: "AST parsing, dependency graphs, module coupling" },
  { label: "Repo Q&A", href: "/features/repo-qa", description: "Natural-language questions with file-and-line citations" },
  { label: "Mermaid Diagrams", href: "/features/mermaid-diagrams", description: "Flowcharts, sequence diagrams, module graphs" },
  { label: "AI Documentation", href: "/features/ai-documentation", description: "README & CONTRIBUTING PR generation" },
  { label: "Activity Summaries", href: "/features/activity-summaries", description: "Daily/weekly changelogs & multi-repo digests" },
  { label: "Metadata Governance", href: "/features/metadata-governance", description: "Spreadsheet editor, topic taxonomy, license checks" },
];

export const USE_CASE_NAV: NavItem[] = [
  { label: "Open-Source Maintainers", href: "/use-cases/maintainers", description: "Keep dozens of packages healthy without burnout" },
  { label: "Engineering Teams", href: "/use-cases/teams", description: "Onboard engineers and audit microservices in minutes" },
  { label: "Agencies & Consultants", href: "/use-cases/agencies", description: "Separate client codebases cleanly and ship polished handoffs" },
  { label: "Personal Developers", href: "/use-cases/personal", description: "Organize your personal GitHub portfolio for free" },
];

export const DOC_NAV: NavItem[] = [
  { label: "Getting Started", href: "/docs/getting-started", description: "Connect GitHub, organize folders, run your first analysis" },
  { label: "GitHub API Integration", href: "/docs/github-api", description: "REST API routes, OAuth scopes, webhook listeners" },
  { label: "Architecture Analysis", href: "/docs/architecture", description: "AST parsing, dependency graphs, runtime boundaries" },
  { label: "Mermaid Diagrams", href: "/docs/mermaid-diagrams", description: "Generate flowcharts, sequence diagrams, module graphs" },
  { label: "Bulk Operations", href: "/docs/bulk-operations", description: "Dry-run preview, batch mutations, rate-limit aware queue" },
  { label: "Single Sign-On", href: "/docs/single-sign-on", description: "OpenID Connect group-to-role mappings" },
  { label: "Troubleshooting", href: "/docs/troubleshooting", description: "Common issues, OAuth errors, webhook validation, dry-run failures" },
];

export const COMPARISON_NAV: NavItem[] = [
  { label: "vs Forkfolio", href: "/comparisons/forkfolio", description: "Forkfolio.dev vs Githena" },
  { label: "vs Devfolio Sync", href: "/comparisons/devfolio-sync", description: "Devfolio Sync vs Githena" },
  { label: "vs SerisLab", href: "/comparisons/serislab", description: "SerisLab vs Githena" },
  { label: "vs Portify", href: "/comparisons/portify", description: "Portify.ca vs Githena" },
  { label: "vs AI Command Center", href: "/comparisons/ai-command-center", description: "ai-command-center vs Githena" },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Command Center", href: "/" },
      { label: "Core Features", href: "/features" },
      { label: "How It Works", href: "/workflow" },
      { label: "Use Cases", href: "/use-cases" },
    ],
  },
  {
    heading: "Capabilities",
    links: FEATURE_NAV.map((f) => ({ label: f.label, href: f.href })),
  },
  {
    heading: "Resources",
    links: [
      { label: "Pricing & Plans", href: "/pricing" },
      { label: "Compare Plans", href: "/pricing#compare" },
      { label: "Documentation", href: "/docs" },
      { label: "FAQ & Help", href: "/faq" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Sales", href: "/contact" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Early Access", href: "/contact?plan=starter" },
      { label: "Security & OAuth", href: "/faq#security" },
      { label: "Comparisons", href: "/comparisons" },
      { label: "GitHub Integration", href: "/features/sync" },
    ],
  },
];
