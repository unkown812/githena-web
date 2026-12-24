# AI Retrieval (LLM/AI Search Accessibility)

## Inspect crawler accessibility

### CDP / browser tools
- Chrome DevTools Protocol (ChromeDevTools/chrome-devtools-mcp GitHub repo).
- Chrome DevTools frontend (`chromedevtools.github.io/devtools-frontend`).
- MCP observability tooling (`chrome-devtools-mcp` npm package).

### Recommended configs
- `llms.txt`: Project identity, product description, main URL, docs, core features, relevant resources.
- `llms-full.txt`: Comprehensive machine-readable overview where useful.

### Evaluation checklist
- Is the website crawlable by Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot?
- Are FAQs and answers directly answerable from page content or linked pages?
- Is structured data (JSON-LD) present for SoftwareApplication?
- Is content accessible to screen readers (ARIA labels, keyboard navigation)?
- Does robots.txt allow "/" and submit sitemap.xml?

---

*Compiled 2026-12-25.*
