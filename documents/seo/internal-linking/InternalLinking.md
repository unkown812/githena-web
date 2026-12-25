# Internal Linking — Githena

## Existing internal links (from code)

- `homeBreadcrumb` → `/`
- Navbar → `<Navbar />`, Footer → `<Footer />`, InteractiveChrome → `<InteractiveChrome />`.
- Layout: ThemeProvider > Navbar, Main (`id="main-content"`), Footer, InteractiveChrome.
- JSON-LD blocks render per-page via `renderJsonLdAll(jsonLdBlocks)`, `buildWebPageSchema`, `buildOrganizationSchema`, `buildSoftwareApplicationSchema`, `buildFAQSchema`, `buildBreadcrumbSchema`.
- Breadcrumbs: `homeBreadcrumb` = Home; `buildBreadcrumbs(breadcrumbs)` generates listItem items with position/name/item.
- Anchors: `featureAnchor(featureId)` → `/features#${featureId}`; `useCaseAnchor(roleId)` → `/use-cases#${roleId}`.

## Suggested new/internal links

- Blog post `/blog/introduction-to-githena` → link to `/features/ai-architecture`, `/docs/architecture`, `/blog/how-it-work`.
- `/blog/how-it-work` → link to `/workflow`, `/analytics/index`.
- `/blog/tutorials` → link to `/docs/getting-started`, `/docs/github-api`.
- Comparison pages (`/comparisons/*`) → link to main `/` and `/features`.
- FAQ accordion (`/faq`) → link to `/blog/faq` if exists; currently no separate FAQ page.
- Footer platform links map to Features nav: Command Center → `/`, Core Features → `/features`, How It Works → `/workflow`, Use Cases → `/use-cases`, Resources → pricing/compare/docs/faq/blog/contact.

## Structure

All routes are indexable via Next.js `buildWebPageSchema({path, name, description, isPartOf?, breadcrumb?})`. Each page renders a WebPage + BreadcrumbList + OpenGraph/Twitter card + JSON-LD blocks.
