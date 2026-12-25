# Githena — Promotional & Marketing Asset Collection

## 1. Project Overview

**Githena** is an AI-powered GitHub Command Center & Repository Management Engine built for developers, open-source maintainers, and engineering teams managing multiple repositories. It unifies live GitHub OAuth synchronization, 0–100 repository health audits, bulk repository operations, smart folders, and 7 server-side Google Gemini AI routes (Codebase Chat, README Studio, Mermaid Architecture Diagrams, Community Files, Repo Explainer, Activity Summarizer) into a single workspace.

- **Live Website:** https://githena.netlify.app/
- **GitHub Repository:** https://github.com/unkown812/githena

---

## 2. Visual Direction

The asset suite preserves Githena's existing editorial design system (`DESIGN.md` & live site):
- **Color Palette:** Deep Indigo / Obsidian (`#0e0c1f`, `#1b1938`), Soft Violet Accent (`#c9b4fa`), Deep Teal Subtle Glow (`#155555`), Crisp White (`#ffffff`), and Muted Lavender-Grey (`#bcbac9`).
- **Typography:** Inter variable sans-serif with tight display tracking (`-0.03em`) and clean hierarchy.
- **Composition:** Editorial split layouts, subtle radial atmospheric gradients, realistic browser and smartphone frames, and authentic live-captured product screenshots.

---

## 3. Complete Asset Inventory

### A. Authentic Product Screenshots (`marketing-assets/screenshots/`)
| File | Viewport | Scale | Description |
|---|---|---|---|
| `screenshots/desktop/homepage-hero.png` | 1440 × 900 | 2× | Live homepage hero section |
| `screenshots/desktop/homepage-full.png` | 1440 × full | 2× | Full-page scroll capture of live site |
| `screenshots/desktop/landing-login.png` | 1440 × 900 | 2× | Initial landing view |
| `screenshots/desktop/app-dashboard.png` | 1440 × 900 | 2× | Architecture / Launch App view |
| `screenshots/mobile/homepage-mobile.png` | 390 × 844 | 2× | Mobile responsive homepage |
| `screenshots/mobile/landing-login-mobile.png` | 390 × 844 | 2× | Mobile responsive initial view |
| `screenshots/features/feature-ai-engine.png` | 1440 × 900 | 2× | Gemini AI Engine section |
| `screenshots/features/feature-health-score.png` | 1440 × 900 | 2× | 0–100 Health Score section |
| `screenshots/features/feature-architecture.png` | 1440 × 900 | 2× | System Architecture section |

### B. Promotional Banners (`marketing-assets/banners/`)
| File | Dimensions | Purpose |
|---|---|---|
| `banners/launch/product-launch-banner.png` | 1920 × 1080 | Main Product Launch Banner |
| `banners/launch/cta-banner.png` | 1600 × 900 | Call-to-Action Banner |
| `banners/overview/product-overview-banner.png` | 1600 × 900 | Product Overview Banner |
| `banners/overview/problem-solution-banner.png` | 1600 × 900 | Problem–Solution Banner |
| `banners/features/feature-showcase-banner.png` | 1600 × 900 | Gemini AI Feature Showcase Banner |

### C. Platform-Specific Social Assets (`marketing-assets/social/` & `exports/`)
| Platform / Format | File | Dimensions |
|---|---|---|
| LinkedIn Post (Landscape) | `social/linkedin/linkedin-launch-post.png` | 1200 × 627 |
| LinkedIn Cover Banner | `social/linkedin/linkedin-cover-banner.png` | 1584 × 396 |
| Instagram Post (Square) | `social/instagram/instagram-post-square.png` | 1080 × 1080 |
| Instagram Portrait | `social/instagram/instagram-portrait.png` | 1080 × 1350 |
| Instagram Story (Vertical) | `social/instagram/instagram-story.png` | 1080 × 1920 |
| X (Twitter) Post | `social/x/x-launch-post.png` | 1600 × 900 |
| Facebook Post | `social/facebook/facebook-launch-post.png` | 1200 × 630 |
| GitHub README Banner | `exports/github-readme-banner.png` | 1280 × 640 |
| Product Hunt Gallery | `exports/product-hunt-gallery.png` | 1270 × 760 |
| Website Hero Banner | `exports/website-hero-banner.png` | 1920 × 1080 |

### D. Feature Cards (`marketing-assets/feature-cards/`)
| File | Dimensions | Feature |
|---|---|---|
| `feature-cards/feature-ai-codebase-chat.png` | 1200 × 800 | AI Codebase Chat & README Studio |
| `feature-cards/feature-health-score-audit.png` | 1200 × 800 | 0–100 Repository Health Scoring |
| `feature-cards/feature-bulk-operations.png` | 1200 × 800 | Multi-Repo Batch Operations |
| `feature-cards/feature-architecture-diagrams.png` | 1200 × 800 | Mermaid Diagrams & System Blueprints |

### E. Device Mockups (`marketing-assets/mockups/`)
| File | Dimensions | Frame |
|---|---|---|
| `mockups/desktop/desktop-browser-mockup.png` | 1600 × 1000 | macOS-style browser window |
| `mockups/mobile/mobile-smartphone-mockup.png` | 1080 × 1350 | Smartphone frame with editorial copy |

---

## 4. Verified Live URLs & CTA Destinations

- **Primary Website & Live Demo:** `https://githena.netlify.app/`
- **GitHub Repository:** `https://github.com/unkown812/githena`
- **CTAs Used:** `Launch App`, `Explore Workspace`, `Discover AI Engine`, `Get Started`, `Try It Live`, `View Live Demo`, `Visit Website`, `Explore Project`, `Manage My Github`.

---

## 5. Security & Quality Assurance Summary

- **Zero Secrets Exposed:** No `.env` values, API keys, OAuth client secrets, or internal endpoints appear in any generated asset or screenshot.
- **No Localhost URLs:** All assets reference the canonical production domain `githena.netlify.app`.
- **Visual QA:** Spot-checked rendered banners, LinkedIn cover, and mobile mockup for typography hierarchy, safe-area margins, contrast, and zero clipping/overlap.

---

## 6. Known Limitations / Skipped Assets

- **Authenticated GitHub Dashboard:** Live OAuth-authenticated repository views were not captured because no user GitHub credentials were used; the public `public/image.png` dashboard preview and live public site sections were used instead.
- **QR Codes:** `marketing-assets/qr-codes/` was left empty because `qrcode` Python package was not pre-installed in the environment.
