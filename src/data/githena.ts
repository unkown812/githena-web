/**
 * Structured product data for Githena across all pages.
 * Keeps copy factual, technical, and consistent across routes.
 */

export interface CapabilityItem {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  details: string;
  highlights: string[];
  iconName:
    | "refresh"
    | "activity"
    | "folder"
    | "layers"
    | "fileText"
    | "cpu"
    | "messageSquare"
    | "gitBranch"
    | "sparkles"
    | "sliders";
  pillar: "organization" | "intelligence" | "automation";
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "sync",
    eyebrow: "PORTFOLIO SYNC",
    title: "Synchronize repositories from GitHub",
    summary:
      "Pull personal, organization, and collaborator repositories into a single live index.",
    details:
      "Incremental webhook and API synchronization keeps stars, open PRs, branch protection, visibility, and default branches up to date without manual tab-switching.",
    highlights: [
      "Multi-org GitHub OAuth & fine-grained token support",
      "Incremental delta sync with webhook listeners",
      "Instant search across 10 to 1,000+ repositories",
    ],
    iconName: "refresh",
    pillar: "organization",
  },
  {
    id: "health",
    eyebrow: "OBSERVABILITY",
    title: "Monitor repository health",
    summary:
      "Spot stale dependencies, failing workflows, missing READMEs, and unprotected branches at a glance.",
    details:
      "Every repository receives a transparent health breakdown covering CI pass rate, documentation completeness, license presence, and commit recency.",
    highlights: [
      "Portfolio-wide CI/CD & Dependabot alert rollups",
      "Custom health rules per folder or client",
      "Early warning flags for abandoned or drifting repos",
    ],
    iconName: "activity",
    pillar: "organization",
  },
  {
    id: "folders",
    eyebrow: "TAXONOMY",
    title: "Organize repositories into custom folders",
    summary:
      "Group sprawling GitHub accounts into structured folders by client, stack, product, or lifecycle.",
    details:
      "GitHub flattens everything into a single chronological list. Githena lets you build nested virtual workspaces—without touching upstream repo names or URLs.",
    highlights: [
      "Nested folders for clients, experiments, and archives",
      "Smart auto-grouping rules by topic, language, or prefix",
      "Pinned workspaces for active sprint focus",
    ],
    iconName: "folder",
    pillar: "organization",
  },
  {
    id: "bulk",
    eyebrow: "SCALE ENGINE",
    title: "Perform bulk repository operations",
    summary:
      "Archive old experiments, toggle visibility, apply topic tags, or update settings across dozens of repos at once.",
    details:
      "Select a folder or filtered query and execute batched GitHub mutations with a dry-run diff preview and full audit log before anything changes.",
    highlights: [
      "Dry-run preview before executing batch mutations",
      "Bulk archive, unarchive, topic tagging, and visibility",
      "Rate-limit aware queue with per-repo status",
    ],
    iconName: "layers",
    pillar: "automation",
  },
  {
    id: "docs",
    eyebrow: "AI DOCUMENTATION",
    title: "Generate and improve documentation with AI",
    summary:
      "Draft accurate READMEs, setup guides, and API overviews grounded directly in your repository files.",
    details:
      "Instead of generic boilerplate, Githena inspects package manifests, directory trees, and entry points to propose documentation PRs you can review and merge.",
    highlights: [
      "Context-aware README & CONTRIBUTING generation",
      "Detects undocumented environment variables and scripts",
      "One-click pull request creation for review",
    ],
    iconName: "fileText",
    pillar: "intelligence",
  },
  {
    id: "architecture",
    eyebrow: "SYSTEM ANALYSIS",
    title: "Analyze repository architecture",
    summary:
      "Map modules, runtime boundaries, frameworks, and dependency graphs across any codebase.",
    details:
      "Onboard onto unfamiliar repositories in minutes. Githena parses ASTs, config files, and service boundaries to surface how data and control flow.",
    highlights: [
      "Framework, build tool, and dependency detection",
      "Entry-point and module coupling breakdown",
      "Cross-repository service dependency mapping",
    ],
    iconName: "cpu",
    pillar: "intelligence",
  },
  {
    id: "qa",
    eyebrow: "REPO Q&A",
    title: "Ask questions about repositories",
    summary:
      "Query any repository—or an entire folder—in natural language with file-and-line citations.",
    details:
      "Ask where authentication is enforced, how a webhook is validated, or which services share a schema, and get grounded answers linked to exact paths.",
    highlights: [
      "File-path and symbol citations in every answer",
      "Cross-repo queries across an entire folder",
      "Zero training on your private source code",
    ],
    iconName: "messageSquare",
    pillar: "intelligence",
  },
  {
    id: "diagrams",
    eyebrow: "VISUAL TOPOLOGY",
    title: "Generate Mermaid architecture diagrams",
    summary:
      "Turn complex directory trees and service relationships into clean, editable Mermaid flowcharts.",
    details:
      "Export system diagrams, sequence flows, and module dependency graphs as copy-ready Mermaid syntax for your READMEs, wikis, and design docs.",
    highlights: [
      "Flowcharts, sequence diagrams, and module graphs",
      "Live interactive preview with instant Mermaid copy",
      "Auto-sync diagram PRs when architecture shifts",
    ],
    iconName: "gitBranch",
    pillar: "intelligence",
  },
  {
    id: "summaries",
    eyebrow: "ACTIVITY DIGESTS",
    title: "Summarize repository activity",
    summary:
      "Generate crisp changelogs, sprint digests, and commit summaries across multiple repositories.",
    details:
      "Keep stakeholders and maintainers aligned without reading hundreds of commit messages. Roll up merged PRs, releases, and hotfixes into weekly briefs.",
    highlights: [
      "Daily or weekly multi-repo release digests",
      "PR & commit clustering by feature or bugfix",
      "Markdown and Slack-ready summary exports",
    ],
    iconName: "sparkles",
    pillar: "automation",
  },
  {
    id: "metadata",
    eyebrow: "GOVERNANCE",
    title: "Manage repository metadata at scale",
    summary:
      "Standardize descriptions, homepage URLs, topics, licenses, and branch rules across your portfolio.",
    details:
      "Keep public and internal catalogs clean and discoverable. Audit missing descriptions or inconsistent topic tags and fix them in a single table view.",
    highlights: [
      "Spreadsheet-style inline metadata editor",
      "Topic taxonomy enforcement & license checks",
      "Template presets for new client or OSS repos",
    ],
    iconName: "sliders",
    pillar: "automation",
  },
];

export interface DemoRepo {
  name: string;
  folder: string;
  language: string;
  health: number;
  status: "Healthy" | "Needs Docs" | "CI Warning";
  openPrs: number;
  updated: string;
  topics: string[];
}

export const DEMO_REPOS: DemoRepo[] = [
  {
    name: "githena/core-engine",
    folder: "Core Platform",
    language: "TypeScript",
    health: 98,
    status: "Healthy",
    openPrs: 4,
    updated: "12m ago",
    topics: ["nextjs", "ai-engine", "github-api"],
  },
  {
    name: "githena/mermaid-ast",
    folder: "AI Analyzers",
    language: "Rust",
    health: 94,
    status: "Healthy",
    openPrs: 2,
    updated: "1h ago",
    topics: ["ast", "mermaid", "graph"],
  },
  {
    name: "acme-client/checkout-v2",
    folder: "Client Work",
    language: "TypeScript",
    health: 76,
    status: "Needs Docs",
    openPrs: 7,
    updated: "3h ago",
    topics: ["ecommerce", "stripe", "react"],
  },
  {
    name: "oss-labs/cli-scaffold",
    folder: "Open Source",
    language: "Go",
    health: 82,
    status: "CI Warning",
    openPrs: 5,
    updated: "1d ago",
    topics: ["cli", "devtools", "oss"],
  },
];

export const STATS_ITEMS = [
  {
    value: 10,
    suffix: "x",
    label: "FASTER PORTFOLIO TRIAGE",
    caption: "Replace manual repo-by-repo tabs with unified folder views",
  },
  {
    value: 1000,
    suffix: "+",
    label: "REPOS PER WORKSPACE",
    caption: "Indexed with incremental sync and instant metadata filtering",
  },
  {
    value: 60,
    suffix: "s",
    label: "MERMAID ARCHITECTURE GEN",
    caption: "From raw codebase AST to editable system diagrams",
  },
  {
    value: 100,
    suffix: "%",
    label: "DRY-RUN BULK SAFETY",
    caption: "Preview every batch mutation before touching GitHub",
  },
];

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  org: string;
  avatarUrl: string;
  repoCount: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "We maintain 64 open-source packages and client forks. Githena turned a Friday afternoon of clicking through GitHub settings into a two-minute folder audit.",
    author: "Elena Rostova",
    role: "Principal Maintainer",
    org: "Vertex OSS Collective",
    avatarUrl: "https://picsum.photos/seed/githena-elena/120/120",
    repoCount: "64 repos managed",
  },
  {
    quote:
      "The Mermaid architecture generator and repo Q&A cut our new-engineer onboarding time in half. Developers get an accurate system map before writing a single line.",
    author: "Marcus Vance",
    role: "VP of Engineering",
    org: "Northstar Cloud",
    avatarUrl: "https://picsum.photos/seed/githena-marcus/120/120",
    repoCount: "140+ microservices",
  },
  {
    quote:
      "Bulk metadata tagging and health checks finally keep our agency client handoffs consistent. Every repo ships with a verified README, license, and clean topics.",
    author: "Sora Takahashi",
    role: "Founding Partner",
    org: "Kanso Digital Studio",
    avatarUrl: "https://picsum.photos/seed/githena-sora/120/120",
    repoCount: "88 client repos",
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  command: string;
  output: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Connect GitHub via OAuth",
    description:
      "Authenticate securely with scoped GitHub permissions. Choose personal accounts, specific organizations, or individual repository collections.",
    command: "githena auth connect --scope repo,read:org",
    output: "✓ Connected @dev-studio (128 repositories indexed in 2.4s)",
  },
  {
    step: "02",
    title: "Organize into Smart Folders",
    description:
      "Group repositories into custom folders by client, product, language, or archive status without altering upstream GitHub URLs.",
    command: "githena folder create 'Client Work' --match 'topic:client-*'",
    output: "✓ Grouped 24 repositories into /Client Work (auto-sync enabled)",
  },
  {
    step: "03",
    title: "Analyze Health & Architecture",
    description:
      "Run portfolio health checks, ask natural-language codebase questions, and generate Mermaid architecture diagrams grounded in real files.",
    command: "githena analyze --diagram mermaid --health-audit",
    output: "✓ Generated 14 Mermaid graphs • Flagged 3 missing READMEs",
  },
  {
    step: "04",
    title: "Execute Bulk Operations Safely",
    description:
      "Standardize topics, update descriptions, archive stale experiments, or open AI documentation PRs with a dry-run diff preview.",
    command: "githena bulk apply --folder 'Archive 2024' --archive --dry-run",
    output: "✓ Dry-run verified: 11 repos queued • 0 conflicts • Ready to apply",
  },
];

export interface UseCaseItem {
  id: string;
  audience: string;
  eyebrow: string;
  headline: string;
  problem: string;
  solution: string;
  capabilitiesUsed: string[];
  imageUrl: string;
  imageAlt: string;
}

export const USE_CASES: UseCaseItem[] = [
  {
    id: "maintainers",
    audience: "Open-Source Maintainers",
    eyebrow: "OPEN SOURCE",
    headline: "Keep dozens of packages healthy without burnout",
    problem:
      "Maintaining 20+ OSS libraries means juggling issue backlogs, stale Dependabot PRs, inconsistent README badges, and scattered release notes.",
    solution:
      "Group packages by ecosystem, monitor CI & release health in one table, auto-summarize weekly activity, and standardize metadata across every repo.",
    capabilitiesUsed: [
      "Repository Health Monitoring",
      "Bulk Metadata Management",
      "AI Activity Summaries",
    ],
    imageUrl: "https://picsum.photos/seed/githena-oss/800/500",
    imageAlt: "Open source maintainer reviewing unified repository health dashboard",
  },
  {
    id: "teams",
    audience: "Engineering Teams & Leads",
    eyebrow: "ENGINEERING TEAMS",
    headline: "Onboard engineers and audit microservices in minutes",
    problem:
      "As service counts grow, architectural knowledge fragments. New hires spend days tracing which repo owns which API or queue.",
    solution:
      "Use Githena's AI architecture analyzer and Mermaid diagram generator to keep living system maps up to date, paired with cross-repo Q&A.",
    capabilitiesUsed: [
      "Architecture Analysis",
      "Mermaid Diagram Generation",
      "Natural-Language Repo Q&A",
    ],
    imageUrl: "https://picsum.photos/seed/githena-teams/800/500",
    imageAlt: "Engineering team collaborating over generated Mermaid architecture diagram",
  },
  {
    id: "agencies",
    audience: "Agencies & Consultants",
    eyebrow: "CLIENT PORTFOLIOS",
    headline: "Separate client codebases cleanly and ship polished handoffs",
    problem:
      "Client repositories, internal starters, and prototypes blur together in GitHub's flat list, and documentation often slips before handoff.",
    solution:
      "Isolate every client in dedicated folders, run pre-handoff health checks, and generate complete README & setup docs via AI pull requests.",
    capabilitiesUsed: [
      "Custom Workspace Folders",
      "AI Documentation PRs",
      "Bulk Archive & Visibility",
    ],
    imageUrl: "https://picsum.photos/seed/githena-agency/800/500",
    imageAlt: "Cleanly organized client repository folders and documentation checklist",
  },
];

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  ctaLabel: string;
  ctaHref: string;
  recommended?: boolean;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For solo developers organizing personal GitHub portfolios.",
    monthlyPrice: 0,
    annualPrice: 0,
    ctaLabel: "Start for free",
    ctaHref: "/contact?plan=starter",
    features: [
      "Up to 25 synced GitHub repositories",
      "Custom folders & portfolio search",
      "Repository health scorecards",
      "10 AI repo Q&A queries / month",
      "Mermaid diagram preview & export",
    ],
  },
  {
    id: "pro",
    name: "Pro Command",
    description: "For power builders and active open-source maintainers.",
    monthlyPrice: 19,
    annualPrice: 15,
    ctaLabel: "Get Pro Command",
    ctaHref: "/contact?plan=pro",
    recommended: true,
    features: [
      "Unlimited synced repositories",
      "Bulk operations with dry-run preview",
      "Unlimited AI Q&A & architecture analysis",
      "AI README & documentation PRs",
      "Automated weekly activity digests",
      "Spreadsheet metadata editor",
    ],
  },
  {
    id: "team",
    name: "Team & Enterprise",
    description: "For engineering orgs managing multi-team GitHub estates.",
    monthlyPrice: 49,
    annualPrice: 39,
    ctaLabel: "Contact sales",
    ctaHref: "/contact?plan=team",
    features: [
      "Everything in Pro Command",
      "Shared organization folders & rules",
      "Cross-org GitHub Enterprise sync",
      "Role-based bulk operation approvals",
      "Audit logs & compliance exports",
      "Dedicated onboarding & SLA support",
    ],
  },
];

export const COMPARE_MATRIX = [
  {
    group: "Portfolio & Sync",
    rows: [
      { feature: "Synced repositories", starter: "Up to 25", pro: "Unlimited", team: "Unlimited" },
      { feature: "Custom workspace folders", starter: "5 folders", pro: "Unlimited", team: "Shared Org" },
      { feature: "Webhook incremental sync", starter: true, pro: true, team: true },
      { feature: "Repository health scorecards", starter: true, pro: true, team: true },
    ],
  },
  {
    group: "AI Intelligence",
    rows: [
      { feature: "Natural-language repo Q&A", starter: "10 / mo", pro: "Unlimited", team: "Unlimited" },
      { feature: "Mermaid architecture diagrams", starter: "5 / mo", pro: "Unlimited", team: "Unlimited" },
      { feature: "AI documentation PR generator", starter: false, pro: true, team: true },
      { feature: "Multi-repo activity summaries", starter: false, pro: true, team: true },
    ],
  },
  {
    group: "Bulk Operations & Governance",
    rows: [
      { feature: "Bulk archive, topics & visibility", starter: false, pro: true, team: true },
      { feature: "Dry-run diff preview", starter: false, pro: true, team: true },
      { feature: "Inline metadata spreadsheet", starter: true, pro: true, team: true },
      { feature: "Team audit logs & RBAC", starter: false, pro: false, team: true },
    ],
  },
];

export interface FaqItem {
  id: string;
  category: "General" | "Security" | "AI & Diagrams" | "Billing";
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-githena",
    category: "General",
    question: "What is Githena?",
    answer:
      "Githena is an AI-powered GitHub command center and repository management engine for developers, open-source maintainers, and engineering teams. It sits as an intelligent portfolio layer on top of GitHub, giving you custom folders, cross-repo health monitoring, bulk operations, AI architecture analysis, Mermaid diagram generation, and natural-language repository Q&A across dozens or hundreds of repositories.",
  },
  {
    id: "rename-github",
    category: "General",
    question: "Does organizing repos into Githena folders rename them on GitHub?",
    answer:
      "No. Githena folders are non-destructive virtual workspaces. Your GitHub URLs, remotes, CI workflows, and clone paths remain completely untouched. Folders exist only inside Githena.",
  },
  {
    id: "security-code",
    category: "Security",
    question: "Is my private source code used to train AI models?",
    answer:
      "Never. Code context retrieved for architecture analysis, Mermaid diagram generation, or repository Q&A is processed strictly in-memory for your session and is never used for model training. Private repository files remain scoped to your OAuth session.",
  },
  {
    id: "oauth-scopes",
    category: "Security",
    question: "What GitHub permissions does Githena require?",
    answer:
      "Read-only metadata and repository scopes are sufficient for syncing, health monitoring, and architecture Q&A. Write permissions are only requested if you choose to execute bulk metadata updates or open AI documentation pull requests. You can review and revoke access at any time in your GitHub settings.",
  },
  {
    id: "mermaid-support",
    category: "AI & Diagrams",
    question: "What kinds of Mermaid diagrams can Githena generate?",
    answer:
      "Githena generates system flowcharts, module dependency graphs, API request sequence diagrams, and multi-repo service maps. Every diagram can be previewed live and copied as clean Mermaid markdown for your READMEs, wikis, and design docs.",
  },
  {
    id: "bulk-safety",
    category: "General",
    question: "How do bulk operations prevent accidental changes?",
    answer:
      "Every bulk operation—such as archiving, updating topics, or changing visibility—runs through a dry-run preview first. You see the exact list of affected repositories and field diffs before confirming. The rate-limit aware queue also reports per-repo status so nothing fails silently.",
  },
  {
    id: "billing-cancel",
    category: "Billing",
    question: "Can I start on Starter and upgrade or cancel anytime?",
    answer:
      "Yes. Starter is free forever for up to 25 repositories. You can upgrade to Pro Command or Team at any time, switch between monthly and annual billing, or cancel without lock-in. Your repository data remains intact after cancellation.",
  },
  {
    id: "activity-digests",
    category: "AI & Diagrams",
    question: "What activity summaries does Githena produce?",
    answer:
      "Githena generates daily or weekly multi-repo release digests, clustering merged PRs, releases, and hotfixes by feature or bugfix. Summaries export as Markdown or Slack-ready briefs, keeping stakeholders and maintainers aligned without reading hundreds of commit messages.",
  },
  {
    id: "documentation-prs",
    category: "AI & Diagrams",
    question: "Can Githena write documentation for my repositories?",
    answer:
      "Yes. Githena inspects package manifests, directory trees, and entry points to draft accurate READMEs, setup guides, and API overviews grounded in your actual repository files. It detects undocumented environment variables and scripts, then creates a pull request you can review and merge.",
  },
  {
    id: "health-scorecards",
    category: "General",
    question: "What does the repository health scorecard check?",
    answer:
      "Every repository receives a transparent health breakdown covering CI pass rate, documentation completeness, license presence, commit recency, stale dependencies, failing workflows, missing READMEs, and unprotected branches. You get early warning flags for abandoned or drifting repos.",
  },
  {
    id: "cross-repo-qa",
    category: "AI & Diagrams",
    question: "Can I ask questions across multiple repositories at once?",
    answer:
      "Yes. Githena's repository Q&A supports cross-repo queries across an entire folder. You can ask which services share a schema, where authentication is enforced, or how a webhook is validated, and get grounded answers linked to exact file paths and line numbers.",
  },
  {
    id: "smart-folders",
    category: "General",
    question: "How do smart auto-grouping rules work?",
    answer:
      "Githena lets you build nested virtual workspaces grouped by client, stack, product, or lifecycle. Smart auto-grouping rules automatically sort repositories by topic, language, or prefix, so you never have to manually drag repos into folders as your portfolio grows.",
  },
  {
    id: "pricing-starter",
    category: "Billing",
    question: "What is included in the free Starter plan?",
    answer:
      "The Starter plan is free forever and includes up to 25 synced GitHub repositories, custom folders and portfolio search, repository health scorecards, 10 AI repo Q&A queries per month, and Mermaid diagram preview and export.",
  },
  {
    id: "team-enterprise",
    category: "Billing",
    question: "What does Team & Enterprise include that Pro does not?",
    answer:
      "Team & Enterprise adds shared organization folders and rules, cross-org GitHub Enterprise sync, role-based bulk operation approvals, audit logs and compliance exports, and dedicated onboarding with SLA support.",
  },
];
