# Kartly (Amazon inspired demo marketplace)

This repository is a pnpm workspace around the existing Next.js application. The storefront and its backend API routes remain in one Next.js app, while MongoDB code and shared validation are separate workspace packages.

## Run the site

Open a VS Code terminal at the repository root and run:

```powershell
pnpm.cmd install
pnpm.cmd dev
```

Open the `http://localhost:3000` URL printed by Next.js. Stop the server with **Ctrl+C**. The `dev` command runs the frontend and its Next.js API routes together.

## MongoDB setup

Copy `.env.example` to `frontend/.env.local`, then edit that file with your own MongoDB URI and a private JWT secret of at least 32 characters. Keep `.env.local` private and never commit or share its values. MongoDB can be local or Atlas. Product pages continue to show the demo catalog if MongoDB is not configured; registration and database APIs need a working database.

With the database configured, run `pnpm.cmd seed` once to load development catalog entries. Seeded content is demo data, not a live store catalog.

## Workspace map

- `frontend/` — existing Next.js App Router site, components, browser state and API Route Handlers.
- `database/` — Mongoose connection, schemas, and demo seeding.
- `shared/` — validators and API types shared by the app packages.
- `docs/` — architecture, API and database notes.

This project already implements its backend through Next.js Route Handlers. The task allowed preserving a better compatible architecture, so the API stays with Next.js rather than adding a second Express server that duplicates routes and complicates local cookies. The app uses one origin (`localhost:3000`) for pages and `/api/*`.

## Current functionality and limits

Authentication endpoints and product search/detail endpoints use MongoDB when configured. The product seed script inserts development sample content. Cart, wishlist, checkout, orders, addresses, reviews, payments, seller tools and admin tools remain demo/local UI state and are not yet persisted through backend APIs. There are no automated test suites yet; production build and type checking are available through the workspace scripts.
