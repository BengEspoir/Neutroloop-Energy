# Free Hosting Guide

This project uses Supabase for database/auth, Render for the NestJS API, and Netlify for the Next.js frontend.

Official references:

- Netlify pricing: https://www.netlify.com/pricing/
- Netlify Next.js docs: https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/
- Render pricing: https://render.com/pricing
- Render web services docs: https://render.com/docs/web-services
- Supabase API keys: https://supabase.com/docs/guides/getting-started/api-keys
- Supabase billing/free plan docs: https://supabase.com/docs/guides/platform/billing-on-supabase

## 1. Preflight Locally

1. Install dependencies from the repository root:

```powershell
pnpm install
```

2. Confirm required local env files exist:

```powershell
Test-Path apps/api/.env
Test-Path apps/web/.env.local
```

3. Confirm these API values are populated in `apps/api/.env`:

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

Use a full Supabase publishable key (`sb_publishable_...`) or full legacy `anon` JWT for `SUPABASE_ANON_KEY`. Use only a backend secret key (`sb_secret_...`) or legacy `service_role` JWT for `SUPABASE_SERVICE_ROLE_KEY`; never put it in frontend env vars or public docs.

4. Confirm these frontend values are populated in `apps/web/.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

5. Run local gates:

```powershell
pnpm --filter @neutroloop/api lint
pnpm --filter @neutroloop/api build
pnpm --filter @neutroloop/web lint
pnpm --filter @neutroloop/web build
```

6. Start the API and verify health:

```powershell
pnpm --filter @neutroloop/api start:prod
Invoke-WebRequest http://localhost:4000/api/v1/health
```

7. Test auth locally before deployment:

```powershell
$body = @{ email="yourname+neutroloop-test@gmail.com"; password="Use-A-Real-Test-Password1!"; fullName="Test User"; role="household" } | ConvertTo-Json
Invoke-RestMethod http://localhost:4000/api/v1/auth/register -Method Post -ContentType "application/json" -Body $body

$loginBody = @{ email="yourname+neutroloop-test@gmail.com"; password="Use-A-Real-Test-Password1!" } | ConvertTo-Json
$login = Invoke-RestMethod http://localhost:4000/api/v1/auth/login -Method Post -ContentType "application/json" -Body $loginBody
$token = $login.session.access_token
Invoke-RestMethod http://localhost:4000/api/v1/auth/me -Headers @{ Authorization = "Bearer $token" }
```

If registration returns `email rate limit exceeded`, wait for the Supabase Auth email window to reset or configure production SMTP before repeating registration tests. Login and `/auth/me` can still be tested with a confirmed Supabase Auth user.

## 2. Prepare GitHub

1. Commit the current working tree after local gates pass.
2. Push the branch to GitHub.
3. Confirm the repository includes `pnpm-lock.yaml`.
4. Do not commit real `.env` or `.env.local` files.

## 3. Deploy Backend On Render

1. Open Render and create a new **Web Service**.
2. Connect the GitHub repository.
3. Use these settings:
   - Runtime: Node
   - Root directory: repository root
   - Branch: `main`
   - Build command: `pnpm install --frozen-lockfile && pnpm --filter @neutroloop/api build`
   - Start command: `pnpm --filter @neutroloop/api start:prod`
   - Health check path: `/api/v1/health`
4. Add these Render environment variables:

```dotenv
PORT=4000
CORS_ORIGINS=https://your-netlify-site.netlify.app
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_PASSWORD_RESET_REDIRECT_URL=https://your-netlify-site.netlify.app/login
DATABASE_URL=
JWT_SECRET=
MAPBOX_TOKEN=
```

5. Deploy the Render service.
6. Copy the Render URL, for example:

```text
https://neutroloop-api.onrender.com
```

7. Verify the deployed API:

```powershell
Invoke-WebRequest https://neutroloop-api.onrender.com/api/v1/health
```

## 4. Deploy Frontend On Netlify

1. Open Netlify and create a new site from Git.
2. Connect the same GitHub repository.
3. Use these settings. They are also committed in `netlify.toml` for Netlify to detect:
   - Base directory: repository root
   - Build command: `pnpm install --frozen-lockfile && pnpm --filter @neutroloop/web build`
   - Publish directory: `apps/web/.next`
4. Add these Netlify environment variables in the Netlify dashboard:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_API_BASE_URL=https://neutroloop-api.onrender.com/api/v1
```

5. Deploy the Netlify site.
6. Copy the Netlify URL, for example:

```text
https://neutroloop-energy.netlify.app
```

7. Return to Render and update:

```dotenv
CORS_ORIGINS=https://neutroloop-energy.netlify.app
SUPABASE_PASSWORD_RESET_REDIRECT_URL=https://neutroloop-energy.netlify.app/login
```

8. Redeploy the Render backend after changing CORS or password reset URLs.

## 5. Production Checks

1. Open the Render health URL and confirm it returns 200.
2. Open the Netlify URL and confirm the favicon, logo, and page images load.
3. Register a test user from the Netlify frontend.
4. Confirm the user appears in Supabase Auth.
5. Confirm a matching `profiles` row exists.
6. Log in from the Netlify frontend.
7. Verify authenticated API calls include `Authorization: Bearer <supabase-access-token>`.
8. Keep `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, and `JWT_SECRET` only in Render or local backend env files.
