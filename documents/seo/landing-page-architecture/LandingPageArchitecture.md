# Landing Page Architecture

## Homepage (/)
- **Structure**: Hero section (Reveal) → Segmented brand rule → Interactive Workspace Preview (WorkspacePreview) → Why Portfolio Architecture (Why page) → Row 1 (Sync & Folders), Row 2 (AI Codebase Intelligence), Row 3 (Bulk Ops & Metadata), Section 4 (Animated Stats Counter), Section 5 (Testimonial Carousel), Section 6 (FAQ Accordion), CTA Banner.
- **SEO**: OpenGraph title/description/url/siteName; Twitter card summary_large_image; JSON-LD SoftwareApplication; keywords array in metadata; robots.txt sitemap.xml.
- **Features**: Mermaid diagram preview (graph-paper tray), scroll-reveal animations, prefers-reduced-motion support, glassmorphism blur filters, dark/Light theme toggle via CSS variables, mobile drawer, search modal (`/`), keyboard shortcuts `/` and `Escape`.
- **Content gaps**: Deepen hero paragraph; add individual feature deep-dives or links to /features/{feature}; expand FAQ accordion beyond 4 items; create blog/tutorial articles.

## Features landing pages (/features/[feature])
- Proposed: `/features/sync`, `/features/health-monitoring`, `/features/mermaid-diagrams`, `/features/bulk-operations`, `/features/docs`, `/blog/introduction-to-githena`, etc.
- Each needs unique H1, meta description, detailed content on the specific capability, internal link anchor to related page, semantic keyword placement.

## Use Cases landing pages (/use-cases/[role])
- Proposed: `/use-cases/maintainers`, `/use-cases/teams`, `/use-cases/agencies`, `/use-cases/personal`.
- Grid of use cases by role with problem → solution → capabilitiesUsed list.

## Pricing landing page (/pricing)
- Already exists as static page with tier cards. Enhance with plan detail table, upgrade paths, cancellation policy.

## Contact landing page (/contact)
- Newsletter subscription form, early access walkthrough, technical support response within 1 business day, mailto email links.

## Footer (/footer)
- Fix company link: currently `/contact` → should be `/workflow` or `/status/gitHub Integration`. Update FOOTER_COLUMNS[Company] href.

## Sitemap (src/app/sitemap.ts)
- Maps PRIMARY_NAV entries under `${SITE_CONFIG.url}${item.href}`. ChangeFrequency weekly/monthly per item.

## Robots (src/app/robots.ts)
- allow: "/", userAgent: "*". sitemap: `${SITE_CONFIG.url}/sitemap.xml`.

## Next.js config
- next/font/google Urbanist swap weight 400-700, JetBrains Mono swap. TailwindCSS 4.3.3. Turbopack @tailwindcss/turbopack 4.3.3. React 19, TypeScript ^5, babel-plugin-react-compiler 1.0.0, eslint-config-next 16.5.3.
