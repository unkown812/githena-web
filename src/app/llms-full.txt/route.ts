import { NextResponse } from "next/server";
import { SITE_CONFIG, PRIMARY_NAV } from "@/data/site";
import { CAPABILITIES, FAQ_ITEMS, PRICING_TIERS, USE_CASES } from "@/data/githena";

export async function GET() {
  const lines: string[] = [];

  lines.push(`# ${SITE_CONFIG.name} — Complete Project Overview`);
  lines.push("");
  lines.push(`**Tagline:** ${SITE_CONFIG.tagline}`);
  lines.push(`**Website:** ${SITE_CONFIG.url}`);
  lines.push(`**Email:** ${SITE_CONFIG.email}`);
  lines.push(`**Support:** ${SITE_CONFIG.supportEmail}`);
  lines.push(`**Twitter:** ${SITE_CONFIG.twitterHandle}`);
  lines.push("");
  lines.push("## Product description");
  lines.push(SITE_CONFIG.description);
  lines.push("");
  lines.push("## Entity identity");
  lines.push("- Product: Githena");
  lines.push("- Brand: Githena Inc.");
  lines.push("- Category: Developer tools / GitHub repository management");
  lines.push("- Industry: AI automation, developer productivity");
  lines.push("- Primary offering: AI-powered GitHub command center for portfolio-scale repository management");
  lines.push("");
  lines.push("## Problems solved");
  lines.push("- Developers waste time navigating dozens of GitHub tabs one repo at a time");
  lines.push("- Scattered repositories lack structure, documentation, and health visibility");
  lines.push("- Manual bulk updates across repositories are error-prone");
  lines.push("- Onboarding engineers onto unfamiliar codebases takes days");
  lines.push("");
  lines.push("## Solutions");
  lines.push("- Custom virtual workspace folders without altering GitHub URLs");
  lines.push("- Portfolio-wide CI/CD and Dependabot health rollups");
  lines.push("- Bulk repository operations with dry-run diff preview");
  lines.push("- AI architecture analysis and dependency mapping");
  lines.push("- Natural-language repository Q&A with file-and-line citations");
  lines.push("- Mermaid architecture diagram generation");
  lines.push("- AI-generated README and documentation pull requests");
  lines.push("- Multi-repo activity summaries and changelogs");
  lines.push("- Repository metadata governance at scale");
  lines.push("");
  lines.push("## Technologies");
  lines.push("- Next.js 16.5.3 (App Router)");
  lines.push("- React 19, TypeScript ^5");
  lines.push("- Tailwind CSS 4.3.3");
  lines.push("- GitHub OAuth (scoped: repo, read:org)");
  lines.push("- GitHub webhooks for incremental delta sync");
  lines.push("- lucide-react icons");
  lines.push("");
  lines.push("## Users");
  lines.push("- Open-source maintainers managing 20+ packages");
  lines.push("- Engineering teams and leads auditing microservices");
  lines.push("- Agencies and consultants managing client codebases");
  lines.push("- Personal developers organizing GitHub portfolios");
  lines.push("");
  lines.push("## Core capabilities");
  CAPABILITIES.forEach((cap) => {
    lines.push(`- ${cap.title} (${cap.eyebrow}): ${cap.summary}`);
  });
  lines.push("");
  lines.push("## Use cases");
  USE_CASES.forEach((uc) => {
    lines.push(`- ${uc.audience}: ${uc.headline}`);
    lines.push(`  Problem: ${uc.problem}`);
    lines.push(`  Solution: ${uc.solution}`);
  });
  lines.push("");
  lines.push("## Pricing tiers");
  PRICING_TIERS.forEach((tier) => {
    lines.push(`- ${tier.name}: $${tier.monthlyPrice}/mo ($${tier.annualPrice}/yr annual)`);
    lines.push(`  ${tier.description}`);
    tier.features.forEach((f) => lines.push(`    • ${f}`));
  });
  lines.push("");
  lines.push("## Frequently asked questions");
  FAQ_ITEMS.forEach((faq) => {
    lines.push(`- Q: ${faq.question}`);
    lines.push(`  A: ${faq.answer}`);
  });
  lines.push("");
  lines.push("## Site navigation");
  PRIMARY_NAV.forEach((item) => {
    lines.push(`- ${item.label}: ${SITE_CONFIG.url}${item.href}`);
  });
  lines.push("");
  lines.push("## Privacy & security");
  lines.push("- Private source code is processed in-memory only, never used for model training");
  lines.push("- Read-only GitHub scopes by default; write only for bulk updates or docs PRs");
  lines.push("- OAuth tokens scoped per user session");
  lines.push("");
  lines.push("## Contact");
  lines.push(`- General: ${SITE_CONFIG.email}`);
  lines.push(`- Support: ${SITE_CONFIG.supportEmail}`);
  lines.push(`- Contact page: ${SITE_CONFIG.url}/contact`);

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
