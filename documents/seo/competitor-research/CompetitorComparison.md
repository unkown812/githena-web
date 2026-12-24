# Competitor Comparison

## 1. Main value proposition

| Aspect | Githena (mine) | Forkfolio.dev | Devfolio Sync | SerisLab | Portify.ca | ai-command-center |
|---|---|---|---|---|---|---|
| Core promise | "Intelligent portfolio layer on top of GitHub — custom folders, health monitoring, bulk ops, AI architecture analysis" | Portfolio from GitHub, 22 looks, free Pro $5 once, AI assistant | AI summarization microservice + automated sync via GitHub Actions or weekly job, JWT auth, secure API routes | Static portfolio system syncing project data from GitHub repos into filterable showcase, Vercel Blob images | From commits to career: static/Supabase portfolio with metadata & screenshots | Zero-dependency LLM gateway; point any project at it → cost/traces/prompt versions/budget/alerts |
| Differentiator | Mermaid diagram generation, cross-repo health scorecards, dry-run bulk protection, OAuth scoped fine-grained tokens, incremental delta sync across 10k+ repos | Looks/templates, free tier, 24h refresh | FastAPI summarizer microservice, Next.js admin dashboard, JWT-based auth | TypeScript script fetches README/meta, outputs projects-data.js/Supabase JSON | Manual sync once daily / real-time auto-sync, skill matrix | No SDK, no DB, no telemetry, <1ms proxy overhead |

## 2. Product capabilities

- **Sync**: Incremental webhook + API sync keeps stars, PRs, branch protection, visibility up to date. (Githena)
- **Health monitoring**: CI/CD rollups, Dependabot alerts, abandoned/drifting repo warnings, early warning flags. (Githena)
- **Folders/Taxonomy**: Nested virtual workspaces by client/stack/language/lifecycle; smart auto-grouping rules. (Githena)
- **AI Architecture Analysis**: Natural-language codebase questions, Mermaid flowcharts, module dependency graphs, API sequence diagrams, multi-repo service maps. (Githena)
- **Bulk Operations**: Archive old experiments, toggle visibility, topic tagging, update settings across dozens of repos at once, dry-run preview before changes. (Githena)
- **Docs/AI Documentation**: Draft accurate READMEs, setup guides, API overviews grounded in repo files. (Githena)
- **Q&A**: Ask natural language about file-path, webhook validation, schema sharing, cross-folder queries. (Githena)
- **Diagrams**: System flowcharts, sequence flows, module graphs, API request sequences, CRUD tables. (Githena)
- **Summaries**: Daily/weekly changelogs, sprint digests, PR/commit clustering by feature/bugfix. (Githena)
- **Metadata**: Spreadsheet-style inline editor, topic taxonomy enforcement, license checks, template presets for new clients/Oss repos. (Githena)
- **Workflow**: 4-step CLI simulation (connect, organize, analyze, bulk), githena-cli step commands, terminal output display. (Githena)
- **Pricing**: Starter free (25 repos), Pro Command ($19/mo, annual $15), Team & Enterprise ($49/mo, $39/yr). Compare Plans link.
- **Integrations**: GitHub OAuth (scoped read:org), webhooks, single sign-on (OpenID Connect), email newsletter subscription, LinkedIn social links. (Githena)

## 3. Feature sets

- Sync & Custom Folders (#sync, #folders)
- AI Codebase Intelligence (#ai-analysis, mermaid gen)
- Bulk Ops & Metadata (#bulk, dry-run, topics, visibility)
- Health Monitoring (#health, CI/CD, Dependabot, abandoned repos)
- Taxonomy (#taxonomy, language/prefix grouping)
- Bulk Archive/Unarchive/Tagging/Visibility (#archive, unarchive, topic tagging, rate-limit aware queue)
- Docs Generation (#docs, context-aware README/CONTRIBUTING/API)
- Q&A (#qa, file-path citations, cross-repo queries)
- Diagrams (#diagrams, mermaid export live copy)
- Summaries (#summaries, digest exports)
- Metadata (#metadata, spreadsheet editor, license checks)
- Workflow (#workflow, CLI steps, githena-cli)
- Pricing (#pricing)
- FAQ (#faq)
- Contact (#contact, newsletter subscribe)
- Mobile drawer (#mobileOpen)

## 4. Target audiences

- Open-source maintainers (Elena Rostova testimonial)
- Engineering teams & leads (Marcus Vance, Northstar Cloud)
- Agencies & consultants (Sora Takahashi, Kanso Digital Studio)
- Client portfolios (maintainers, agencies)
- Personal developers (Umakshi Sharma personalRepoNextJs)
- Small solo devs (Tshergzeh/devfolio-sync personal use case)
- Enterprise orgs (Team & Enterprise plan)

## 5. Pricing & plans

- Starter: Free, up to 25 repositories, no lock-in.
- Pro Command: Unlimited synced repos, bulk operations dry-run, unlimited AI Q&A/architecture analysis, AI README & docs PRs, automated weekly activity digests, spreadsheet metadata editor. $19/mo, $15/yr.
- Team & Enterprise: Shared org folders & rules, cross-org sync, role-based bulk approvals, audit logs/RBAC, dedicated onboarding/SLA support. $49/mo, $39/yr.

## 6. Integrations

- GitHub (primary source of truth): OAuth connect, repos list, topics, languages, stars, forks, last update timestamp.
- Webhooks: listener config, secret names.
- Single Sign On: OpenID Connect group-to-role mappings.
- Email: newsletter subscription form (footer).
- Social: LinkedIn, GitHub, Mailto contact.
- Local storage: `last-sync.json`, `projects-data.js` (or Supabase backend).

## 7. User experience

- Glassmorphic glassmorphic UI with blur filters, hairline grids, scroll reveal animations.
- Dark/Light theme toggle via CSS variables (`--accent-primary`, etc.).
- Mobile drawer with nav links and quick-search.
- Keyboard shortcut `/` opens search modal; `Escape` closes modals.
- Skip link fixed top-left.
- Responsive grid layout (max-width 1240px).
- Accessibility: ARIA labels, keyboard focus-visible outlines.

## 8. Documentation quality

- Context-aware README & CONTRIBUTING generation via AI.
- Detects undocumented env vars/scripts.
- One-click pull request creation for review.
- Inline metadata spreadsheet editor.
- Template presets for new client/Oss repos.

## 9. Technical approach

- Next.js 16.5.3, App Router, Turbopack (@tailwindcss/turbopack v4.3.3).
- Babel plugin react-compiler 1.0.0, eslint-config-next 16.5.3, typescript ^5.
- Geist font (Urbanist swap weight 400-700), JetBrains Mono swap.
- Server Components, Link components, Image optimization (next/image).
- ISR revalidate 3600s for homepage.
- No database; uses local JSON files (projects-data.js) or external Supabase.
- No runtime dependencies beyond listed libs.

---

*Compiled 2026-12-25.*
