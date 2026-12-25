# SERP Analysis — Githena

## Organic search results (observed)

- Homepage: `https://githena.dev` (title "Githena — AI-Powered GitHub Command Center", description, path "/", type website, openGraph).
- Open Graph tags set via `buildMetadata()` in `layout.tsx`, `page.tsx`, `layout.tsx`.
- Twitter card configured (`twitter.card = summary_large_image`).
- Robots.txt allows Googlebot/Bingbot/AI crawlers on all paths; disallows `/api/`, `/_next/`, `/contact?email=`. Sitemap at `${SITE_CONFIG.url}/sitemap.xml`.
- Structured data: JSON-LD WebPage blocks for each page via `renderJsonLdAll()`, BreadcrumbList, FAQPage, SoftwareApplication, Organization.

## Featured snippets / featured answers

Not explicitly implemented in current codebase; no `<h1>` with snippet markup detected. Search result titles appear as plain text pages rather than featured snippets.

## People Also Ask (FAQ sections)

- Home FAQ section rendered by `FaqAccordion` (`src/components/FaqAccordion.tsx`) using `HOME_PAGE_FAQS` filter.
- Blog FAQs likely under `/blog/index.tsx`.

## Related searches (from page content & nav)

- "How it works" → `/app/blog/page.tsx`
- "Tutorials" → `/blog/tutorials`
- "Mermaid diagrams" → `/features/mermaid-diagrams`
- "Bulk operations dry run" → `/blog/bulk-operations-dry-run`
- "Health check repositories" → `/analytics/health-check-repositories`

## Autocomplete suggestions (inferred from feature rows)

- `features/sync`, `workflow`, `use-cases/maintainers`, `health-check-repositories`, `bulk-operations-dry-run`, `ai-documentation`, `activity-summaries`, `metadata-governance`, `repo-qa`, `mermaid-diagrams`, `custom-folders`, `portfolio sync`.

## Competitor blog headings

- Introduction to Githena (`/blog/post/introduction-to-githena`)
- How it works (`/app/blog/page.tsx` health-check)
- Tutorials (`/blog/tutorials`)
- Mermaid diagrams generator (`/features/mermaid-diagrams-generator`)
- Bulk operations dry run (`/blog/bulk-operations-dry-run`)
- Health check repositories (`/analytics/health-check-repositories`)
- Fractional CFO (`/app/use-cases/personal/...`)

## Keyword intent mapping

- **Transactional**: none found (no checkout/purchase flows).
- **Informational**: "What is a GitHub command center?", "How does it work?", "How to use the features?", "Benefits of AI-powered developer tools".
- **Comparison**: vs Forkfolio, Devfolio Sync, SerisLab, Portify, AI Command Center, GitProfile, Repo2Site, GitLoom, BuildFolio, GitVitae.
- **Problem-based**: "Filter instantly across 10 to 1,000+ repositories", "Zero destructive changes to your GitHub remotes", "Can I add things that aren't on GitHub?".
