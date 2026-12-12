# Architecture

```text
frontend/  Next.js 16 UI; same-origin /api requests rewrite to Express
backend/   Express 5 API on port 5000; routes, controllers, services, middleware
database/  Mongoose connection, validated models, and demo seed script
shared/    Zod request validators and API types shared across packages
```

The API runs independently from the frontend. `frontend/next.config.mjs` proxies `/api/:path*` to `BACKEND_URL` (default `http://localhost:5000`), keeping browser auth cookies on the same visible origin. Old Next.js API files were moved to `backend/migrations/` as non-running references.

Express loads environment values from `frontend/.env.local`; production hosts should inject environment variables instead. MongoDB is connected only by the backend and database package. The frontend uses backend HTTP endpoints for database-backed product search and detail reads, and uses the demo catalog only if `MONGODB_URI` is not set.

Run `pnpm.cmd dev` from the repository root to start both services. The backend can also be started with `pnpm.cmd dev:backend`, and the frontend with `pnpm.cmd dev:frontend`.
