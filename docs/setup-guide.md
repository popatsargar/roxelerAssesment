# Setup Guide

1. Copy `.env.example` to `.env` in the repository root.
2. Set `DATABASE_URL`, JWT secrets, and `CLIENT_ORIGIN`.
3. Install dependencies from the root with `npm install`.
4. Run the backend with `npm run dev:backend`.
5. Run the frontend with `npm run dev:frontend`.
6. Apply the Prisma schema with `npx prisma migrate dev` or `npx prisma db push`.
7. Generate Prisma client with `npx prisma generate` if needed.
