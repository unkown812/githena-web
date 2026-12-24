# Content Implementation Plan

## Existing pages optimized (low effort)
- Home page hero: add Mermaid diagram preview link, expand "Why Githena" section.
- Features page: add individual feature deep-dives or links to /features/{feature}.
- Workflow page: keep 4 steps; add terminal output display.
- Pricing page: keep tier cards; add plan detail table.

## New search landing pages (high priority)
- `/blog/introduction-to-githena`
- `/blog/how-it-work`
- `/blog/mermaid-diagrams-generator`
- `/blog/bulk-operations-dry-run-preview`
- `/blog/health-check-repositories`

## Documentation content (high priority)
- API reference guide (`/docs/api/github`)
- Setup guide (`/docs/setup`)
- Environment variables detection guide
- Architecture analysis guide (`/docs/architecture`)
- Single sign-on guide (`/docs/single-sign-on`)
- Token usage guide (`/docs/token-usage`)

## FAQs (high priority)
- Extend `FaqAccordion` with full items:
  - What is Githena?
  - Does organizing repos into Githena folders rename them on GitHub? (answer: no, virtual workspaces)
  - Is my private source code used to train AI models? (never)
  - What GitHub permissions does Githena require? (read-only metadata + optional write for bulk updates)
  - How do bulk operations prevent accidental changes? (dry-run preview first)
  - Can I start on Starter and upgrade/cancel anytime? (yes)
  - Merge conflicts / notifications / privacy
  - Troubleshooting common issues

## Comparison pages (medium priority)
- Create `/comparisons/forkfolio`, `/comparisons/devfolio-sync`, `/comparisons/serislab`, `/comparisons/portify`.

## Blog articles (high priority)
- Write original posts targeting informational queries:
  - "How does Githena work?"
  - "What is a Mermaid architecture diagram generator?"
  - "How to use the githena quick-search modal"
  - "Best practices for repository health monitoring"

## Tutorials (high priority)
- Add step-by-step guides:
  - Connect GitHub via OAuth
  - Filter repositories by topic/language/prefix
  - Run githena folder create
  - AI-generated README drafts

## Internal linking opportunities
- Navbar → features#sync, #health, #diagrams, #bulk, #workflow, #use-cases, #pricing, #faq, #contact — already linked.
- Footer links → social (github.com, linkedin.com), mailto email.
- Sitemap maps PRIMARY_NAV entries under SITE_CONFIG.url — correct.
- Add cross-link from UseCases grid to specific case pages (e.g., agencies, teams, maintainers).

## Metadata updates
- OpenGraph title/description/url/siteName present in layout.tsx.
- JSON-LD injected in body script.
- Twitter card summary_large_image present.
- Keywords array updated in metadata (GitHub repository manager, AI GitHub command center, etc.).
- robots.txt sitemap.xml configured.

## Technical improvements
- Replace `next/image` src="/image.png" with dynamic image generation where possible.
- Add `revalidate: 3600` ISR for homepage (already set).
- Ensure dark mode persistence syncs to <html data-theme="..."> (already implemented).
- Fix company link in footer (currently points to /contact instead of workflow/status/gitHub Integration) — update FOOTER_COLUMNS[Company] href.

---

*Prioritized: High = gaps that directly affect discoverability & user intent; Medium = structural completeness.*
