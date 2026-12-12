# Kartly marketplace

This is the existing Next.js App Router project. API endpoints are implemented as Next.js Route Handlers; there is no second Express server.

## Run locally

1. Copy `.env.example` to `.env.local`.
2. Set `MONGODB_URI` to your own local MongoDB or MongoDB Atlas connection string. Keep the real value only in `.env.local`; never commit or share it.
3. Replace `JWT_SECRET` with a private random value at least 32 characters long.
4. In the VS Code terminal opened at this project folder, run `npm run dev` and open the localhost URL printed by Next.js.
5. To load the clearly marked development catalog into MongoDB, run `npm run seed` in another terminal after configuring `.env.local`.

The included catalog data is demo content. The homepage still uses that catalog for its promotional rails; search and product detail pages use MongoDB when a database URI is configured and otherwise show the demo catalog. Auth endpoints require MongoDB and return a setup message if it is not configured.

## API

- `GET /api/health` — application and database configuration status (does not reveal credentials).
- `POST /api/auth/register` — customer registration; validates inputs and hashes passwords.
- `POST /api/auth/login` — email or mobile sign-in; returns a secure HttpOnly session cookie.
- `POST /api/auth/logout` and `GET /api/auth/me` — end/check the current session.
- `GET /api/products` — bounded, paginated product search with category, brand, tag, price and sort filters.
- `GET /api/products/:slug` — active product by SEO slug.

## Current implementation boundary

MongoDB models currently cover users, categories, products and reviews. Registration/login use signed HttpOnly cookies; registration cannot choose a privileged role. Search and product pages read MongoDB after it is configured. Cart, wishlist, orders, addresses, reviews, payments, seller tools and admin tools are still frontend/demo state and are not yet backed by APIs. The in-memory auth rate limiter is suitable for local development or a single server process, not a multi-instance production deployment. Payments are not connected and no real payment should be accepted by this demo.

Before production, use a shared rate-limit store, configure HTTPS and origin settings, add email verification/password recovery, implement transactional inventory/order workflows, and run security and deployment reviews.
