# Tutorials

## Step-by-step guides (target "How can I accomplish X?")

1. **Connect GitHub via OAuth** — `githena auth connect --scope repo,read:org`; choose personal accounts or org collections.
2. **Organize into Smart Folders** — `githena folder create 'Client Work' --match 'topic:client-*'`; auto-group by topic/language/prefix; pinned workspaces for active sprint focus.
3. **Analyze Health & Architecture** — Run `githena analyze --diagram mermaid --health-audit`; generates 14 Mermaid graphs • flags missing READMEs.
4. **Execute Bulk Operations Safely** — `githena bulk apply --folder 'Archive 2024' --archive --dry-run`; dry-run preview before executing batch mutations.
5. **Use Cases**: Pick role → see problem/solution/capabilitiesUsed grid.

### How to use the quick search modal (`/`)
- Press `/` in browser or keyboard shortcut on Navbar → opens modal with search input, results list, and close button.
- Escape key closes modals.

### How to find features
- Navigate from Features page or hover nav links → /features#sync, #health, #diagrams, #bulk, #bulk, etc.

---

*Compiled 2026-12-25.*
