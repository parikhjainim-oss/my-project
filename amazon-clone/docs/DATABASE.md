# Database notes

MongoDB is accessed through Mongoose in `database/`. Current schemas cover users, categories, products, and reviews. Unique/index definitions live in the corresponding schema files. Add future models and transactional order/inventory logic here before wiring them into APIs.

Required local settings are documented in the root `.env.example`; copy it to `frontend/.env.local` and fill in private values locally. Do not commit that file. The seed command inserts the sample catalog only and does not create accounts or production data.

Seller applications are stored in the seller collection with `verificationStatus: pending`; addresses are embedded under their owning user. MongoDB transactions, seller/admin verification tools, production migration scripts, backup automation, and automated database integration tests are not configured yet.
