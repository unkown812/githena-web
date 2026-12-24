# Content Gap Analysis

## Gap matrix: Competitor coverage vs Githena website coverage

| Topic / Query | Competitor Coverage | My Website Coverage | Gap | Priority |
|---|---|---|---|---|
| Homepage content & value prop | All major competitors (Forkfolio, Devfolio Sync, SerisLab, Portify, ai-command-center) advertise "AI-powered portfolio", "command center", "sync from GitHub" prominently. | Homepage hero exists with tagline, subtitle contrasting GitHub vs Githena. Missing detailed explainer of Mermaid diagrams, bulk operations, Q&A. | Deepen hero paragraph; add Mermaid diagram preview link. | Medium |
| Feature explanations (Sync, Health, Diagrams, Bulk Ops, Metadata, Workflow, Pricing, FAQ, Contact) | Each feature has a dedicated section or row in FeaturesExplorer, WorkflowStepper, UseCases, PricingClient. But no individual feature landing pages (e.g., /features#sync). | Brief descriptions per capability in navbar search results; no separate deep-dive pages. | Add /features/{feature} pages or expand existing sections into full pages. | High |
| Product descriptions | Competitors describe product deeply (e.g., Kthena LLM platform, ethena compliance training, pyThena AI execution helper). Mine is one-paragraph tagline. | One-line description in metadata. | Write richer product blurbs for each core offering (Portfolio Sync, Health Monitoring, AI Architecture, Bulk Operations, Docs, Q&A, Diagrams, Summaries, Metadata, Workflow, Pricing, FAQ, Contact). | Medium |
| Use cases | Use Cases page lists roles (maintainers, teams, agencies) and problems/solutions. | Grid by role with problem → solution. | Expand into dedicated use-case pages (e.g/,use-cases/maintainers, /use-cases/agencies). | Medium |
| Documentation | No separate docs site; mentions AI documentation PR generator via docs tool. | Mentions "Generate and improve documentation with AI". | Create missing technical docs: API reference, architecture guide, setup guide, environment variables detection. | High |
| FAQs | Only 4 items (what-is-githena, rename-github, security-code, oauth-scopes). Competitors typically have 10+ (see Ethena FAQ list, etc.). | FaqAccordion.items = first 4 of FAQ_ITEMS array. | Extend accordion to cover Security, Billing/Cancellation, Merge Conflicts, Notifications, Privacy, Bulk Safety, Troubleshooting, CI/CD alerts. | High |
| Blog articles / tutorials | None found. | None. | Create original blog posts: "How does Githena work?", "What is Mermaid diagram generator?", "Bulk archive dry-run preview", "Health check repositories", "Early access walkthrough". Target informational searches. | High |
| Comparison pages | None on site. | Navbar links internal; no cross-product comparisons. | Add /comparisons/forkfolio, /comparisons/devfolio-sync, /comparisons/serislab. Fair fair comparison table with features, pricing, integrations. | Medium |
| Technical guides | None. | None. | Build technical guides: API routes (`/api/github`), webhook listeners, single-sign-on (OpenID Connect), token usage, provider connections, architecture diagram. | High |
| Pricing explanations | Simple tier cards (Starter/Free, Pro $19, Team $49). | Same. | Add plan details: features per tier, upgrade paths, cancellation policy, trial periods. | Low |
| Troubleshooting | None. | None. | Add troubleshooting page: "Why repos don't update", "Webhook validation errors", "OAuth scoped permissions", "Dry-run diff preview failures". | High |
| Tutorials | None. | None. | Create tutorial-style pages: "Connect GitHub via OAuth", "Filter repositories by topic/language/prefix", "Run githena folder create", "AI-generated README drafts". | High |

---

*Prioritized by: relevance to actual product (repo sync, AI analysis, portfolios), search intent demand, and competitor strength.*
