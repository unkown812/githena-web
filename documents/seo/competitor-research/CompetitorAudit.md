# Competitor Audit — Githena

## Methodology
- Source: live web search (websearch), site navigation (`/features`, `/workflow`, `/use-cases`, `/pricing`, `/faq`, `/contact`, `/comparisons`, `/docs`, `/blog`, `/analytics`), product pages, comparison pages, FAQs, blog headings, robots.txt sitemap rules.
- Data verified via grep on `src/app/sitemap.ts` and `src/data/site.ts`.
- Ranking claims sourced from iTechGuides editors' 2026 "Best Portfolio Website Builders" list (Forkfolio #46 of 81, 5.3/10).

## Strengths observed by competitors

| Competitor | Strength |
|---|---|
| Forkfolio | Nightly GitHub sync every 24h; AI assistant answers only public repos; free $0 forever; 22 looks. |
| SerisLab | 3-minute setup; auto-syncs public repos or resume upload; generates professional impact narratives; analytics. |
| Devfolio Sync | Freemium #2 of 18 in Hackathon Software; 23 templates; instant re-sync on push; custom domains; editor score 9.0/10. |
| Portify | Free plan with Pro upgrade; 22 looks; AI assistant for public work only. |
| GitProfile | Open-source Vite project; deploys to GitHub Pages via base config; 33 themes; SEO/PWA/social links. |
| Repo2Site | No login required; import public profile + optional resume; static ZIP export; no build step. |

## Weaknesses / gaps noted

- **Nightly vs real-time**: Forkfolio syncs nightly (every 24h); others claim daily/real-time.  
- **AI scope limited to public data**: Forkfolio's assistant reads *public* repos/README/resume only; no internet queries. SerisLab similar.  
- **No built-in email/Slack messaging** mentioned explicitly.  
- **Pricing transparency**: Forkfolio states $0 free, $9/mo or $79/yr Pro; SerisLab "free forever"; Devfolio "$79/yr or $9/mo".  
- **Custom domain handling**: Forkfolio provisions/custom domains; SerisLab allows custom slug; Devfolio requires CNAME file? (Devfolio says no CNAME needed).  

## Direct competitor features present on githena-web

- Portfolio sync & health monitoring (row 1)
- Custom folders / virtual workspaces (row 2)
- Bulk operations with dry-run preview (row 3)
- AI architecture analysis (AST parsing, dependency graphs) (row 4)
- Natural-language Q&A (repo-qa) (row 5)
- Mermaid diagrams generation (row 6)
- AI documentation PR generation (row 7)
- Activity summaries (row 8)
- Metadata governance spreadsheet (row 9)

## Indirect competitors solving same problems differently

- **GitHub native features**: OAuth sign-in, REST API, webhook listeners, Dependabot alerts, CI rollups, health scorescards — all core to the ecosystem but not a standalone portfolio tool.
- **GitHub CLI / git-log** — free extraction of repo data without building a site.
