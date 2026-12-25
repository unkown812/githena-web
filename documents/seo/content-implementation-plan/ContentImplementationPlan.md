# Content Implementation Plan — Githena

## Existing pages optimized (current state)

- Homepage: hero section, brand rule div, interactive workspace preview, why-portfolio-architecture rows, animated stats counter, testimonial carousel, FAQ accordion, CTA banner.
- Feature cards: sync, health-monitoring, bulk-operations, AI architecture, repo Q&A, mermaid-diagrams, AI documentation, activity summaries, metadata governance.
- Stats grid with AnimatedCounter per feature.
- TestimonialCarousel for "Built for multi-repo builders".
- FAQ accordion via `FaqAccordion` with HOME_PAGE_FAQS filter.

## New pages to create

### 1. Feature detail pages (`/features/<feature>`)
- `/features/ai-architecture` — AST parsing, dependency graphs, module coupling.
- `/features/bulk-operations` — dry-run preview & audit log.
- `/features/health-monitoring` — CI/CD rollups, Dependabot alerts, scorecards.
- `/features/custom-folders` — virtual folders by client/stack/lifecycle.
- `/features/sync` — OAuth sign-in, incremental delta sync.
- `/features/mermaid-diagrams` — flowcharts, sequence diagrams, module graphs.
- `/features/repo-qa` — natural-language questions w/ file-and-line citations.
- `/features/metadata-governance` — spreadsheet editor, topic taxonomy, license checks.
- `/features/activity-summaries` — daily/weekly changelogs & digests.
- `/features/ai-documentation` — README & CONTRIBUTING PR generation.
- `/features/metadata-governance` (already nav link).

### 2. Use-case pages (`/use-cases/<role>`)
- `/use-cases/maintainers`
- `/use-cases/engineering-teams`
- `/use-cases/agencies-consultants`
- `/use-cases/personal`

### 3. Documentation pages
- `/docs/getting-started`
- `/docs/github-api`
- `/docs/architecture`
- `/docs/mermaid-diagrams`
- `/docs/bulk-operations`
- `/docs/single-sign-on`
- `/docs/troubleshooting`

### 4. Blog articles (tutorials)
- `/blog/tutorials` → expand into individual tutorials:
  - Introduction to Githena
  - How it works
  - Mermaid diagrams generator
  - Bulk operations dry run
  - Health check repositories

### 5. Comparison pages (fair comparisons)
- `/comparisons/forkfolio`
- `/comparisons/devfolio-sync`
- `/comparisons/serislab`
- `/comparisons/portify`
- `/comparisons/ai-command-center`
- `/comparisons/portify` etc.

### 6. FAQ page
- `/faq` (exist as accordion; build separate FAQ schema via `buildFAQSchema(HOME_PAGE_FAQS)`).

### 7. Troubleshooting page
- `/docs/troubleshooting`

### 8. Pricing page
- `/pricing` exists; flesh out plan table and trial/demo links.

## Internal linking priorities

- Blog post → feature docs, docs, analytics.
- Nav items → internal anchors via `featureAnchor()`, `useCaseAnchor()`.
- Footer platform links → Features nav.
- FAQ accordion → FAQ article.

## Feasibility

All new pages are Server Components (Next.js 16) using existing `renderJsonLdAll`, `buildWebPageSchema`, `buildFAQSchema`, `buildOrganizationSchema`. No new server-side logic needed beyond adding route handlers in `page.tsx` / `layout.tsx`.
