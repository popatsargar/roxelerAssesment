# Deployment Guide

## Backend
- Deploy `apps/backend` to Render or Railway.
- Set environment variables from `.env.example`.
- Use managed PostgreSQL and point `DATABASE_URL` to the hosted database.

## Frontend
- Deploy `apps/frontend` to Vercel.
- Set `VITE_API_BASE_URL` to the deployed backend URL.

## Database
- Provision PostgreSQL on Railway, Render, Neon, or Supabase.
- Run Prisma migrations against the deployed database.
