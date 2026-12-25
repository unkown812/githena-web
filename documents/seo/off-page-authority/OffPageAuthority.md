# Off-Page Authority — Githena

## Signals of authority

- **Robots.txt**: `index: true, follow: true`, googleBot allow, Bingbot allow, AI bots (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) allow all paths.
- **Sitemap.xml** at `${SITE_CONFIG.url}/sitemap.xml` → index true, follow true, sitemap field in robots.
- **Open Graph / Twitter card**: title/description/url/siteName/type/locale/publisher/images → signals structured data and social presence.
- **JSON-LD**: Organization, WebSite, WebPage, BreadcrumbList, FAQPage, SoftwareApplication, Person, ContactPoint, Publisher blocks per page via `renderJsonLdAll`.
- **Twitter handle**: @githena_dev creator on twitter card.
- **LinkedIn**: linkedin.com/company/githena listed as sameAs contact point.
- **Email**: hello@githena.dev, support@githena.dev.
- **Brand mentions**: "AI-powered GitHub command center", "GitHub portfolio sync", "multi-repo management engine" in metadata keywords.

## Weaknesses / gaps

- No explicit "About Us" or company history page beyond footer links.
- No press/blog post about founding (founded 2023 by Lasse Feldt-Rasmussen).
- No security/compliance page; only general FAQ.
- No EU-specific landing page for GDPR/EU data residency claims (mentioned in robots but not implemented).
