# Environment Files Guide

NeutroLoop uses separate environment files for the root workspace, the Next.js web app, and the NestJS API. Start from the committed examples and keep real secrets out of Git.

## Files To Create

Create these local files:

- Root: `.env`
- Frontend: `apps/web/.env.local`
- Backend: `apps/api/.env`

## PowerShell Commands

Run from the repository root:

```powershell
Copy-Item .env.example .env
Copy-Item apps/web/.env.example apps/web/.env.local
Copy-Item apps/api/.env.example apps/api/.env
```

If a file already exists, review it before overwriting:

```powershell
Test-Path .env
Test-Path apps/web/.env.local
Test-Path apps/api/.env
```

## Bash Commands

```bash
cp .env.example .env
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

## Root Values

`.env` mirrors cross-project settings used by local tooling and future integrations:

```dotenv
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
MAPBOX_TOKEN=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
API_BASE_URL=
```

Use placeholder values during Phase 1 UI work. Do not invent production secrets.

## Frontend Values

`apps/web/.env.local` is read by Next.js:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_API_BASE_URL=
```

Only values prefixed with `NEXT_PUBLIC_` are safe to expose in browser code. Keep service-role keys out of the frontend.

## Backend Values

`apps/api/.env` is read by the future NestJS API:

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

The API now reads `apps/api/.env` directly at boot. Keep `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, and `JWT_SECRET` out of frontend files.

## Getting The Remaining Backend Values

### DATABASE_URL

1. Open your Supabase project dashboard.
2. Go to **Project Settings > Database**.
3. Copy a PostgreSQL connection string from **Connection string**. Use the URI format.
4. Replace the password placeholder with your database password.
5. Paste it into `apps/api/.env`:

```dotenv
DATABASE_URL=postgresql://postgres.[PROJECT_REF]:[PASSWORD]@[HOST]:6543/postgres
```

Use the pooler connection string for serverless/free hosting when Supabase recommends it. If your password contains symbols, URL-encode it before pasting.

### JWT_SECRET

1. Open your Supabase project dashboard.
2. Go to **Project Settings > API**.
3. Find the JWT settings section.
4. Copy the project JWT secret.
5. Paste it into `apps/api/.env`:

```dotenv
JWT_SECRET=your-supabase-jwt-secret
```

The Phase 2 API validates Supabase access tokens through Supabase Auth and does not mint custom JWTs. Keep this secret available for future direct JWT verification or Supabase-compatible server flows.

### MAPBOX_TOKEN

1. Create or open a Mapbox account.
2. Go to **Account > Access tokens**.
3. Create a token or copy your default public token.
4. Paste it into `apps/api/.env` for backend-only future use:

```dotenv
MAPBOX_TOKEN=pk.your-mapbox-token
```

For frontend map rendering later, put the browser-safe token in `apps/web/.env.local` as `NEXT_PUBLIC_MAPBOX_TOKEN`. Do not put secret Mapbox tokens in `NEXT_PUBLIC_` variables.

## Guidance For AI Coding Agents

- Do not commit `.env`, `.env.local`, or any real secret.
- Keep Supabase service role and JWT secrets server-side only.
- Do not connect Mapbox, payment processors, queues, or email providers unless the task explicitly asks for it.
- If a command fails because env values are empty, confirm the task requires integration before adding real values.
