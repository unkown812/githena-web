# FAQs

## Extend FaqAccordion (src/components/FaqAccordion.tsx)

Current items: what-is-githena, rename-github, security-code, oauth-scopes.
Add full set:

1. **What is Githena?** — AI-powered GitHub command center / repository management engine for developers, maintainers, teams, agencies.
2. **Does organizing repos into Githena folders rename them on GitHub?** — No. Folders are non-destructive virtual workspaces; GitHub URLs remain untouched.
3. **Is my private source code used to train AI models?** — Never. Code context retrieved strictly in-memory for session analysis and never sent to training models.
4. **What GitHub permissions does Githena require?** — Read-only metadata + optional write only if you choose bulk metadata updates or open AI documentation PRs.
5. **How do bulk operations prevent accidental changes?** — Every bulk action runs through a dry-run preview first showing exact affected repos and field diffs before confirming.
6. **Can I start on Starter and upgrade/cancel anytime?** — Yes. Starter free forever up to 25 repositories; upgrade to Pro Command/Team at any time; cancel without lock-in.
7. **Merge conflicts / notifications / privacy** — Not covered yet; add when needed.
8. **Troubleshooting common issues** — Add after Q&A content exists.
9. **API usage & webhook listeners** — How to connect via scoped OAuth, validate webhooks, secret names.
10. **Single sign-on (OpenID Connect)** — Group-to-role mappings, IdP setup.
11. **Bulk safety details** — Dry-run diff preview, rate-limit aware queue per repo status.
12. **Documentation generation** — README/CONTRIBUTING/API overview grounded in repo files, detect undocumented env vars/scripts, one-click PR creation.

### Implementation
- Update `FaqAccordion` props: pass `items: [allFAQITEMS]`, manage `openId`, render all panels with accordion toggle.
- Add new buttons/links for missing categories.
- Ensure ARIA roles/attributes preserved.
