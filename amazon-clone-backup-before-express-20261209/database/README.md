# Database package

Mongoose connection and models live here. The connection uses `MONGODB_URI` from `frontend/.env.local`; no URI or credentials are stored in this package.

Run `pnpm.cmd seed` from the repository root after setting up MongoDB to insert the demo categories and products. The seed data is for development only. Schema indexes are defined beside the relevant Mongoose schemas.
