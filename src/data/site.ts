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
  {
    label: "Use Cases",
    href: "/use-cases",
    description: "Built for maintainers, engineering teams, and agencies",
  },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Comparisons", href: "/comparisons", description: "Compare plans across competitors like Forkfolio, Devfolio Sync, SerisLab..." },
  { label: "Analytics", href: "/analytics", description: "Portfolio-wide CI/CD & Dependabot alert rollups, custom health rules..." },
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
    links: [
      { label: "Repository Sync", href: "/features#sync" },
      { label: "Health Monitoring", href: "/features#health" },
      { label: "Mermaid Diagrams", href: "/features#diagrams" },
      { label: "Bulk Operations", href: "/features#bulk" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Pricing & Plans", href: "/pricing" },
      { label: "Compare Plans", href: "/pricing#compare" },
      { label: "FAQ & Docs", href: "/faq" },
      { label: "Contact Sales", href: "/contact" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Early Access", href: "/workflow" },
      { label: "Security & OAuth", href: "/faq#security" },
      { label: "Status", href: "/workflow" },
      { label: "GitHub Integration", href: "/features" },
    ],
  },
];
