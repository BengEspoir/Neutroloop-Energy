# Backend Phase 2 Guide

This phase adds the NestJS API, Supabase Auth integration, and Supabase-backed data tables. The API uses Supabase as the source of truth for authentication and database access.

## Local Setup

1. Install packages from the repository root:

```powershell
pnpm install
```

2. Confirm local env files exist:

```powershell
Test-Path apps/api/.env
Test-Path apps/web/.env.local
```

3. Fill `apps/api/.env` with Supabase values:

```dotenv
PORT=4000
CORS_ORIGINS=http://localhost:3000
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_PASSWORD_RESET_REDIRECT_URL=http://localhost:3000/login
DATABASE_URL=
JWT_SECRET=
MAPBOX_TOKEN=
```

`SUPABASE_ANON_KEY` must be the full Supabase `anon public` JWT or a full `sb_publishable_...` publishable key from Project Settings > API. A truncated JWT-shaped value will block auth with a configuration error before registration or login can run.

4. Start the API:

```powershell
pnpm --filter @neutroloop/api start:dev
```

5. Verify health:

```powershell
Invoke-WebRequest http://localhost:4000/api/v1/health
```

## Supabase Schema

The SQL migration is in `supabase/migrations/20260612153451_phase2_backend_schema.sql`.

The Supabase CLI was not available during implementation, and `pnpm dlx supabase migration new phase2_backend_schema` timed out before creating a migration. Treat the migration as manually created SQL until the CLI is installed.

Recommended application options:

1. Preferred: install/authenticate Supabase CLI, regenerate or validate the migration, then run the normal Supabase migration workflow.
2. Manual: open Supabase SQL Editor, paste the migration SQL, review it, and run it once.

## API Behavior

- Base path: `/api/v1`.
- Health: `GET /api/v1/health`.
- Auth:
  - `POST /api/v1/auth/register`
  - `POST /api/v1/auth/login`
  - `POST /api/v1/auth/forgot-password`
  - `GET /api/v1/auth/me`
- Protected resource modules use `Authorization: Bearer <supabase-access-token>`.
- The API does not issue custom JWTs.
- Supabase service role is used only by the backend.
- Payments are internal records only; there is no processor integration.
- Mapbox is env-only for now; there is no Mapbox API or map workflow yet.
