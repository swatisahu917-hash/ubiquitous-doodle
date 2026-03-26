# QuickWebStack (QWS Code X)

An AI-powered IDE and website generation platform that allows users to generate, edit, and clone multi-page websites using Claude AI.

## Project Structure

The main project lives in the `SharpDisguisedSnake/` subdirectory.

- `SharpDisguisedSnake/client/` — React + TypeScript frontend (Vite)
- `SharpDisguisedSnake/server/` — Express backend (Node.js + TypeScript)
- `SharpDisguisedSnake/shared/` — Shared schema and types (Drizzle ORM + Zod)
- `SharpDisguisedSnake/script/` — Build scripts

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Radix UI, Framer Motion, TanStack Query, wouter
- **Backend:** Express 5, Node.js, TypeScript, tsx
- **AI:** Anthropic Claude (`@anthropic-ai/sdk`)
- **Database:** PostgreSQL via Drizzle ORM
- **Auth:** Passport.js (local strategy) + express-session

## Running the App

The app runs as a single unified server on port 5000. In development, Vite is served as middleware.

- **Dev command:** `cd SharpDisguisedSnake && npm run dev`
- **Build command:** `cd SharpDisguisedSnake && npm run build`
- **Start command:** `cd SharpDisguisedSnake && npm run start`
- **DB push:** `cd SharpDisguisedSnake && npm run db:push`

## Environment Variables

- `DATABASE_URL` — PostgreSQL connection string (auto-provisioned by Replit)
- `ANTHROPIC_API_KEY` — Required for AI features (Claude API)
- `SESSION_SECRET` — Session secret for Passport.js

## Deployment

Configured as `autoscale` deployment target with build + run steps pointing to the `SharpDisguisedSnake/` subdirectory.
