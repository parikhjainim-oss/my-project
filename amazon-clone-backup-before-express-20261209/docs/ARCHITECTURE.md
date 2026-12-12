# Architecture

```text
frontend/  Next.js UI and same-origin API Route Handlers
database/  Mongoose connection, models, and development seed script
shared/    Zod request validators and common API types
```

## Backend choice

The existing app is Next.js 16 with App Router and already has API Route Handlers for health, authentication, and products. These endpoints run server-side and provide the backend for the current app. Keeping them avoids a second server, duplicate routes, cross-origin cookie setup, and unnecessary dependency changes. The backend is therefore part of the frontend Next.js workspace package rather than a standalone Express process.

## Data flow

Browser pages call same-origin `/api` routes. Server-rendered search and product detail pages call the shared server-side catalog service. Both use `@kartly/database` when `MONGODB_URI` is configured. The existing static catalog remains a demo fallback when no database is configured.

## Runtime

The Next development server uses port 3000. API endpoints use the same server and port. MongoDB runs separately, locally or in Atlas. Secrets belong only in the ignored `frontend/.env.local` file.
