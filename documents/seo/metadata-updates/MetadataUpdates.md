# Metadata Updates

## layout.tsx (src/app/layout.tsx)
- `metadata: Metadata` object in <html> element:
  - metadataBase: new URL(SITE_CONFIG.url) → "https://githena.dev"
  - icons: icon/favicon.png, apple/... (both /favicon.png)
  - title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}` → "Githena — AI-Powered GitHub Command Center"
  - description: SITE_CONFIG.description
  - keywords: ["GitHub repository manager", "AI GitHub command center", "bulk GitHub repository operations", "Mermaid architecture diagram generator", "repository health monitoring", "Githena"] (added)
  - openGraph: title, description, url, siteName, type="website" (present)
  - twitter: card summary_large_image with title/description (present)

## Footer (src/app/Footer.tsx)
- Newsletter subscription form (footer-newsletter input id="footer-newsletter").
- Status badge: idle/error/success.
- Social links: github.com, linkedin.com, mailto email.
- Bottom row: © 2026 Githena Inc., contact email.

## robots.ts
- rules: userAgent: "*", allow: "/". sitemap: `${SITE_CONFIG.url}/sitemap.xml`.

## Next.js config
- next/font/google Urbanist swap weight 400-700, JetBrains Mono swap.
- TailwindCSS 4.3.3; @tailwindcss/turbopack 4.3.3.
- Vercel deploy via platform from creator of Next.js.

---

*Compiled 2026-12-25.*
