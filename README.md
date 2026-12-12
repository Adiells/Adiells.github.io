# Adiells.github.io

Personal portfolio web application hosted at [adiels.me](https://adiels.me/). Built as a data-driven single-page application with React, Vite, CSS Modules, an interactive command palette, and automated GitHub Pages deployment.

## Tech Stack

- **Framework:** React 19 + Vite 7
- **Styling:** CSS Modules + CSS Custom Properties (`Dark Mineral` and `Light Industrial` themes)
- **Testing:** Vitest + jsdom
- **CI/CD:** GitHub Actions + GitHub Pages

## Architecture

- **Data-Driven Rendering:** All domain content is decoupled from UI components and centralized in `src/data/portfolioData.js`.
- **Theme System:** Design tokens defined in `src/styles/tokens.css` with persistent theme switching via `useTheme`.
- **Interactive Command Palette (`Cmd+K` / `Ctrl+K` / `/`):** Built-in shell (`src/terminal/`) supporting command parsing, Levenshtein typo suggestions, tab autocompletion, and section navigation.
- **Media Optimization:** Lazy-loaded WebP images and intersection-observed WebM video previews.

## Getting Started

### Prerequisites

- Node.js 22+
- npm

### Installation & Development

```bash
npm ci
npm run dev
```

The development server runs at `http://localhost:4173`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm test` | Run Vitest unit and data-contract tests |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
├── .agents/skills/        # Project-local agent skills
├── .github/workflows/     # GitHub Actions CI/CD workflows
├── public/
│   ├── images/            # Profile, lab, and brand assets
│   ├── videos/            # Project demo videos (.webm)
│   └── ...                # Favicons, CNAME, robots.txt, sitemap.xml, llms*.txt
├── scripts/               # Asset generation utilities
├── src/
│   ├── components/        # Layout, section views, command palette, and UI primitives
│   ├── data/              # Centralized portfolio data schema
│   ├── hooks/             # Custom React hooks (navigation, theme, hotkeys, terminal)
│   ├── styles/            # Global design tokens
│   ├── terminal/          # Command parser, autocomplete, handlers, and Vitest suite
│   ├── App.jsx            # Root application component
│   └── main.jsx           # React entrypoint
├── AGENTS.md              # Repository guidelines for AI coding agents
├── index.html             # HTML entry template, SEO metadata, and JSON-LD
├── package.json           # Dependencies and scripts
└── vite.config.js         # Vite and Vitest configuration
```

## Deployment

Deployments are automated via `.github/workflows/deploy.yml`:

1. Every push to `main` triggers the `build` job (`npm ci`, `npm test`, `npm run build`).
2. The `dist/` artifact is uploaded and published to GitHub Pages via `actions/deploy-pages`.

## License

MIT
