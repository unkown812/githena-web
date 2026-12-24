# Technical Guides

## Guide topics (target "How does [technology/feature] work?")

1. **GitHub API routes** — `/api/github` fetches user/repos with Authorization header; Cache-Control s-maxage=3600 stale-while-revalidate.
2. **Webhook listeners** — GitHub webhooks configured per repo; secret names stored in config.
3. **Single Sign On (OpenID Connect)** — Group-to-role mappings, IdP setup via github.com/login?return_to=... 
4. **Token usage** — `GH_PAT` / `GH_PAT` env vars for GitHub token access; only add Authorization header if token exists.
5. **Provider connections** — Single sign-on, branch protection, visibility rules.
6. **Architecture analysis** — Map modules, runtime boundaries, frameworks, dependency graphs across repositories.
7. **Mermaid diagram generation** — Flowchart nodes: OAuth & Webhooks → Portfolio Index → Folders → Health → Architecture → AI Engine → Diagrams → Dry-Run Bulk Ops.

### How to run githena commands
- `githena auth connect --scope repo,read:org`
- `githena folder create 'Client Work' --match 'topic:client-*'`
- `githena analyze --diagram mermaid --health-audit`
- `githena bulk apply --folder 'Archive 2024' --archive --dry-run`

---

*Compiled 2026-12-25.*
