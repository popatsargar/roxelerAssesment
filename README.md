# Store Rating & Review Management Platform

Monorepo scaffold for a production-style full stack store rating platform built with React, Express, Prisma, and PostgreSQL.

## Structure

- `apps/backend` - Express API, auth, RBAC, Prisma access layer
- `apps/frontend` - React UI and protected routing
- `prisma` - PostgreSQL schema and seed-ready data model
- `docs` - setup and deployment notes

## Run

1. Copy `.env.example` to `.env` and set secrets/database URL.
2. Install dependencies in the root with `npm install`.
3. Run the full app with `npm run dev:backend`.
4. Open the app at `http://localhost:4001`.

## Notes

This repository is being built from the challenge specification in `test.txt`.

## Docs

- [Folder structure](docs/folder-structure.md)
- [Database schema](docs/database-schema.md)
- [API documentation](docs/api-documentation.md)
- [Setup guide](docs/setup-guide.md)
- [Deployment guide](docs/deployment-guide.md)
- [ER diagram](docs/er-diagram.md)