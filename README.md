# Portfolio — Ardhian Calwa Nugraha

Personal portfolio website (v2) for **Ardhian Calwa Nugraha**, a Backend and Full-Stack Developer based in Bandung, Indonesia. The site presents technical background, core toolkit, selected software engineering case studies, work experience, live GitHub activity, and contact links.

**Live Website:** [https://ardhiancalwa.vercel.app](https://ardhiancalwa.vercel.app)

## Preview

<figure>
  <img src="docs/portfolio-preview.gif" alt="Walkthrough recording of Ardhian Calwa Nugraha's portfolio showing the hero pixel transition, dark and light themes, about, skills, projects, case study, experience, GitHub activity, and contact sections" />
  <figcaption>Full walkthrough of the portfolio across home sections, dark/light themes, project case studies, and experience views.</figcaption>
</figure>

## Features

- **Single-page overview (`/`):** Covers Hero (with an interactive `PixelTransition` portrait/avatar toggle), About, Skills, Selected Projects, Experience, GitHub Activity, and Contact (copy-to-clipboard with `aria-live` feedback and `mailto:` fallback).
- **Project case studies (`/projects` and `/projects/[slug]`):** Displays enabled projects and renders 8 Markdown case studies with previous/next pagination.
- **Experience & Articles routes (`/experience`, `/articles`):** Full experience history with highlights and tech stacks, plus a `noindex` placeholder index for articles.
- **Theme switcher & reduced-motion support:** Light/dark toggle persisted in `localStorage` with `prefers-color-scheme` fallback and View Transitions API support when `prefers-reduced-motion` is not enabled.
- **Interactive background canvas:** Renders an HTML5 canvas dot grid (`DotGrid`) on viewports `>= 900px`.
- **Client-side GitHub activity:** Fetches the public contribution graph (`github-contributions-api.jogruber.de`) and recent public events (`api.github.com`) in the browser.

## Tech Stack

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Framework | Astro 5 (`astro`) | Static site generation (`output: "static"`) and Markdown Content Collections |
| Interactive Islands | React 19 (`@astrojs/react`), GSAP (`gsap`) | Client-side interactive components (`DotGridBackground`, `PixelTransition`) |
| Styling & Fonts | Tailwind CSS v4 (`@tailwindcss/vite`), Inter & JetBrains Mono Variable | Monochrome zero-radius design system and self-hosted variable typography |
| Tooling | TypeScript, ESLint 8, Prettier 3, `pnpm@10.33.2` | Type checking (`astro check`), linting, formatting, and package management |

## Project Structure

```text
.
├── astro.config.mjs            # Astro static output + React and Tailwind integrations
├── components.json             # shadcn / @react-bits component registry configuration
├── package.json                # Scripts, dependencies, and pnpm packageManager field
├── pnpm-lock.yaml              # Canonical pnpm lockfile
├── docs/
│   └── portfolio-preview.gif   # Recorded walkthrough GIF displayed in this README
├── public/
│   ├── brand/                  # Brand marks and lockups
│   ├── icons/project-status/   # Status badge SVG icons
│   ├── images/projects/        # Hero portraits and local project screenshots
│   └── site.webmanifest        # Web app manifest and icons
└── src/
    ├── content.config.ts       # Astro content collection schemas (projects, blog)
    ├── content/projects/       # Markdown case studies for /projects/[slug]
    ├── data/                   # JSON content sources, typed wrappers, nav, and socials
    ├── layouts/                # BaseLayout and ProjectLayout
    ├── components/
    │   ├── layout/             # Header, Footer, PixelBackground, DotGridBackground
    │   ├── sections/           # Home page sections (Hero, About, Skills, Projects, etc.)
    │   └── ui/                 # Reusable UI primitives (Container, SectionTitle, PixelTransition)
    ├── pages/
    │   ├── index.astro         # Home page
    │   ├── projects/           # Project index and [slug] case study pages
    │   ├── experience/         # Full experience page
    │   ├── articles/           # Placeholder articles index (noindex)
    │   └── 404.astro           # Custom 404 page
    ├── styles/global.css       # Design tokens, base styles, and component CSS
    └── types/index.ts          # Shared TypeScript interfaces
```

## Getting Started

### Prerequisites

- **Node.js:** v20+ recommended
- **pnpm:** `10.33.2` (declared in `package.json`; enable via `corepack enable`)

### Installation and Local Development

```bash
pnpm install
pnpm dev
```

`pnpm dev` starts the local Astro development server (default `http://localhost:4321`).

### Build, Preview, and Quality Checks

```bash
pnpm build
pnpm preview
pnpm lint
pnpm format:check
pnpm exec astro check
```

Notes verified against the current repository:

- `pnpm build` outputs the static site to `dist/`.
- `pnpm preview` serves the built `dist/` output locally.
- No automated test suite or CI workflow is configured; `pnpm lint`, `pnpm format:check`, and `pnpm exec astro check` may report pre-existing diagnostics in `src/`.

## Content Management

All portfolio content is managed through version-controlled JSON, TypeScript, and Markdown files:

- **Profile, skills, experience, articles, and project cards:** Stored in `src/data/profile.json`, `src/data/skills.json`, `src/data/experience.json`, `src/data/articles.json`, and `src/data/projects.json` (imported via matching `.ts` files in `src/data/`).
- **Navigation and rail links:** Configured in `src/data/navigation.ts` and `src/data/socials.ts`.
- **Project case studies (`/projects/[slug]`):** Stored as Markdown files in `src/content/projects/*.md` (validated by `src/content.config.ts`) and ordered by `src/data/projects.json`. Keep `slug` and `featured` aligned between `src/data/projects.json` and the corresponding Markdown frontmatter.
- **Images and static assets:** Stored in `public/images/` and `public/images/projects/`.

## Technical Decisions

- **Static site generation (`output: "static"`):** All pages prerender to static HTML and assets at build time with no backend server or database required at runtime.
- **JSON metadata paired with Markdown case studies:** Summary metadata and display order live in `src/data/projects.json`, while long-form case studies use Astro Content Collections in `src/content/projects/*.md`.
- **Client-side GitHub activity fetching:** `src/components/sections/GitHubActivitySection.astro` queries public GitHub endpoints from the browser rather than bundling a GitHub token, and hides the activity list if requests fail.
- **Monochrome zero-radius design system:** `src/styles/global.css` enforces `border-radius: 0 !important` globally and defines light/dark color tokens using CSS custom properties and self-hosted variable fonts.

## Deployment

The site is deployed as a static Astro site on Vercel at `https://ardhiancalwa.vercel.app` from the `main` branch:

1. Build command: `pnpm build`
2. Output directory: `dist`
3. No runtime environment variables are required.

## Credits and License

- Interactive background and transition patterns reference the `@react-bits` registry configured in `components.json` (`https://reactbits.dev/r/{name}.json`).
- No `LICENSE` file is currently included in this repository. All rights remain with the repository owner unless a license is explicitly added.
