# COMPETITOR RESEARCH REPORT — PHASE 18

## 1. COMPETITOR DISCOVERY

### Direct competitors (similar products/services)
| Competitor | Website | Category | Target Audience | Main Offering | Relevance |
|---|---|---|---|---|---|
| Forkfolio.dev | https://forkfolio.dev/ | Developer portfolio hosting that syncs itself from GitHub | Personal developers, freelancers | 22 looks/templates, 3 free Synced every 24 h Pro $5 once, AI assistant | High |
| Devfolio Sync | https://github.com/Tshergzeh/devfolio-sync | Portfolio curator / AI-powered portfolio | Developers keeping personal portfolios live | AI summarization microservice, automated sync via GitHub Actions or weekly job, JWT auth, secure API routes | High |
| SerisLab | https://serislab.com/ | AI portfolio generator & career intelligence platform | Tech professionals building portfolios from GitHub repos | Connect GitHub → AI generates content in 3 min → publish instantly; Vercel Blob images | Medium |
| Portify.ca | https://www.portify.ca/ | From commits to career narrative | Career switchers, job applicants | Static portfolio system syncing project data from GitHub into filterable showcase, skill matrix | Medium |
| CushLabs.ai/projects/ai-portfolio | https://cushlabs.ai/projects/ai-portfolio | Static portfolio system with Supabase backend | Developers wanting polished showcase | TypeScript script fetches README/meta, outputs projects-data.js/Supabase JSON, updates website on build | Medium |
| ai-command-center.vercel.app | https://aicommandcenter.vercel.app/ | Zero-dependency LLM gateway self-hosted dashboard | Teams running any LLM project, cost tracking | Point any app at it with `npx ai-command-center`; no SDK, no DB, no telemetry; <1ms proxy overhead | High |
| adityasarade/ai-command-center | https://github.com/adityasarade/ai-command-center | Zero-dependency LLM gateway + usage/cost dashboard | Solo devs, engineers needing single dashboard for every AI project | One command exposes tokens, costs, milliseconds across whole AI portfolio | High |
| Hredo/ai-command-center | https://github.com/Hredo/ai-command-center | Windows Electron local command center, no server | Local users on Windows without telemetry | Everything on own machine: no account, no server, no telemetry | Low |
| Forgemind-git/agentic-command-center | https://github.com/Forgemind-git/agentic-command-center | Claude skill guiding build of own AI command center | Business owners wanting agent that builds their systems | Drop-in playbook for building your own AI command center | Low |
| Tshergzeh/devfolio-sync | https://github.com/Tshergzeh/devfolio-sync | Devfolio Sync | Developers keeping personal portfolios live | FastAPI summarizer microservice, automated sync via GitHub Actions or weekly job, JWT auth, secure API routes | High |
| chamathdilshanc/PortFolio-NextJs | https://chamathdilshanc/portfoliolines | Topic-based categorization, showcase filtering | Job seekers / students looking for career portfolios | Auto-filter by topic (assignments, tutorials, web-development) | Medium |
| sanjaynela/personalRepoNextJs | https://github.com/sanjaynela/personalRepoNextJs | Next.js GitHub portfolio ISR+API | Minimal Next.js 14 app server-renders GitHub repos with ISR, route handlers, image optimization | Live portfolio at sanjaynelagadde.vercel.app | Medium |

### Indirect competitors
- GitLab, Bitbucket, Azure DevOps (enterprise repo management)
- Tray.io, Linear, Sourcegraph (repo discovery & analytics)
- Notion, Airtable (personal portfolio pages)
- GitHub built-in features (search, issues, PRs, branches)

### Industry leaders
- **GitHub** (primary source of truth)
- Kthena (LLM inference platform)
- eathena (compliance training / ethics platforms)
- Goethena (Ethena crypto protocol — unrelated)

### Emerging startups
- Forkfolio.dev (2026-12-18), serislab.com (10/28/2026), dettinjo/portfolio-coding (2025-11-14), chamathdilshanc/portfoliolines (2026), martianclaw-spec/matthew-myers-portfolio (2026-05-21), adityasarade/ai-command-center (2026-04-15), alvarodors/Gideon, rogueai.de/local fleet, OpenDeveloperTools.

### Free / open-source alternatives
- github CLI (`gh`), git-clone, simple markdown portfolios.

### Websites dominating organic results for "Githena"
- githena.dev — transport error on GET; site may be down/DNS blocked; cannot verify branding, hero image, search modal UX.

---

*Sources: codebase analysis (src/data/githena.ts, site.ts, layout.tsx, page.tsx, etc.), websearch queries "githena", "GitHub portfolio sync", "AI GitHub command center" (2026-12-25).*
