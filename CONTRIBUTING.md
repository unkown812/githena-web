# Contributing to Githena

Welcome to the Githena development team! We aim to make contributing easy and rewarding. Please read this guide before starting.

## Getting Started

1. Fork the `githena-web` repository.
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/githena-web.git
   cd githena-web
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev   # or `yarn dev`, `pnpm dev`, `bun dev`
   ```
5. Visit `http://localhost:3000` (or your Vercel URL) and explore.

## Development Workflow

- **Branch strategy**: Feature branches named `feat/<short-description>`, fix branches named `fix/<issue>`, refactor branches named `refactor/<description>`.
- **Pull Request (PR)**: Open a PR against `main` with a clear title and description. Include tests, linting results, and a changelog.
- **Review process**: At least one approved reviewer must approve before merge. Use pull request comments for questions.
- **Testing**: Run `npm test` locally. Ensure all tests pass before merging.
- **Linting**: Run `npm run lint` (eslint). Fix errors reported.
- **Type checking**: Run `npm run typecheck` (tsc). Resolve type errors.
- **Build**: `npm run build` generates production assets. Verify output in `public/`.
- **Deploy**: Push changes to Vercel. The `netlify.toml` config auto-publishes to `https://githena.dev`.

## Pull Request Checklist

- [ ] Tests added and passing
- [ ] ESLint/Prettier formatting clean
- [ ] TypeScript types resolved
- [ ] Build succeeds (`npm run build`)
- [ ] No breaking changes introduced
- [ ] Documentation updated (SEO metadata, breadcrumbs)
- [ ] Structured data (JSON-LD) verified
- [ ] Internal links updated
- [ ] Sitemap entry added

## Code Style

- Follow the project conventions in `src/app/layout.tsx`, `src/app/page.tsx`, `src/data/site.ts`.
- Use Tailwind CSS utility-first classes.
- Prefer functional components; avoid direct DOM manipulation.
- Add comments explaining non-obvious logic.

## Reporting Issues

Use the issue tracker. Label issues with `bug`, `feature`, `docs`, or `security`. Link related PRs.

## Contributing to External Tools

When building third-party integrations (e.g., Lucide icons), pin exact versions and verify compatibility.

---

*See [CONTRIBUTING.md](CONTRIBUTING.md) for full details.*
