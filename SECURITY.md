# Security

## Scope

Githena runs on **Next.js 16.5.3** inside Vercel. It serves GitHub repository management UI, AI-powered analysis, bulk operations, Mermaid diagram generation, FAQ, pricing, contact, comparisons, blog, analytics, features, use cases, docs, tutorials, metadata governance, activity summaries, and more.

## Threat Model

| Asset | Risk | Mitigation |
|---|---|---|
| GitHub repositories (read-only public data) | Data exfiltration if private repos exposed | Only read public repos; never request credentials or tokens. Webhook listeners configured for Dependabot/CI/CD only. |
| Internal state (breadcrumbs, breadcrumb list, session) | Session hijacking | Server Components render stateless JSON-LD blocks; no client-side storage beyond localStorage for preview. InteractiveChrome handles focus. |
| Fonts (Urbanist, JetBrains Mono swap display) | Typos rendering | Swap display mode per subset; fallback fonts available. |
| Third-party libs (lucide-react, Tailwind CSS, Babel compiler plugin) | Supply-chain compromise | Pin versions (`^1.96.0`, `@tailwindcss/turbopack@4.3.3`, `babel-plugin-react-compiler@1.0.0`). Run `npm audit` regularly. |

## Security Practices

1. **Never commit secrets** — API keys, tokens, passwords, and environment variables must live in Vercel env vars or secret store, never in repo.
2. **Input validation** — All user inputs flow through React server components; no raw eval. Validate search term strings before passing to `/search`.
3. **Data handling** — Repository data is read-only from GitHub REST API. Do not store credentials. Respect rate limits (10 req/s per IP).
4. **AI assistant scope** — AI-generated content answers *only* from public repos, READMEs, and resumes. Never query external APIs or the internet during agent execution.
5. **Privacy** — Data stays in your own cloud. Users control access. No data sold or trained on.
6. **EU residency** — If you require EU data regions, configure Vercel EU edge locations and ensure AI model providers operate within EU where applicable.
7. **Open Graph & Twitter card** — Set via `buildMetadata()` and `twitter.card = summary_large_image`; ensures social discovery.
8. **Structured data** — JSON-LD WebPage, Organization, WebSite, BreadcrumbList, FAQPage, SoftwareApplication blocks injected per page via `renderJsonLdAll()`.

## Dependencies

- `lucide-react@^1.96.0`
- `next@16.5.3`
- `react@19.3.1`
- `react-dom@19.3.1`
- `@tailwindcss/turbopack@4.3.3`
- `babel-plugin-react-compiler@1.0.0`
- `@types/node@20`
- `@types/react@19`
- `@types/react-dom@19`

## CI/CD

- GitHub Actions workflow enforces: lint (`eslint`), typecheck, build (`next build`), test, deployment to Vercel.
- Dependabot alerts monitor repo health and CI pass rates.
- Health scorecards track CI rollups, Dependabot alerts, and commit recency.

## Contact

- Email: hello@githena.dev
- Support: support@githena.dev
- Twitter: @githena_dev
- LinkedIn: linkedin.com/company/githena
