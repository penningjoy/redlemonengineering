# Red Lemon Engineering

Interactive lessons in software engineering and computer science, built as a visually rich React/Vite site under the `Red Lemon Engineering` brand - Joydeep Banerjee's personal digital brand.

The site is designed as a deep-dive learning experience rather than a traditional blog. It combines long-form explanations with interactive diagrams, simulations, and DevTools-inspired teaching components to explain how the web works beneath the framework layer.

## What This Repo Contains

The app currently ships a single course collection:

- `WebMastery`
- hierarchical chapter URLs such as `#/webmastery/prelude`
- a left-hand course navigation with collapsible chapter grouping
- interactive chapters covering networking, APIs, rendering, V8, WebAssembly, browser APIs, resiliency, realtime systems, security, memory, checklists, and glossary material

## Stack

- `React 19`
- `Vite`
- `Tailwind CSS`
- `lucide-react`
- `ESLint`

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## CI/CD and Reviews

This repository includes an agentic DevOps pipeline with review gates and automated deployments.

- CI workflow: `.github/workflows/ci.yml`
  - Runs on `pull_request` and `push` to `main`
  - Executes `npm ci`, `npm run lint`, and `npm run build` in `site/`
- Dependency review workflow: `.github/workflows/dependency-review.yml`
  - Scans PR dependency changes using GitHub's dependency review action
- PR governance:
  - `CODEOWNERS` requires code-owner review for app and workflow changes
  - `pull_request_template.md` enforces testing, risk, rollback, and deploy notes

## Vercel Deployment

Deployments are handled through GitHub Actions using the Vercel CLI:

- Preview deploys on PRs: `.github/workflows/vercel-preview.yml`
- Production deploys on `main`: `.github/workflows/vercel-production.yml`

Configure these repository secrets in GitHub before deployment workflows can run:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

You can obtain org/project IDs by linking locally once:

```bash
npx vercel link
cat .vercel/project.json
```

## Project Structure

```text
site/
├── public/
│   └── favicon.svg
├── src/
│   ├── articles/
│   │   └── web-mastery/
│   │       └── index.jsx
│   ├── components/
│   │   └── RedLemonLogo.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Key Files

- [`src/articles/web-mastery/index.jsx`](./src/articles/web-mastery/index.jsx)
  The main application shell, chapter routing, left navigation, footer, and all current Web Mastery chapter content/components.

- [`src/components/RedLemonLogo.jsx`](./src/components/RedLemonLogo.jsx)
  The Red Lemon Engineering logo mark and wordmark components.

- [`src/index.css`](./src/index.css)
  Tailwind entrypoint plus shared utilities such as scrollbar behavior and global page styling.

- [`index.html`](./index.html)
  Base document metadata, title, description, and app mount point.

## Current UX Conventions

- Desktop layout keeps the course navigation visible on the left and the lesson content scrollable on the right.
- Scrollbars are styled to stay visually quiet and only become apparent on hover in the main scroll regions.
- Code blocks and wide teaching widgets handle their own horizontal overflow instead of forcing the entire page to scroll sideways.
- The site uses hierarchical hash routing so chapters remain shareable without requiring a server-side router.

## Content Model

The current content is organized as one course collection with multiple chapters. Each chapter is rendered from the chapter registry in `src/articles/web-mastery/index.jsx`.

To add a new chapter today:

1. Add a new chapter entry to the `chapters` array.
2. Add or extract the corresponding chapter component.
3. Update `renderChapter()` so the route resolves to the new component.

If the content grows significantly, the next refactor should split the large course file into:

- a chapter registry
- shared course UI primitives
- one component file per chapter or topic group

## Design Direction

The visual language is intentionally technical and editorial:

- DevTools-inspired panels
- bold color-coded systems diagrams
- interactive teaching components instead of static screenshots
- course-style navigation rather than chronological blog navigation

The tone is meant to be deep and rigorous, but open to any curious learner rather than framed only for senior or staff engineers.

## Future Work

Planned or likely next steps:

- token-based theming with dark and light modes
- extracting chapter content into smaller modules
- adding more courses beyond Web Mastery
- improving metadata/social previews for public sharing

## Notes

- This repo is currently a client-rendered React app with hash-based routing.
- The existing `dist/` output is build output and can be regenerated with `npm run build`.


* Red Lemon is a non-profit, private initiative by Joydeep Banerjee working at the intersection of media and technology to spread knowledge, art, and joy.