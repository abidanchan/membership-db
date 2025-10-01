# Repository Guidelines

## Project Structure & Module Organization
The app is a Vite + React TypeScript client in `src/`, with feature pages in `src/pages`, shared UI in `src/components`, data helpers in `src/lib` and `src/utils`, and brand assets in `brands/`. Supabase edge functions live in `supabase/functions`, while automation scripts for Constant Contact sit under `scripts/`. Static assets go to `public/`. Use `project/start.sh` when you need both the Express proxy (`server.js`) and Vite dev server running together.

## Build, Test, and Development Commands
Run `npm install` once per machine. Use `npm run dev` (or `./project/start.sh`) for local development; pass `--host` when you need LAN access. `npm run build` produces the production bundle in `dist/`, and `npm run preview` serves it to validate deploy artifacts. Execute `npm run lint` before pushing to catch TypeScript and style issues. `npm run create-admin` seeds a local admin via `src/scripts/createLocalAdmin.ts`.

## Coding Style & Naming Conventions
We rely on TypeScript strictness—keep types explicit for API boundaries and React props. React components and hooks live in PascalCase files, while utility modules use camelCase (e.g., `src/utils/formatCurrency.ts`). Tailwind classes belong in JSX; keep custom CSS inside `index.css` only when utility classes fall short. Stick to 2-space indentation and single quotes as enforced by ESLint (`eslint.config.js`). Run `npm run lint -- --fix` for quick cleanups.

## Testing Guidelines
`@playwright/test` is available for end-to-end coverage; locate tests under `tests/e2e` (create as needed) and run them with `npx playwright test`. For unit-level checks, colocate `.test.ts` files with the modules they cover (`src/lib/supabase-test.ts` shows the pattern). Aim to exercise data flows touching Supabase and Constant Contact; include fixtures for external APIs and guard secrets with `.env.example` updates.

## Commit & Pull Request Guidelines
Commit subjects follow a concise, present-tense style (`Update ActBlue redirect`, `Fix payment import`). Keep related changes grouped and include body details when touching APIs or migrations. Pull requests should explain the user-facing change, enumerate test coverage, and link relevant tickets. Supply screenshots or terminal output for UI or CLI changes, and call out any configuration or environment updates reviewers must apply.

## Environment & Secrets
Local API keys load from `.env.nwclub` for both Vite and the Express proxy. Never commit real credentials; instead, update `.env.example` when new variables are introduced and note setup scripts (`scripts/setup-constant-contact*.js`) that must be rerun.
