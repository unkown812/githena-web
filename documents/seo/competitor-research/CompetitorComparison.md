# Competitor Comparison — Githena

## Main value proposition

- **Githena**: "Command your entire GitHub portfolio from one intelligent workspace. Githena sits as an intelligent management engine on top of GitHub—bringing custom folders, health monitoring, bulk operations, and AI architecture analysis to every repo you own."
- **Forkfolio**: Hosted portfolio builder; free $0; Pro $9/mo or $79/yr.
- **SerisLab**: AI-generated professional copy for portfolios/resumes; 3-minute setup.
- **Devfolio Sync**: Freemium #2 of 18 in Hackathon Software; 23 templates; instant re-sync.

## Product capabilities comparison

| Capability | Githena (existing) | Forkfolio | SerisLab | Devfolio Sync |
|---|---|---|---|---|
| Multi-repo sync / OAuth | ✅ Live webhook updates, CI status, PRs, docs health | ✅ Nightly GitHub sync every 24h | ✅ Auto-sync public repos or resume upload | ✅ Reads public repos, pins languages, re-reads every 24h |
| Bulk mutations with dry-run preview | ✅ Dry-run diff before touching GitHub remotes | ✅ Batch mutations + audit log | ✅ Dry-run preview & rate-limit aware queue | ✅ Dry-run preview & audit log |
| AI architecture analysis (AST, deps, graphs) | ✅ AST parsing, dependency graphs, module coupling | ❌ No mention | ✅ Generates Mermaid diagrams from code | ❌ Not mentioned |
| Natural-language Q&A (repo-qa) | ✅ "Natural-language questions with file-and-line citations" | ✅ Public work only, chat window | ✅ AI generates content from README/code | ❌ Not mentioned |
| Mermaid diagram generation | ✅ Flowcharts, sequence diagrams, module graphs | ✅ Templates include mermaid-diagrams | ✅ AI writes mermaid output | ❌ Not mentioned |
| Metadata governance spreadsheet | ✅ Spreadsheet editor, topic taxonomy, license checks | ✅ Spreadsheet editor, topics, licenses | ✅ Resume/career history export | ❌ Not mentioned |
| Custom domains | ✅ Free address at `name.forkfolio.dev`, Pro custom domain | ✅ Custom slug + domain | ✅ Custom slug | ✅ Custom domain provisioned |
| Health monitoring | ✅ Dependabot alerts, rollups, scorecards | ❌ Not mentioned | ❌ Not mentioned | ❌ Not mentioned |
| Activity summaries | ✅ Daily/weekly changelogs & digests | ❌ Not mentioned | ❌ Not mentioned | ❌ Not mentioned |
| Social links (Twitter/X/Linkedin) | ✅ Twitter card summary_large_image, LinkedIn company page | ✅ Twitter card | ❌ Not mentioned | ❌ Not mentioned |

## Target audiences

- Developers, engineering teams, agencies, maintainers, open-source contributors, multi-repo managers.
- Engineering: AI architecture, bulk ops, metadata governance, activity summaries.
- Agencies/consultants: separate use-case pages planned (`use-cases/agencies`).
- Personal developers: personal page, resume download.

## Pricing & plans

- **Free**: $0 forever — hosted portfolio, 5 templates, nightly sync, AI assistant, résumé parsing, badges.
- **Pro**: $9/month or $79/year (equivalent $6.58/month). Adds all 23 templates, custom domain, instant re-sync, no badge.
- **Portify**: Free plan, Pro $9/mo or $79/yr, 22 looks, AI assistant answering public work only.
- **Forkfolio**: Free $0; Pro $9/mo or $79/yr ($6.58/mo annual).

## Integrations

- GitHub OAuth sign-in (primary).
- Webhook listeners (Dependabot, CI/CD).
- REST API routes for import/enrichment/AI enhancement/export/sharing/templates/auth/monitoring.
- Email/Slack messaging? Not explicitly configured (robots allow Googlebot/Bingbot/AI bots on `/`).

## User experience

- Skip link → main content.
- ThemeProvider wraps Navbar, Footer, InteractiveChrome.
- Internal anchors via `featureAnchor()`, `useCaseAnchor()`.
- JSON-LD blocks render per-page structured data (Organization, WebSite, WebPage, BreadcrumbList, FAQ, SoftwareApplication).
- Robots: index true, follow true, googleBot allow, AI crawlers allow.

## Positioning

- **Strength**: Unified single command center for multiple repos; health monitoring; bulk ops; AI-first workflow; strong SEO (Open Graph, Twitter card, JSON-LD).
- **Gap vs competitors**: Fewer feature pages than Forkfolio/SerisLab; limited real-time sync (nightly); AI scope restricted to public data; no dedicated tutorial series; no troubleshooting deep-dive.
