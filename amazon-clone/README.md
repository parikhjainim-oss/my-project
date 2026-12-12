# Kartly (Amazon inspired demo marketplace)

This repository is a pnpm workspace with a Next.js frontend, standalone Express API, Mongoose database package, and shared validators.

## Run the site

Open a VS Code terminal at the repository root and run:

```powershell
pnpm.cmd install
pnpm.cmd dev
```

The frontend is at `http://localhost:3000`; Express listens on `http://localhost:5000`. Next.js proxies browser `/api/*` calls to Express so the browser uses one origin. Stop both with **Ctrl+C**.

## MongoDB setup

Copy `.env.example` to `frontend/.env.local`, then edit it with your own MongoDB URI and a private JWT secret of at least 32 characters. Keep `.env.local` private and never commit or share its values. MongoDB can be local or Atlas. Product pages continue to show the demo catalog if MongoDB is not configured; registration and database APIs need a working database.

With the database configured, run `pnpm.cmd seed` once to load development catalog entries. Seeded content is demo data, not a live store catalog.

## Workspace map

- `frontend/` — existing Next.js App Router site and browser state.
- `backend/` — Express 5 API, controllers, services, middleware, routes, and tests.
- `database/` — Mongoose connection, schemas, and development seeding.
- `shared/` — Zod request validators and common API types.
- `docs/` — architecture, API and database notes.

The previous Next.js API routes are preserved as migration references under `backend/migrations/`; only Express routes are active now. The app uses one browser origin (`localhost:3000`) and Next rewrites `/api/*` to `localhost:5000`.

## Current functionality and limits

Authentication, customer profiles and addresses, seller application data, and product/category endpoints use MongoDB when configured. The backend includes request validation, password hashing, signed HttpOnly cookies, rate limits, Helmet headers, CORS, and centralized errors. The product seed script inserts development sample content. Cart, wishlist, checkout, orders, reviews, payments, seller product/order tools and admin tools remain demo/local UI state and are not yet persisted through backend APIs.
