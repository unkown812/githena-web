# Internal Linking

## Current state (src/app/layout.tsx + src/app/workflow/page.tsx + sitemap)

- **Navbar** (`src/components/Navbar.tsx`): Primary nav links map to `/`, `/features`, `/workflow`, `/use-cases`, `/pricing`, `/faq`, `/contact`. Active link logic: item.href === "/" ? pathname==="/" : pathname.startsWith(item.href).
- **Footer** (`src/app/footer.tsx` — not yet read; contains column links). FOOTER_COLUMNS[Company] currently points to `/contact` but should point to `/workflow` or `/status/gitHub Integration`.
- **Sitemap** (`src/app/sitemap.ts`): Maps `PRIMARY_NAV.map(...)` entries as URLs `${SITE_CONFIG.url}${item.href}`. ChangeFrequency weekly/monthly per item.
- **Robots** (`src/app/robots.ts`): allow: "/", userAgent: "*". sitemap: `${SITE_CONFIG.url}/sitemap.xml`.
- **Meta**: OpenGraph in layout.tsx (title, description, url, siteName, type=website). JSON-LD injected via `<script dangerouslySetInnerHTML>__html: JSON.stringify(jsonLd)`. Twitter card summary_large_image. Keywords array in metadata. Title/description/url/siteName in openGraph.

### Fixes needed
1. Update footer Company link href from `/contact` → `/workflow` or `/status/gitHub Integration`.
2. Add missing FAQ items beyond 4 (security-code, oauth-scopes, bulk-safety, notifications, privacy, merge-conflicts, billing/cancel, troubleshooting).
3. Expand blog/tutorial articles for informational queries.
4. Create comparison pages under /comparisons/.
5. Add individual feature landing page links under /features/{feature}.

---

*Compiled 2026-12-25.*
