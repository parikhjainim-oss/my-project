# Database package

Mongoose connection and models for users, sellers, categories, products, and reviews live here. User addresses are embedded in the owning user document. The Express backend owns the database connection and business operations. It reads `MONGODB_URI` from `frontend/.env.local`; no URI or credentials are stored in this package.

Run `pnpm.cmd seed` from the repository root after setting up MongoDB to insert the demo categories and products. The seed data is for development only. Schema indexes are defined beside the relevant Mongoose schemas.
