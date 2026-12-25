# Competitor Research Sources

## URLs collected (2026-12-25)

### Direct competitors
- https://forkfolio.dev/ — Forkfolio (free $0, Pro $9/mo or $79/yr)
- https://serislab.com/ — SerisLab portfolio generator
- https://devfolio-sync (feature nav `/comparisons/devfolio-sync`)
- https://portify.ca/ — Portify
- https://ai-command-center (AI consultancy)
- https://githena.io/ — Githena homepage
- https://github.com/githena? (not found; brand not a GitHub org)
- https://github.com/rastislavcore/gitprofile — open-source GitProfile builder
- https://github.com/HemashreeVI/GitLoom — browser-only portfolio builder
- https://github.com/mtafoya-web/repo2site — Repo2Site client-side builder
- https://github.com/git-vitae/git-vitae.github.io — free open-source template
- https://ethena.ai/ — enterprise AI compliance agents (different vertical)

### Key pages visited / read
- `src/app/page.tsx` — Home page (hero, features rows 1–7, stats grid, testimonial carousel, FAQ accordion, CTA banner).
- `src/app/layout.tsx` — Root layout with ThemeProvider, Navbar, Footer, InteractiveChrome.
- `src/data/site.ts` — SITE_CONFIG (name=Githena, tagline, url=https://githena.dev, email, supportEmail, twitterHandle, githubUrl, linkedinUrl).
- `src/lib/seo.tsx` — SEO utilities: buildMetadata, buildWebSiteSchema, buildSoftwareApplicationSchema, buildWebPageSchema, renderJsonLdAll, breadcrumb helpers, canonicalUrl, featureAnchor, useCaseAnchor.
- `src/app/sitemap.ts` — Sitemap routes (44 static + feature + use-case + docs + comparison + blog + analytics).
- `src/app/robots.ts` — Robots rules (userAgent *, Googlebot/Bingbot allow all, AI bots allow all, sitemap).
- `src/components/*.tsx` — Navbar, Footer, WorkspacePreview, AnimatedCounter, TestimonialCarousel, Reveal, FaqAccordion, ContactForm, CapabilityIcon, NotFound, etc.

## Data sources for keyword research
- Package.json dependencies (lucide-react, next, react, react-dom, @tailwindcss/turbopack, babel-plugin-react-compiler, eslint configs).
- Next.js version 16.5.3, Next/font/google Urbanist/JetBrains_Mono.
- Site configuration keywords list in `layout.tsx`: GitHub repository manager, AI GitHub command center, bulk operations, Mermaid diagrams, repository health monitoring, Githena, GitHub portfolio sync, AI-powered developer tools, multi-repo management, AI applications.

## Observations
- Brand "Githena" is consistently indexed at githena.dev and linked to LinkedIn (linkedin.com/company/githena) and Twitter (@githena_dev).
- No public GitHub organization named Githena; brand appears as product name only.
- Robots.txt explicitly allows crawlers on `/`, search engines, AI bots; disallows `/api/`, `/_next/`, `/contact?email=`.
