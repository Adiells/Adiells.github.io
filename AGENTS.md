# AGENTS.md

Instructions for AI coding agents working in `Adiells.github.io` (`https://adiels.me/`).

## Project Overview

Personal technical portfolio and R&D showcase built with **React 19**, **Vite 7**, and **CSS Modules** (`Dark Mineral` / `Light Industrial` tokens in `src/styles/tokens.css`), tested with **Vitest** and **jsdom**.

## Commands

```bash
npm ci          # Install dependencies
npm run dev     # Start local dev server (http://localhost:4173)
npm test        # Run Vitest unit & data-contract tests
npm run build   # Build production bundle into dist/
npm run preview # Preview production build locally
```

## Architecture & Key Files

- `src/data/portfolioData.js`: Single source of truth for `profile`, `socials`, `system`, `skills`, `experiences`, `projects`, `sections`, and `quickCommands`.
- `src/components/sections/Projects.jsx` & `Projects.module.css`: Renders one `flagship: true` hero project at the top and a 2-column grid for remaining projects. Every project must define a 3-stage pipeline (`INPUT / INGESTION`, `CORE ENGINE`, `OUTPUT / RUNTIME`).
- `src/terminal/`: Interactive command palette (`⌘K` / `/`) parser, autocomplete, commands, and `src/terminal/__tests__/terminal.test.js`.
- `public/`: Static media (`*.webm`, `*.webp`), `CNAME`, `llms.txt`, and `llms-full.txt`.
- `index.html`: SEO metadata and JSON-LD structured data (`Person`, `WebSite`, `ProfilePage`).

## Project Skills (`.agents/skills/`)

Before editing matching areas, check `.agents/skills/` and read the relevant `SKILL.md`:

- **`.agents/skills/portfolio-skills-taxonomy/SKILL.md`**: Mandatory guidelines before modifying `skills` / `Capabilities` — keep skills broad, foundational, and in standard industry English; keep specific models and application domains inside `projects`.

## Editing & Deployment Rules

1. **Keep artifacts in sync**: Whenever `profile.focusAreas`, `skills`, or `projects` change in `src/data/portfolioData.js`, update `index.html`, `public/llms.txt`, `public/llms-full.txt`, and `src/terminal/__tests__/terminal.test.js` to match.
2. **Media assets**: Place project previews in `public/` (`.webm` VP9 for videos, `.webp` for images). Avoid duplicating `link` and `repo` when a project only has a GitHub repository (`link: null`).
3. **CI/CD**: GitHub Pages deployment runs automatically via `.github/workflows/deploy.yml` on push to `main` (`npm ci` -> `npm test` -> `npm run build` -> `actions/deploy-pages`). Never commit `dist/` or `docs/`.
4. **Verification**: Always run `npm test && npm run build` and ensure all tests pass before finishing.
