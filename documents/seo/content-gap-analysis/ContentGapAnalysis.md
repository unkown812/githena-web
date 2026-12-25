# Content Gap Analysis — Githena

## Competitor coverage vs my website (githena-web)

### Homepage content
- **Githena homepage** has hero section, brand rule div, interactive workspace preview, why-portfolio-architecture (left/right sections), animated stats counter, testimonial carousel, FAQ accordion, CTA banner.
- **Gap**: No featured snippets; no "People Also Ask" block; no comparison page on landing; no local results/forum links.

### Feature explanations
- Features: Sync & Custom Folders, AI Codebase Intelligence, Bulk Operations & Metadata Governance, Animated Statistics Counter, Testimonial Carousel, FAQ Preview, Closing CTA Banner.
- **Gap**: Each feature is a `<Reveal>` card with bullet descriptions but lacks depth pages (e.g., `/features/sync` detail). No dedicated "AI Architecture" deep-dive beyond Reveal.

### Product descriptions
- SoftwareApplication schema lists 11 features; metadata keywords include "bulk operations", "Mermaid diagrams", "health monitoring".
- **Gap**: No product page separate from homepage; no pricing page (pricing exists at `/pricing` but not detailed).

### Use cases
- USE_CASE_NAV covers maintainers, engineering teams, agencies, personal.
- **Gap**: No dedicated use-case pages for each role; only nav links.

### Industry pages
- Docs: getting-started, github-api, architecture analysis, mermaid-diagrams, bulk-operations, single-sign-on, troubleshooting.
- **Gap**: Docs exist as `/docs/*.tsx` pages but no blog posts linking docs to tutorials.

### Documentation
- `src/data/site.ts` contains org schema, website schema, software application schema, breadcrumb helpers, JSON-LD renderers.
- **Gap**: No internal documentation site; no README generation beyond buildMetadata.

### FAQs
- HOME_PAGE_FAQS = General + Security categories.
- FaqAccordion renders items via `buildFAQSchema(HOME_PAGE_FAQS)`.
- **Gap**: No standalone FAQ page; no Q&A tooling mentioned in nav (`repo-qa` feature).

### Blog articles
- Blog index: introduction-to-githena, how-it-work, tutorials, mermaid-diagrams-generator, bulk-operations-dry-run, health-check-repositories.
- **Gap**: Only 6 blog posts; no tutorial series; no "how it works" step-by-step guide.

### Comparison pages
- `/comparisons/forkfolio`, `/comparisons/devfolio-sync`, `/comparisons/serislab`, `/comparisons/portify`, `/comparisons/ai-command-center`.
- **Gap**: Comparison pages exist but lack fair side-by-side tables and user reviews.

### Alternative pages
- Not covered deeply; no alternative portfolio guides.

### Technical guides
- TechnicalGuides.md documents API integration, architecture analysis, Mermaid diagrams, bulk ops, SSO, troubleshooting.
- **Gap**: Guides are static markdown files, not interactive.

### Pricing
- `/pricing` page exists; offers: free $0, Pro $9/mo or $79/yr, availability InStock, image, offer.
- **Gap**: No plan comparison table, no trial/demo link.

### Troubleshooting
- `/docs/troubleshooting` exists.
- **Gap**: No known issues page.

### Tutorials
- `/blog/tutorials` list includes tutorials route.
- **Gap**: Tutorial content minimal; no hands-on walkthroughs.

### Blog articles
- Posts: introduction-to-githena, how-it-work, tutorials, mermaid-diagrams-generator, bulk-operations-dry-run, health-check-repositories.
- **Gap**: No original blog articles targeting uncovered queries (see SearchQueryDatabase).

### Missing pages / opportunities
- `/features/<feature>` individual pages exist as nav but no dedicated detail pages.
- `/use-cases/<role>` nav links but no dedicated role pages.
- `/faq` accordion present but no FAQ article.
- `/blog/mermaid-diagrams-generator` exists but no tutorial.
- `/analytics/index` exists but no dashboard UI.
