# API endpoints

All routes are served by the Next.js app at `http://localhost:3000/api`.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | App and MongoDB configuration status without exposing credentials |
| POST | `/auth/register` | Validate and create a customer account; hash password; set HttpOnly session cookie |
| POST | `/auth/login` | Sign in with email or mobile and set session cookie |
| POST | `/auth/logout` | Clear the session cookie |
| GET | `/auth/me` | Return the current safe user profile, or `null` |
| GET | `/products` | Paginated products with text query, category, brand, tag, price, and sort options |
| GET | `/products/:slug` | Read one active product by slug |

Database-backed endpoints return `503` with a setup message when MongoDB is not configured or available. Product page rendering may use the explicitly documented demo catalog when the URI is absent.
