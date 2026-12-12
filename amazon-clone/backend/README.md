# Express backend

Express 5 API with TypeScript. Run it alone using `pnpm.cmd dev:backend` from the repository root; it listens on port 5000 by default. `pnpm.cmd dev` starts it together with Next.js on port 3000.

The backend owns auth, customer profiles and addresses, seller applications, product/category API logic, rate limits, CORS, security headers, and API error handling. Mongoose connection and schemas are in `database/`; request validation is in `shared/`. The old Next.js handlers under `migrations/` are kept only as reference and are not active routes.

The backend reads `frontend/.env.local` during local development. Configure `MONGODB_URI`, `JWT_SECRET`, `PORT`, `CLIENT_URL`, and optionally `TRUST_PROXY`. Use HTTPS and a shared rate-limit store before running multiple production instances. Seller applications are stored as pending; seller verification/admin workflows, seller product/order management, cart, checkout/order, and payments are not implemented yet.
