# Task 1 Acceptance Criteria

## Scope

The project foundation is ready for the next MVP tasks: Pixabay API integration and image search UI.

## Criteria

- Vite, React, and TypeScript are configured.
- The app starts from `src/main.tsx` and renders `src/App.tsx`.
- Strict TypeScript mode is enabled for application code.
- The required source folders exist:
  - `src/api`
  - `src/components`
  - `src/hooks`
  - `src/types`
  - `src/styles`
- Local environment configuration is prepared:
  - `.env` exists locally with `VITE_PIXABAY_API_KEY`.
  - `.env.example` exists for repository users.
  - `.env` is ignored by git.
- `react-hot-toast` is installed and the global `Toaster` is mounted.
- The project has scripts for local development, production build, preview, lint, and tests.
- At least one automated test verifies that the React app shell renders.
- The project passes:
  - `npm run test`
  - `npm run lint`
  - `npm run build`
  - `npm audit`
- A local git repository is initialized.
- The project can be opened locally through the Vite dev server.
