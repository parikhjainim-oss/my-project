# Express API

Base URL: `http://localhost:5000/api`. The frontend proxies these paths through `http://localhost:3000/api` during development.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | API and database configuration status without credentials |
| POST | `/auth/register` | Validates and creates a customer account, hashes password, sets HttpOnly session cookie |
| POST | `/auth/login` | Email or mobile sign-in, sets HttpOnly session cookie |
| POST | `/auth/logout` | Clears the session cookie |
| GET | `/auth/me` | Returns the current safe user profile or `null` |
| GET | `/users/me` | Current signed-in profile and saved addresses |
| POST | `/users/me/addresses` | Validate and save a delivery address to the signed-in user's MongoDB document |
| DELETE | `/users/me/addresses/:addressId` | Remove one of the signed-in user's saved addresses |
| GET | `/sellers/me` | Current user's seller application or `null` |
| POST | `/sellers/apply` | Save a seller application with `pending` verification status |
| GET | `/products` | Paginated text/category/brand/tag/price/rating/stock/sort product search |
| GET | `/products/:slug` | Reads one active product by SEO slug |
| GET | `/categories` | Lists active categories |

Auth writes validate the request origin. Registration cannot set a privileged role. API errors use JSON `{ "error": "..." }`; validation failures may include field details. Database routes return 503 when MongoDB is missing or unavailable.
