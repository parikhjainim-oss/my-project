# Frontend application

Next.js 16 App Router application. Run from the repository root with `pnpm.cmd dev:frontend`, or from this folder with `pnpm.cmd dev` after installing the root workspace.

The app forwards `/api/*` to the Express service on port 5000 using a Next.js rewrite. Set `BACKEND_URL` for a different backend address.
