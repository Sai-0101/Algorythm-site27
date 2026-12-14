# Contributing to Algorythm Site 27

Thank you for your interest in contributing! Whether you are fixing a bug, improving animations, adding event pages, or updating documentation, we appreciate your help.

## Code of Conduct

Please note that this project is governed by our [Code of Conduct](./CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## Getting Started

1. Fork the repository and clone your fork locally:

   ```bash
   git clone https://github.com/<your-username>/Algorythm-site27.git
   cd Algorythm-site27
   ```

2. Use the recommended Node.js version (see [`.nvmrc`](./.nvmrc)) and install dependencies:

   ```bash
   npm ci
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

## Development Workflow

1. Create a descriptive branch from `main`:

   ```bash
   git checkout -b feat/your-feature-name
   ```

   Common prefixes: `feat/`, `fix/`, `docs/`, `chore/`, `refactor/`, `perf/`.

2. Make your changes while keeping code clean, typed, and consistent with existing patterns.
3. Verify that TypeScript compilation and the Vite production build succeed without errors:

   ```bash
   npm run build
   ```

4. Commit your changes with clear, concise commit messages.
5. Push to your fork and open a Pull Request against `main`, filling out the [Pull Request Template](./.github/PULL_REQUEST_TEMPLATE.md).

## Guidelines

- **TypeScript**: Keep strict type safety; avoid `any` unless strictly necessary.
- **Assets & Frames**: Avoid committing unnecessary large binary files. Keep frame sequences and media assets optimized (`.webp` / compressed `.jpg`).
- **Responsive Behavior**: Test changes on both desktop and mobile viewports, especially scroll-driven animations in `AirlockHero`.
- **Scope**: Keep pull requests focused on a single concern so they are easy to review.

## Reporting Bugs & Requesting Features

- Use the [Bug Report](.github/ISSUE_TEMPLATE/bug_report.yml) template for bugs.
- Use the [Feature Request](.github/ISSUE_TEMPLATE/feature_request.yml) template for new ideas or enhancements.
