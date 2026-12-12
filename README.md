# Adiel Emilson — Portfólio (`adiels.me`)

Repositório do meu portfólio pessoal e vitrine de projetos em **Machine Learning**, **Otimização Combinatória** e **Sistemas C++/Python**, construído com **React 19** e **Vite 7**.

---

## 🛠️ Stack Tecnológica

- **Framework**: [React 19](https://react.dev/) + [Vite 7](https://vitejs.dev/)
- **Estilização**: CSS Modules + Design Tokens (`Dark Mineral` / `Light Industrial` em `src/styles/tokens.css`)
- **Tipografia**: `Space Grotesk` · `Plus Jakarta Sans` · `JetBrains Mono`
- **Testes**: [Vitest](https://vitest.dev/) + [jsdom](https://github.com/jsdom/jsdom)
- **Deploy**: GitHub Actions (`.github/workflows/deploy.yml`) -> GitHub Pages (`https://adiels.me/`)

---

## 🚀 Estrutura & Destaques

- **Projetos em Destaque (`src/data/portfolioData.js`)**:
  - **Fair Sequences — RTVP (MS-VNS)** *(Flagship)*: Metaheurística MS-VNS em C++17 com busca local VND (3 vizinhanças *shift*) e perturbações multinível.
  - **Music2Chart**: Pipeline de Deep Learning + Audio DSP (PyTorch) para transcrição de áudio em charts `.chart`/`.sng` com preview 3D.
  - **SEMEAR — Market Intelligence**: Plataforma de inteligência de mercado (LightGBM + Category Encoders + FastAPI) com dados da Receita Federal e IBGE para a Paraíba.
  - **Neuroevolution Snake**: Agentes autônomos evoluídos por algoritmos genéticos e redes neurais MLP.
  - **Structured Recommendation System**: Motor híbrido Python/C++17 via `pybind11` com interface TUI em Textual.
- **Pipeline Interativo**: Cada projeto exibe arquitetura em 3 estágios (`INPUT / INGESTION` → `CORE ENGINE` → `OUTPUT / RUNTIME`) e previews `.webm`.
- **Command Palette (`⌘K` / `Ctrl+K` / `/`)**: Terminal interativo com histórico, autocompletar por `Tab` e navegação rápida entre seções.

---

## 📦 Scripts Disponíveis

```bash
# Instalar dependências
npm ci

# Iniciar servidor de desenvolvimento (http://localhost:4173)
npm run dev

# Executar testes unitários e de contrato de dados
npm test

# Gerar build de produção (dist/)
npm run build

# Pré-visualizar o build localmente
npm run preview
```

---

## 🔄 Deploy Automático (CI/CD)

O deploy para o GitHub Pages é automatizado pelo workflow [deploy.yml](.github/workflows/deploy.yml):
- A cada `push` na branch `main`, o GitHub Actions executa `npm ci`, `npm test`, `npm run build` e publica a pasta `dist/` diretamente no GitHub Pages.
- Não é necessário versionar `dist/` ou `docs/`, nem manter uma branch `gh-pages`.

---

## 📂 Estrutura de Diretórios

```text
├── .agents/skills/        # Skills locais do projeto (ex.: portfolio-skills-taxonomy)
├── .github/workflows/     # Pipeline de CI/CD para o GitHub Pages
├── public/
│   ├── images/            # Fotos de perfil, labs e marca (brand/)
│   ├── videos/            # Vídeos demonstrativos (.webm) dos projetos
│   └── ...                # Favicons, CNAME, robots.txt, sitemap.xml, llms*.txt
├── src/
│   ├── components/
│   │   ├── layout/        # TopBar e Footer
│   │   ├── sections/      # Hero, Projects, Experience, Skills, Contact
│   │   ├── shell/         # CommandPalette, ShellOutput, ShellViews
│   │   └── ui/            # Ícones e componentes base
│   ├── data/              # portfolioData.js (fonte única de dados)
│   ├── hooks/             # Hooks de navegação, tema, atalhos e terminal
│   ├── styles/            # tokens.css (Dark Mineral / Light Industrial)
│   ├── terminal/          # Parser, autocomplete, comandos e testes Vitest
│   ├── App.jsx            # Layout principal
│   └── main.jsx           # Entrypoint React
├── AGENTS.md              # Instruções para agentes de IA
├── index.html             # Metadados SEO e JSON-LD
├── package.json           # Dependências e scripts
└── vite.config.js         # Configuração Vite + Vitest
```

---

## 👤 Autor

**Adiel Emilson**
- Website: [adiels.me](https://adiels.me/)
- GitHub: [@adiells](https://github.com/adiells)
- LinkedIn: [Adiel Emilson](https://linkedin.com/in/adielemilson)
- E-mail: [adielenilson@gmail.com](mailto:adielenilson@gmail.com)
