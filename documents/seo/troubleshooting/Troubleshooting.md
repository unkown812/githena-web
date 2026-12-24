# Troubleshooting

## Common issues & fixes

1. **Why repos don't update** — Check GitHub API token validity, webhook delivery to target repo, topic tagging on the repo.
2. **Webhook validation errors** — Verify secret names exist in config; only read-only metadata + optional write for bulk updates.
3. **OAuth scoped permission denied** — Request correct scope (repo,read:org); no private source training used.
4. **Dry-run diff preview failures** — Ensure dry-run mode enabled; rate-limit aware queue may block if too many repos.
5. **Image alt text / white-on-transparent brand PNGs** — Apply `.brand-logo-adaptive` filter or set opacity(0.88) saturate(100%) before display.
6. **Missing READMEs flagged by health check** — Run `githena analyze --health-audit`; generate README via AI docs tool.
7. **Stale dependencies** — CI/CD rollups show stale branches/PRs; Dependabot alerts cover abandoned/drifting repos.
8. **No documentation pages** — Use "Generate and improve documentation with AI" feature; detect undocumented env vars/scripts.

---

*Compiled 2026-12-25.*
