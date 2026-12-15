# Algorythm Site 27 (`airlock-hero`)

Interactive scroll-driven space-odyssey hero and event experience built with React 19, TypeScript, Vite, and Tailwind CSS for **Tech Council VIT**.

## Features

- **Scroll-Driven Frame Sequence**: High-framerate canvas animation (`AirlockHero`) with separate desktop (`.jpg`) and mobile (`.webp`) frame sequences and skip-intro support.
- **Event Pages**: Dedicated client-side routed event pages (e.g., `/events/lunar-line-follower`).
- **Optimized Asset Caching**: Configured in [`vercel.json`](./vercel.json) with immutable long-lived `Cache-Control` headers for `/frames/*` and `/frames-mobile/*` plus SPA rewrites.
- **Responsive Design**: Tailored with Tailwind CSS and `lucide-react` icons.

## Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript 5.8](https://www.typescriptlang.org/)
- **Bundler**: [Vite 6](https://vite.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/) + `clsx` + `tailwind-merge`
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+ (22 LTS recommended, see [`.nvmrc`](./.nvmrc))
- `npm` (comes with Node.js)

### Installation

```bash
git clone https://github.com/youngcoder45/Algorythm-site27.git
cd Algorythm-site27
npm ci
```

### Development

Start the local Vite dev server:

```bash
npm run dev
```

### Production Build

Type-check with `tsc` and build the production bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
.
├── public/
│   ├── frames/              # Desktop animation frames (.jpg)
│   ├── frames-mobile/       # Mobile animation frames (.webp)
│   └── frames-mobile-land/  # Mobile landscape animation frames (.webp)
├── src/
│   ├── components/ui/       # UI components (AirlockHero)
│   ├── lib/                 # Utility helpers (cn)
│   ├── pages/               # Route pages (LunarLineFollower)
│   ├── App.tsx              # Client-side router and app shell
│   ├── demo.tsx             # Landing page with AirlockHero
│   ├── index.css            # Global styles and Tailwind directives
│   └── main.tsx             # React entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json              # Vercel headers and SPA rewrites
└── vite.config.ts
```

## Contributing

Contributions are welcome! Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) and [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md) before opening an issue or pull request.

## Security

If you discover a security vulnerability, please follow the instructions in [`SECURITY.md`](./SECURITY.md).

## Project status automation

The `Project status automation` workflow updates a GitHub Projects v2 `Status` field:

| Trigger | Status |
| --- | --- |
| Issue opened | Backlog (the workflow adds it to the project if needed) |
| Issue assigned | Todo |
| Pull request linked to an issue | Needs review |
| Linked pull request merged | Done |
| Issue closed | Done |

Configure the repository variable `PROJECT_NUMBER` with the project number from its URL. Set `PROJECT_OWNER` to the project owner's GitHub login when it differs from the repository owner. Add a `PROJECTS_TOKEN` Actions secret containing a classic personal access token with the `project` scope. If the repository is private, include the `repo` scope too. The project must have a single-select field named `Status` with the options `Backlog`, `Todo`, `Needs review`, and `Done`. The workflow can add an issue to the project when an assignment or linked pull request arrives before the project item exists.

GitHub exposes issue-to-PR links through closing references (for example, `Fixes #123`). Use that syntax in the pull request description for the `Needs review` and merged transitions to apply to the issue.

## License

This project is licensed under the MIT License — see [`LICENSE`](./LICENSE) for details.
