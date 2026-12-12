# Deployment Guide & Resolved Issues

## Architecture Overview
- **Database:** Managed PostgreSQL instance hosted on Render
- **Backend (`api/`):** NestJS REST API hosted as a Node Web Service on Render
- **Frontend (`client/`):** React + Vite single-page application hosted on Vercel

## Backend Deployment Steps (`api/`)
1. Provisioned a managed PostgreSQL database on Render and copied the connection string.
2. Created a Render Web Service pointing to the `api` root directory.
3. Configured the build command:
   `npm install && npx prisma generate && npm run build`
4. Configured the start command to apply database migrations automatically before booting:
   `npm run start:prod` (`npx prisma migrate deploy && node dist/main`)
5. Added environment variables `DATABASE_URL`, `JWT_SECRET`, and `PORT` in the Render dashboard.

## Frontend Deployment Steps (`client/`)
1. Imported the repository into Vercel with `client` set as the Root Directory and `Vite` as the framework preset.
2. Added `VITE_API_URL` pointing to the live Render API URL.
3. Added `client/vercel.json` with a catch-all rewrite rule to `index.html` so React Router client-side routes resolve cleanly on direct navigation or refresh.

## Issues Resolved During Deployment
1. **Prisma Schema & Seed Alignment:** Added `passwordHash` to the `User` model and updated `prisma/seed.ts` to hash default passwords with `bcrypt` so production seeding and migrations succeed without missing-field errors.
2. **Client-Side Routing 404s on Refresh:** Deep links such as `/books/1` and `/login` returned 404 responses on static hosting until adding `vercel.json` rewrites to route all paths to `/index.html`.
3. **CORS & Environment Configuration:** Enabled `app.enableCors()` in `api/src/main.ts` and standardized `VITE_API_URL` across local `.env` and Vercel production environment variables.