<div align="center">

![Githena Banner](marketing-assets/exports/github-readme-banner.png)

# Githena

**AI-Powered GitHub Command Center & Repository Management Engine**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-githena.netlify.app-c9b4fa?style=for-the-badge&logo=netlify&logoColor=white)](https://githena.netlify.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16.5.3-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.3.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

[Live Website](https://githena.netlify.app/) · [Report Bug](https://github.com/unkown812/githena/issues) · [Request Feature](https://github.com/unkown812/githena/issues) · [Contributing](CONTRIBUTING.md)

</div>

---

## Overview

**Githena** is an AI-powered GitHub Command Center & Repository Management Engine built for developers, open-source maintainers, and engineering teams managing multiple repositories. It unifies live GitHub OAuth synchronization, 0–100 repository health audits, bulk repository operations, smart folders, and 7 server-side Google Gemini AI routes into a single workspace.

<p align="center">
  <img src="marketing-assets/banners/overview/product-overview-banner.png" alt="Githena Product Overview" width="100%" />
</p>

### Why Githena?

Managing dozens of repositories across personal and organization accounts means constant context-switching, inconsistent documentation, and missed maintenance signals. Githena brings observability, AI-assisted documentation, and batch operations together.

<p align="center">
  <img src="marketing-assets/banners/overview/problem-solution-banner.png" alt="Problem and Solution" width="100%" />
</p>

---

## Key Features

<p align="center">
  <img src="marketing-assets/banners/features/feature-showcase-banner.png" alt="Githena Gemini AI Feature Showcase" width="100%" />
</p>

<table>
  <tr>
    <td width="50%">
      <img src="marketing-assets/feature-cards/feature-ai-codebase-chat.png" alt="AI Codebase Chat & README Studio" />
      <h4 align="center">AI Codebase Chat & README Studio</h4>
      <p>Chat directly with your codebase, generate tailored READMEs, and draft community health files using server-side Google Gemini AI routes.</p>
    </td>
    <td width="50%">
      <img src="marketing-assets/feature-cards/feature-health-score-audit.png" alt="0–100 Repository Health Scoring" />
      <h4 align="center">0–100 Repository Health Scoring</h4>
      <p>Automated 0–100 health audits evaluating documentation, licensing, activity, and repository hygiene at a glance.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="marketing-assets/feature-cards/feature-bulk-operations.png" alt="Multi-Repo Batch Operations" />
      <h4 align="center">Multi-Repo Batch Operations</h4>
      <p>Organize repositories with smart folders and execute bulk actions across multiple repositories simultaneously.</p>
    </td>
    <td width="50%">
      <img src="marketing-assets/feature-cards/feature-architecture-diagrams.png" alt="Mermaid Diagrams & System Blueprints" />
      <h4 align="center">Mermaid Diagrams & System Blueprints</h4>
      <p>Automatically generate Mermaid architecture diagrams, repository explainers, and activity summaries.</p>
    </td>
  </tr>
</table>

---

## Visual Showcase

### Desktop & Mobile Experience

<table>
  <tr>
    <td width="62%">
      <img src="marketing-assets/mockups/desktop/desktop-browser-mockup.png" alt="Githena Desktop Browser Mockup" />
    </td>
    <td width="38%">
      <img src="marketing-assets/mockups/mobile/mobile-smartphone-mockup.png" alt="Githena Mobile Smartphone Mockup" />
    </td>
  </tr>
</table>

<details>
<summary><strong>View More Product Screenshots</strong></summary>
<br />

| View | Preview |
|---|---|
| **Homepage Hero** | ![Homepage Hero](marketing-assets/screenshots/desktop/homepage-hero.png) |
| **App Dashboard** | ![App Dashboard](marketing-assets/screenshots/desktop/app-dashboard.png) |
| **Gemini AI Engine** | ![Gemini AI Engine](marketing-assets/screenshots/features/feature-ai-engine.png) |
| **Health Score Audit** | ![Health Score](marketing-assets/screenshots/features/feature-health-score.png) |
| **System Architecture** | ![System Architecture](marketing-assets/screenshots/features/feature-architecture.png) |

</details>

---

## Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [Next.js 16.5.3](https://nextjs.org/) (App Router, Cache Components, Partial Prefetching) |
| **UI Library** | [React 19.3.1](https://react.dev/) with React Compiler (`babel-plugin-react-compiler`) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS 4.3.3](https://tailwindcss.com/) with `@tailwindcss/turbopack` |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **AI Engine** | Google Gemini AI (7 server-side routes) |
| **Linting** | ESLint 10 (`eslint-config-next`) |

---

## Project Structure

```text
githena-web/
├── marketing-assets/     # Banners, feature cards, mockups, and screenshots
├── public/               # Static assets and favicons
├── src/
│   ├── app/              # Next.js App Router pages, layouts, and routes
│   ├── components/       # Reusable UI components
│   ├── data/             # Static/structured data modules
│   └── lib/              # Utilities, helpers, and shared logic
├── CODE_OF_CONDUCT.md    # Community standards
├── CONTRIBUTING.md       # Contribution guidelines
├── LICENSE               # MIT License
├── netlify.toml          # Deployment configuration
├── next.config.ts        # Next.js configuration (Turbopack, React Compiler)
├── package.json          # Dependencies and scripts
└── SECURITY.md           # Security policy and vulnerability reporting
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** (or `yarn`, `pnpm`, `bun`)

### Installation

```bash
# Clone the repository
git clone https://github.com/unkown812/githena.git
cd githena

# Install dependencies
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint across the project |

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before submitting a pull request.

## Security

If you discover a security vulnerability, please review [SECURITY.md](SECURITY.md) for responsible disclosure instructions.

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <a href="https://githena.netlify.app/">
    <img src="marketing-assets/banners/launch/cta-banner.png" alt="Launch Githena" width="100%" />
  </a>
</p>
